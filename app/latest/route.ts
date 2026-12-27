import { redirect } from "next/navigation";
import { latestPath } from "@/lib/release";

// 가장 최근 버전의 페이지로 보냅니다. 10분마다 다시 읽습니다 (lib/release.ts 의 RELEASE_REVALIDATE 와 같게).
export const dynamic = "force-static";
export const revalidate = 600;

export async function GET() {
  redirect(await latestPath("ko"));
}
