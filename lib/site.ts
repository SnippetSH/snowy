/**
 * 페이지가 쓰는 고정값. 릴리스 파일 이름이나 영상이 바뀌면 여기만 고치면 됩니다.
 */

export const REPO = { owner: "SnippetSH", name: "snowy" } as const;

export const REPO_URL = `https://github.com/${REPO.owner}/${REPO.name}`;
export const RELEASES_URL = `${REPO_URL}/releases`;

/** 릴리스에 올리는 파일. 이름은 snowman 프로젝트의 build.bat 이 만드는 이름과 같아야 합니다. */
export const PLATFORMS = [
  {
    id: "windows",
    label: "Windows",
    fileName: "Snowy.tar.gz",
    howTo: "압축을 풀고 Snowy.exe를 열어요.",
    firstRun: "‘Windows의 PC 보호’ 창이 뜨면 ‘추가 정보’를 누른 뒤 ‘실행’을 눌러요.",
    needs: "Vulkan을 지원하는 그래픽카드가 필요해요.",
  },
  {
    id: "mac",
    label: "macOS",
    fileName: "Snowy_mac.zip",
    howTo: "압축을 풀고 Snowy.app을 열어요. Apple 실리콘과 Intel Mac 모두 돼요.",
    firstRun: "열리지 않으면 시스템 설정의 ‘개인정보 보호 및 보안’에서 ‘그래도 열기’를 눌러요.",
    needs: null,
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

/**
 * 첫 화면의 플레이 영상 (6~10초, 소리 없이 반복).
 * public/video/ 에 파일을 넣고 경로를 적으면 영상 자리가 채워집니다. 비워 두면 빈 자리로 둡니다.
 * 예: { webm: "/video/play.webm", mp4: "/video/play.mp4", poster: "/video/play-poster.jpg" }
 */
export const PLAY_VIDEO: { webm: string | null; mp4: string | null; poster: string | null } = {
  webm: "/video/play.webm",
  mp4: "/video/play.mp4",
  poster: "/video/play-poster.webp",
};
