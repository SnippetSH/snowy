import type { ReactNode } from "react";
import type { PlatformId, TrailerId } from "./site";

/**
 * 페이지 문구. 한국어(/)와 영어(/en)가 같은 화면(components/HomePage.tsx)을 쓰고 문구만 여기서 가져갑니다.
 * 문구를 고칠 때는 두 언어를 함께 고쳐 주세요.
 */
export type Lang = "ko" | "en";

/** 언어별 첫 화면 주소 */
export const HOME: Record<Lang, string> = { ko: "/", en: "/en" };

/** 버전 페이지 주소. version 은 태그에서 앞의 v 를 뺀 것 (예: /0.8.0, /en/0.8.0) */
export function versionPath(lang: Lang, version: string) {
  return `${lang === "ko" ? "" : HOME[lang]}/${version}`;
}

type Copy = {
  metaTitle: string;
  description: string;
  ogLocale: string;
  dateLocale: string;

  skip: string;
  homeLabel: string;
  langLabel: string;
  downloadLink: string;

  headline: string;
  lede: string;
  downloadGuide: string;

  trailers: Record<TrailerId, { title: string; label: string }>;
  trailerPicker: string;
  play: string;
  pause: string;

  placesTitle: string;
  placesLede: string;
  fountain: { name: string; alt: string };
  spring: { name: string; alt: string };
  bedroom: { name: string; alt: string };

  yardAlt: string;
  yardCaption: string;

  notesTitle: string;
  /** 이 페이지의 언어로 쓰지 않은 노트가 목록에 섞여 있을 때만 보입니다 (lib/notes.ts). */
  notesLanguage: string;
  prerelease: string;
  viewOnGitHub: string;
  viewVersion: string;

  /** 버전 페이지 (components/VersionPage.tsx) */
  versionDescription: (version: string, date: string | null) => string;
  newestVersion: (version: string) => string;
  olderVersion: (version: string) => string;
  newerVersion: (version: string) => string;
  versionNavLabel: string;
  aboutGame: string;
  /** 노트가 이 페이지의 언어로 쓰이지 않았을 때 */
  noteLanguage: string;
  noNotes: string;
  unknownVersion: string;
  missingTitle: string;

  downloadTitle: string;
  direct: (platform: string) => string;
  page: (platform: string) => string;
  missing: (platform: string) => string;
  platforms: Record<PlatformId, { howTo: string; needs: string | null; firstRun: string }>;
  version: (tag: ReactNode, date: string | null, prerelease: boolean) => ReactNode;
  noRelease: string;
  unknownRelease: string;
  olderVersions: string;
  firstRunTitle: string;
  firstRunReason: string;

  reportBug: string;
  repository: string;
  allVersions: string;
};

