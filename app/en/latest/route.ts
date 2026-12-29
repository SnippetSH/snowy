import { latestPath } from "@/lib/release";

// 가장 최근 버전의 페이지로 보냅니다. 10분마다 다시 읽습니다 (lib/release.ts 의 RELEASE_REVALIDATE 와 같게).
// redirect() 는 예외를 던져서 Next 가 revalidate 를 기록하지 못하고 배포 때의 주소로 굳어 버리므로, 응답을 직접 돌려줍니다.
export const dynamic = "force-static";
export const revalidate = 600;

export async function GET() {
  return new Response(null, { status: 307, headers: { Location: await latestPath("en") } });
}
