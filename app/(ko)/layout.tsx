import { SiteDocument, siteMetadata } from "@/components/SiteDocument";

export const metadata = siteMetadata("ko");

export default function KoreanLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="ko">{children}</SiteDocument>;
}
