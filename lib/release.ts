import type { Lang } from "./copy";
import { pickNote } from "./notes";
import { PLATFORMS, RELEASES_URL, REPO, latestDownloadUrl, taggedDownloadUrl, type PlatformId } from "./site";

/** 페이지를 다시 만드는 간격(초). 새 릴리스와 고친 릴리스 노트는 이 시간 안에 페이지에 나타납니다. */
export const RELEASE_REVALIDATE = 600;

/** 페이지에 보여 줄 릴리스 노트 개수(최근 것부터). */
const NOTES_LIMIT = 5;

type GitHubAsset = { name: string; size: number; browser_download_url: string };
type GitHubRelease = {
  tag_name: string;
  name: string | null;
  html_url: string;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
  /** Accept: application/vnd.github.html+json 으로 받으면 GitHub 이 마크다운을 HTML 로 바꿔(정리까지 해서) 줍니다. */
  body_html?: string;
  assets: GitHubAsset[];
};

export type Download = {
  id: PlatformId;
  label: string;
  fileName: string;
  /**
   * direct: 파일을 바로 받는 주소, page: 최신 릴리스에 이 파일이 없어 릴리스 페이지로 보냄,
   * missing: 릴리스가 아직 하나도 없음 (href 없음)
   */
  kind: "direct" | "page" | "missing";
  href: string | null;
  /** 바이트. 릴리스를 읽지 못했으면 null */
  size: number | null;
};

export type ReleaseNote = {
  tag: string;
  /** 릴리스 제목. 태그와 같거나 비어 있으면 null */
  title: string | null;
  publishedAt: string | null;
  url: string;
  html: string;
  /** html 이 쓰인 언어. 영어 부분이 없는 노트는 영어 페이지에서도 ko */
  lang: Lang;
  prerelease: boolean;
};

export type ReleaseInfo = {
  /** ok: 최신 릴리스를 읽음, none: 아직 릴리스가 없음, unknown: 읽지 못함(네트워크, 사용량 제한) */
  state: "ok" | "none" | "unknown";
  tag: string | null;
  publishedAt: string | null;
  /** 가장 최근 릴리스가 시험판(pre-release)인지 */
  prerelease: boolean;
  pageUrl: string;
  downloads: Download[];
  notes: ReleaseNote[];
};

async function fetchReleases(): Promise<GitHubRelease[] | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.html+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "snowy-web",
  };
  // 선택: Vercel 환경 변수에 GITHUB_TOKEN 을 넣으면 사용량 제한이 넉넉해집니다. 권한은 필요 없습니다.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const res = await fetch(`https://api.github.com/repos/${REPO.owner}/${REPO.name}/releases?per_page=20`, {
      headers,
      next: { revalidate: RELEASE_REVALIDATE },
    });
    if (!res.ok) return null;
    const list = (await res.json()) as GitHubRelease[];
    // 올린 날 기준 최근 것부터. 시험판(pre-release)도 똑같이 다룹니다.
    const time = (r: GitHubRelease) => (r.published_at ? Date.parse(r.published_at) : 0);
    return list.filter((r) => !r.draft).sort((a, b) => time(b) - time(a));
  } catch {
    return null;
  }
}

/** lang: 릴리스 노트에서 보여 줄 언어 */
export async function getRelease(lang: Lang): Promise<ReleaseInfo> {
  const list = await fetchReleases();
  const state: ReleaseInfo["state"] = list === null ? "unknown" : list.length === 0 ? "none" : "ok";

  // 시험판(pre-release)을 포함해 가장 최근에 올린 릴리스.
  const latest = list?.[0] ?? null;

  const downloads = PLATFORMS.map((p): Download => {
    const base = { id: p.id, label: p.label, fileName: p.fileNames[0] as string };
    if (state === "ok" && latest) {
      const asset = p.fileNames.map((name) => latest.assets.find((a) => a.name === name)).find((a) => a !== undefined);
      if (!asset) return { ...base, kind: "page", href: latest.html_url, size: null };
      // GitHub 의 releases/latest 주소는 시험판을 건너뛰므로, 시험판이면 그 버전의 태그로 파일 이름을 가리킵니다.
      const href = latest.prerelease ? taggedDownloadUrl(latest.tag_name, asset.name) : latestDownloadUrl(asset.name);
      return { ...base, fileName: asset.name, kind: "direct", href, size: asset.size };
    }
    if (state === "none") return { ...base, kind: "missing", href: null, size: null };
    // 읽지 못했을 때는 최신 버전이 시험판인지 알 수 없으니 릴리스 목록으로 보냅니다.
    return { ...base, kind: "page", href: RELEASES_URL, size: null };
  });

  const notes: ReleaseNote[] = (list ?? [])
    .filter((r) => r.body_html && r.body_html.trim())
    .slice(0, NOTES_LIMIT)
    .map((r) => ({
      tag: r.tag_name,
      title: r.name && r.name.trim() && r.name.trim() !== r.tag_name ? r.name.trim() : null,
      publishedAt: r.published_at,
      url: r.html_url,
      ...pickNote(r.body_html!, lang),
      prerelease: r.prerelease,
    }));

  return {
    state,
    tag: latest?.tag_name ?? null,
    publishedAt: latest?.published_at ?? null,
    prerelease: latest?.prerelease ?? false,
    pageUrl: latest?.html_url ?? RELEASES_URL,
    downloads,
    notes,
  };
}

export function formatSize(bytes: number) {
  const mb = bytes / (1024 * 1024);
  return `${mb >= 100 ? Math.round(mb) : mb.toFixed(1)}\u00a0MB`;
}

export function formatDate(iso: string, locale: string) {
  const d = new Date(iso);
  return new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Seoul" }).format(d);
}