export const COPY: Record<Lang, Copy> = {
  ko: {
    metaTitle: "Snowy, 눈사람 만드는 게임",
    description: "Snowy는 계속 눈이 내리는 마당에서 눈을 굴려 혼자 눈사람을 만드는 1인칭 게임이에요.",
    ogLocale: "ko_KR",
    dateLocale: "ko-KR",

    skip: "본문으로 건너뛰기",
    homeLabel: "Snowy 첫 화면",
    langLabel: "언어",
    downloadLink: "다운로드",

    headline: "눈이 와요",
    lede: "Snowy는 눈을 굴려 혼자 눈사람을 만드는 1인칭 게임이에요.",
    downloadGuide: "다운로드 안내",

    trailers: {
      play: { title: "눈사람 만들기", label: "눈을 굴리고 쌓아 눈사람을 꾸미는 장면" },
      sculpt: { title: "눈 조각하기", label: "눈을 깎고 덧붙여 강아지와 여우를 만드는 장면" },
    },
    trailerPicker: "영상 선택",
    play: "영상 재생",
    pause: "영상 멈춤",

    placesTitle: "눈사람 세울 자리를 찾아서",
    placesLede: "곳곳에 숨겨진 겨울 풍경들",
    fountain: {
      name: "얼어붙은 분수",
      alt: "얼어붙은 분수의 맨 위 접시에 털모자를 쓴 눈사람이 서 있고, 오른쪽에서 가로등이 켜져 있다.",
    },
    spring: {
      name: "노천 온천",
      alt: "김이 오르는 노천 온천에 유자가 떠 있고, 바위 너머 석등 위에 눈사람이 서 있다.",
    },
    bedroom: {
      name: "따뜻한 방",
      alt: "따뜻한 방 안, 빨간 줄무늬 이불을 덮은 침대 위에 검은 모자와 빨간 목도리를 한 작은 눈사람이 앉아 있다. 바닥에는 빨간 동심원 무늬 러그가 깔려 있다.",
    },

    yardAlt:
      "마당에 큰 눈사람과 작은 눈사람이 나란히 서 있다. 큰 눈사람은 털모자와 줄무늬 목도리를 하고 나뭇가지 팔을 벌리고 있고, 작은 눈사람은 검은 모자를 썼다.",
    yardCaption: "집 근처에 첫 눈사람을 꾸밀 만큼의 아이템이 숨어있어요",

    notesTitle: "릴리스 노트",
    notesLanguage: "영어로만 쓴 릴리스 노트도 있어요.",
    prerelease: "시험판",
    viewOnGitHub: "GitHub에서 보기",
    viewVersion: "이 버전 페이지",

    versionDescription: (v, date) => `${date ? `${date}에 올린 ` : ""}Snowy ${v}의 다운로드와 릴리스 노트예요.`,
    newestVersion: (v) => `최신 버전 ${v} 보기`,
    olderVersion: (v) => `이전 버전 ${v}`,
    newerVersion: (v) => `다음 버전 ${v}`,
    versionNavLabel: "다른 버전",
    aboutGame: "게임 소개 보기",
    noteLanguage: "이 릴리스 노트는 영어로만 썼어요.",
    noNotes: "이 버전에는 릴리스 노트가 없어요.",
    unknownVersion: "지금은 버전 정보를 불러오지 못했어요. 버튼은 GitHub의 릴리스 페이지로 이어져요.",
    missingTitle: "찾는 페이지가 없어요",

    downloadTitle: "Snowy 다운로드",
    direct: (p) => `${p} 다운로드`,
    page: (p) => `${p} 릴리스 페이지`,
    missing: (p) => `${p} 준비 중`,
    platforms: {
      windows: {
        howTo: "압축을 풀고 Snowy.exe를 열어요.",
        needs: "Vulkan을 지원하는 그래픽카드가 필요해요.",
        firstRun: "‘Windows의 PC 보호’ 창이 뜨면 ‘추가 정보’를 누른 뒤 ‘실행’을 눌러요.",
      },
      mac: {
        howTo: "압축을 풀고 Snowy.app을 열어요. Apple 실리콘과 Intel Mac 모두 돼요.",
        needs: null,
        firstRun: "Snowy를 한 번 열어 보고 경고 창을 닫아요. 그다음 시스템 설정 → 개인정보 보호 및 보안으로 가서 아래로 내린 뒤 ‘그래도 열기’를 눌러요.",
      },
    },
    version: (tag, date, prerelease) => (
      <>
        {date ? `${date}에 올린 ` : ""}
        {tag} {prerelease ? "시험판" : "버전"}이에요.
      </>
    ),
    noRelease: "아직 올라온 버전이 없어요. 첫 버전이 올라오면 이 자리에서 바로 받을 수 있어요.",
    unknownRelease: "지금은 버전 정보를 불러오지 못했어요. 버튼은 릴리스 목록으로 이어져요.",
    olderVersions: "지난 버전 보기",
    firstRunTitle: "왜 경고가 뜨나요?",
    firstRunReason: "Snowy는 작은 무료 게임이라 유료 코드 서명 인증서를 따로 사지 않았어요. 그래서 컴퓨터가 누가 만든 게임인지 알아보지 못해요.",

    reportBug: "버그 제보",
    repository: "GitHub 저장소",
    allVersions: "모든 버전",
  },

  en: {
    metaTitle: "Snowy, a snowman-building game",
    description: "Snowy is a first-person game about rolling snow and building snowmen on your own, in a yard where it never stops snowing.",
    ogLocale: "en_US",
    dateLocale: "en-US",

    skip: "Skip to content",
    homeLabel: "Snowy home",
    langLabel: "Language",
    downloadLink: "Download",

    headline: "It’s snowing",
    lede: "Snowy is a first-person game about rolling snow and building a snowman on your own.",
    downloadGuide: "How to download",

    trailers: {
      play: { title: "Build a snowman", label: "Rolling and stacking snow, then dressing up the snowman" },
      sculpt: { title: "Sculpt the snow", label: "Carving and adding snow to make a puppy and a fox" },
    },
    trailerPicker: "Choose a video",
    play: "Play video",
    pause: "Pause video",

    placesTitle: "Finding a spot for your snowman",
    placesLede: "Winter scenes tucked away all around",
    fountain: {
      name: "Frozen fountain",
      alt: "A snowman in a knit hat stands on the top plate of a frozen fountain, with a street lamp glowing on the right.",
    },
    spring: {
      name: "Outdoor hot spring",
      alt: "Yuzu float in a steaming outdoor hot spring, and a snowman stands on a stone lantern beyond the rocks.",
    },
    bedroom: {
      name: "Warm room",
      alt: "In a warm room, a small snowman in a black hat and red scarf sits on a bed with a red striped blanket. A rug with red concentric circles lies on the floor.",
    },

    yardAlt:
      "A big snowman and a small one stand side by side in the yard. The big one wears a knit hat and a striped scarf and holds out its twig arms; the small one wears a black hat.",
    yardCaption: "Enough to dress your first snowman is hidden near the house",

    notesTitle: "Release notes",
    notesLanguage: "Older release notes are only available in Korean.",
    prerelease: "Pre-release",
    viewOnGitHub: "View on GitHub",
    viewVersion: "Version page",

    versionDescription: (v, date) => `Downloads and release notes for Snowy ${v}${date ? `, released ${date}` : ""}.`,
    newestVersion: (v) => `See the latest version, ${v}`,
    olderVersion: (v) => `Previous version ${v}`,
    newerVersion: (v) => `Next version ${v}`,
    versionNavLabel: "Other versions",
    aboutGame: "About the game",
    noteLanguage: "These release notes are only available in Korean.",
    noNotes: "This version has no release notes.",
    unknownVersion: "Version details couldn’t be loaded right now. The buttons go to the release page on GitHub.",
    missingTitle: "This page doesn’t exist",

    downloadTitle: "Download Snowy",
    direct: (p) => `Download for ${p}`,
    page: (p) => `${p} release page`,
    missing: (p) => `${p} coming soon`,
    platforms: {
      windows: {
        howTo: "Unpack it and open Snowy.exe.",
        needs: "You’ll need a graphics card that supports Vulkan.",
        firstRun: "If you see “Windows protected your PC”, click “More info”, then “Run anyway”.",
      },
      mac: {
        howTo: "Unzip it and open Snowy.app. It runs on both Apple silicon and Intel Macs.",
        needs: null,
        firstRun: "Try opening Snowy once and close the warning. Then go to System Settings → Privacy & Security, scroll down, and click “Open Anyway”.",
      },
    },
    version: (tag, date, prerelease) => (
      <>
        {prerelease ? "Pre-release" : "Version"} {tag}
        {date ? `, released ${date}` : ""}.
      </>
    ),
    noRelease: "There’s no version up yet. Once the first one is out, you can get it right here.",
    unknownRelease: "Version details couldn’t be loaded right now. The buttons go to the list of releases.",
    olderVersions: "See older versions",
    firstRunTitle: "Why is there a warning?",
    firstRunReason: "Snowy is a small free game, and I haven’t paid for a code-signing certificate, so your system doesn’t recognize the developer.",

    reportBug: "Report a bug",
    repository: "GitHub repository",
    allVersions: "All versions",
  },
};
