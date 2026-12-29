import { HOME, versionPath, type Lang } from "./copy";
import { pickNote } from "./notes";
import { PLATFORMS, PLAY_VERSION_URL, RELEASES_URL, REPO, latestDownloadUrl, taggedDownloadUrl, type PlatformId } from "./site";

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
  /** 버전 페이지 주소에 쓰는 이름 */
  version: string;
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

/** 버전 페이지 하나에 필요한 정보 */
export type VersionInfo = {
  version: string;
  /** ok: 릴리스를 읽음, unknown: 읽지 못함(네트워크, 사용량 제한). 없는 버전은 getVersion 이 null 을 돌려줍니다. */
  state: "ok" | "unknown";
  publishedAt: string | null;
  prerelease: boolean;
  pageUrl: string;
  /** 최신이 아니라 이 버전의 파일 */
  downloads: Download[];
  note: { html: string; lang: Lang } | null;
  /** 바로 앞뒤에 올린 버전 */
  older: string | null;
  newer: string | null;
  /** 가장 최근에 올린 버전. 이 버전이 최신이면 null */
  latest: string | null;
};

/** 태그 v0.8.0 을 주소와 제목에 쓰는 0.8.0 으로 */
const versionOf = (r: GitHubRelease) => r.tag_name.replace(/^v/i, "");

/** GitHub 에 물어볼 만한 버전 모양. 봇이 아무 주소나 열어도 GitHub 사용량을 쓰지 않게 먼저 거릅니다. */
const VERSION_SHAPE = /^\d+(?:\.\d+)+(?:-[0-9a-z.-]+)?$/i;

function fetchGitHub(path: string) {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.html+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "snowy-web",
  };
  // 선택: Vercel 환경 변수에 GITHUB_TOKEN 을 넣으면 사용량 제한이 넉넉해집니다. 권한은 필요 없습니다.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  return fetch(`https://api.github.com/repos/${REPO.owner}/${REPO.name}/${path}`, {
    headers,
    next: { revalidate: RELEASE_REVALIDATE },
  });
}

/** 올린 날 기준 최근 것부터. 시험판(pre-release)도 똑같이 다룹니다. */
function newestFirst(list: GitHubRelease[]) {
  const time = (r: GitHubRelease) => (r.published_at ? Date.parse(r.published_at) : 0);
  return [...list].sort((a, b) => time(b) - time(a));
}

async function fetchReleases(): Promise<GitHubRelease[] | null> {
  try {
    const res = await fetchGitHub("releases?per_page=100");
    if (!res.ok) return null;
    return newestFirst(((await res.json()) as GitHubRelease[]).filter((r) => !r.draft));
  } catch {
    return null;
  }
}

/** 태그 하나만 읽습니다. missing: 그런 릴리스가 없음, null: 읽지 못함 */
async function fetchReleaseByTag(tag: string): Promise<GitHubRelease | "missing" | null> {
  try {
    const res = await fetchGitHub(`releases/tags/${encodeURIComponent(tag)}`);
    if (res.status === 404) return "missing";
    return res.ok ? ((await res.json()) as GitHubRelease) : null;
  } catch {
    return null;
  }
}

const findAsset = (r: GitHubRelease, fileNames: readonly string[]) =>
  fileNames.map((name) => r.assets.find((a) => a.name === name)).find((a) => a !== undefined);

/** 올라와 있는 모든 버전, 최근 것부터. 읽지 못했으면 빈 목록 */
export async function listVersions(): Promise<string[]> {
  return ((await fetchReleases()) ?? []).map(versionOf).filter((v) => VERSION_SHAPE.test(v));
}

/** 지금 웹에 올라가 있는 버전. 읽지 못했거나 버전 모양이 아니면 null */
async function fetchWebVersion(): Promise<string | null> {
  try {
    const res = await fetch(PLAY_VERSION_URL, { next: { revalidate: RELEASE_REVALIDATE }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return null;
    const version = (await res.text()).trim().replace(/^v/i, "");
    return VERSION_SHAPE.test(version) ? version : null;
  } catch {
    return null;
  }
}

/** 앱의 최신 버전과 웹 버전. 둘 중 하나라도 읽지 못했으면 견줄 수 없으니 null */
export async function getAppAndWebVersions(): Promise<{ app: string; web: string } | null> {
  const [[app], web] = await Promise.all([listVersions(), fetchWebVersion()]);
  return app && web ? { app, web } : null;
}

/** /latest 가 보내는 주소. 릴리스가 없거나 읽지 못했으면 첫 화면으로 */
export async function latestPath(lang: Lang): Promise<string> {
  const [latest] = await listVersions();
  return latest ? versionPath(lang, latest) : HOME[lang];
}

/** 버전 하나. 없는 버전이면 null. lang: 릴리스 노트에서 보여 줄 언어 */
export async function getVersion(version: string, lang: Lang): Promise<VersionInfo | null> {
  if (!VERSION_SHAPE.test(version)) return null;

  let list = await fetchReleases();
  let release = list?.find((r) => versionOf(r) === version) ?? null;
  if (list && !release) {
    // 방금 올린 버전은 저장해 둔 목록에 아직 없을 수 있어서, 없다고 하기 전에 그 태그를 직접 읽어 봅니다.
    const found = await fetchReleaseByTag(`v${version}`);
    if (found === "missing") return null;
    if (found) {
      release = found;
      list = newestFirst([...list, found]);
    }
  }

  if (!list || !release) {
    const pageUrl = `${RELEASES_URL}/tag/v${version}`;
    return {
      version,
      state: "unknown",
      publishedAt: null,
      prerelease: false,
      pageUrl,
      downloads: PLATFORMS.map((p) => ({ id: p.id, label: p.label, fileName: p.fileNames[0], kind: "page", href: pageUrl, size: null })),
      note: null,
      older: null,
      newer: null,
      latest: null,
    };
  }

  const { tag_name, html_url, body_html } = release;
  const at = list.indexOf(release);
  const versionAt = (i: number) => (list[i] ? versionOf(list[i]) : null);
  return {
    version,
    state: "ok",
    publishedAt: release.published_at,
    prerelease: release.prerelease,
    pageUrl: html_url,
    downloads: PLATFORMS.map((p): Download => {
      const asset = findAsset(release, p.fileNames);
      const base = { id: p.id, label: p.label };
      if (!asset) return { ...base, fileName: p.fileNames[0], kind: "page", href: html_url, size: null };
      return { ...base, fileName: asset.name, kind: "direct", href: taggedDownloadUrl(tag_name, asset.name), size: asset.size };
    }),
    note: body_html?.trim() ? pickNote(body_html, lang) : null,
    older: versionAt(at + 1),
    newer: versionAt(at - 1),
    latest: at === 0 ? null : versionAt(0),
  };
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
      const asset = findAsset(latest, p.fileNames);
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
      version: versionOf(r),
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
