import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { versionMetadata } from "@/components/SiteDocument";
import { VersionPage } from "@/components/VersionPage";
import { getVersion, listVersions } from "@/lib/release";

// 릴리스를 10분마다 다시 읽습니다 (lib/release.ts 의 RELEASE_REVALIDATE 와 같게).
export const revalidate = 600;

type Props = { params: Promise<{ version: string }> };

// 이미 올라온 버전은 빌드할 때 만들어 두고, 나중에 올라온 버전은 처음 열릴 때 만듭니다.
export async function generateStaticParams() {
  return (await listVersions()).map((version) => ({ version }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const info = await getVersion((await params).version, "en");
  return info ? versionMetadata("en", info) : {};
}

export default async function EnglishVersion({ params }: Props) {
  const info = await getVersion((await params).version, "en");
  if (!info) notFound();
  return <VersionPage lang="en" info={info} />;
}
