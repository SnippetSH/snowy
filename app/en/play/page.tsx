import { PlayPage } from "@/components/PlayPage";
import { playMetadata } from "@/components/SiteDocument";

// 앱과 웹의 버전을 10분마다 다시 읽습니다 (lib/release.ts 의 RELEASE_REVALIDATE 와 같게).
export const revalidate = 600;

export const metadata = playMetadata("en");

export default function EnglishPlay() {
  return <PlayPage lang="en" />;
}
