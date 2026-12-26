import { HomePage } from "@/components/HomePage";

// 최신 릴리스를 10분마다 다시 읽습니다 (lib/release.ts 의 RELEASE_REVALIDATE 와 같게).
export const revalidate = 600;

export default function EnglishHome() {
  return <HomePage lang="en" />;
}
