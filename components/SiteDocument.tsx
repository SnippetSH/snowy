import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Gowun_Dodum, Nanum_Pen_Script } from "next/font/google";
import { COPY, HOME, PLAY, versionPath, type Lang } from "@/lib/copy";
import { formatDate, type VersionInfo } from "@/lib/release";
import "@/app/globals.css";

// 한글 글꼴은 Google Fonts 가 글자 묶음별로 잘라 두어서, 쓰인 글자의 묶음만 내려받습니다.
const pen = Nanum_Pen_Script({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-pen",
});

const dodum = Gowun_Dodum({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-dodum",
});

export function siteMetadata(lang: Lang): Metadata {
  const { metaTitle, description } = COPY[lang];
  return {
    metadataBase: process.env.SITE_URL
      ? new URL(process.env.SITE_URL)
      : process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
        : undefined,
    ...pageMetadata(lang, { title: metaTitle, ogTitle: "Snowy", description, paths: HOME }),
  };
}

/** 버전 페이지의 제목과 공유 미리보기. metadataBase 는 레이아웃의 siteMetadata 에서 물려받습니다. */
export function versionMetadata(lang: Lang, info: VersionInfo): Metadata {
  const title = `Snowy ${info.version}`;
  const date = info.publishedAt && formatDate(info.publishedAt, COPY[lang].dateLocale);
  return pageMetadata(lang, {
    title,
    ogTitle: title,
    description: COPY[lang].versionDescription(info.version, date),
    paths: { ko: versionPath("ko", info.version), en: versionPath("en", info.version) },
  });
}

/** 웹 버전 소개 페이지의 제목과 공유 미리보기. */
export function playMetadata(lang: Lang): Metadata {
  const { metaTitle, description } = COPY[lang].web;
  return pageMetadata(lang, { title: metaTitle, ogTitle: metaTitle, description, paths: PLAY });
}

function pageMetadata(lang: Lang, page: { title: string; ogTitle: string; description: string; paths: Record<Lang, string> }): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: page.paths[lang],
      languages: { ko: page.paths.ko, en: page.paths.en, "x-default": page.paths.ko },
    },
    openGraph: {
      title: page.ogTitle,
      description: page.description,
      locale: COPY[lang].ogLocale,
      type: "website",
      // 루트 레이아웃이 언어별로 나뉘어 app/opengraph-image.jpg 가 자동으로 붙지 않으므로 직접 가리킵니다.
      images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }],
    },
  };
}

/** 언어별 루트 레이아웃(app/(ko), app/en)이 함께 쓰는 문서 틀. <html lang> 만 다릅니다. */
export function SiteDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${pen.variable} ${dodum.variable}`} suppressHydrationWarning>
      <head>
        {/* 스크립트가 도는 경우에만 영상 멈춤 버튼을 보입니다. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
