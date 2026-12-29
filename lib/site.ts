/**
 * 페이지가 쓰는 고정값. 릴리스 파일 이름이나 영상이 바뀌면 여기만 고치면 됩니다. 문구는 lib/copy.tsx 에 있습니다.
 */

export const REPO = { owner: "SnippetSH", name: "snowy" } as const;

export const REPO_URL = `https://github.com/${REPO.owner}/${REPO.name}`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const ISSUES_URL = `${REPO_URL}/issues`;

/** 브라우저에서 바로 하는 웹 버전 (snowman-browser). 언어는 게임이 브라우저 설정을 보고 고릅니다. */
export const PLAY_URL = "https://snowy-play.seungh.com";
/** 웹 버전의 현재 버전. "0.8.2" 같은 글자만 돌려줍니다. */
export const PLAY_VERSION_URL = `${PLAY_URL}/api/version`;

/** 릴리스에 올리는 파일. 이름은 snowman 프로젝트의 build.bat 이 만드는 이름과 같아야 합니다.
 * 여러 개면 앞의 것부터 찾습니다. Windows 는 0.4.1 까지 Snowy.tar.gz 였고 그다음부터 Snowy.zip 입니다. */
export const PLATFORMS = [
  {
    id: "windows",
    label: "Windows",
    fileNames: ["Snowy.zip", "Snowy.tar.gz"],
  },
  {
    id: "mac",
    label: "macOS",
    fileNames: ["Snowy_mac.zip"],
  },
] as const;

export type PlatformId = (typeof PLATFORMS)[number]["id"];

/** 바로 다운로드하는 주소. GitHub 이 시험판이 아닌 가장 최근 릴리스의 같은 이름 파일로 보내 줍니다. */
export function latestDownloadUrl(fileName: string) {
  return `${RELEASES_URL}/latest/download/${encodeURIComponent(fileName)}`;
}

/** 특정 버전(태그)의 같은 이름 파일. 시험판(pre-release)은 latest 주소로 닿지 않아서 이 주소를 씁니다. */
export function taggedDownloadUrl(tag: string, fileName: string) {
  const path = tag.split("/").map(encodeURIComponent).join("/");
  return `${RELEASES_URL}/download/${path}/${encodeURIComponent(fileName)}`;
}

/** 첫 화면에서 순서대로 재생하는 무음 영상입니다. public/video 의 파일 이름이고, 제목은 lib/copy.tsx 에 있습니다. */
export const TRAILERS = ["play", "sculpt"] as const;

export type TrailerId = (typeof TRAILERS)[number];
