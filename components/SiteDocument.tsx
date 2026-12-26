import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Gowun_Dodum, Nanum_Pen_Script } from "next/font/google";
import { COPY, HOME, type Lang } from "@/lib/copy";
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
  const { metaTitle, description, ogLocale } = COPY[lang];
  return {
    metadataBase: process.env.SITE_URL
      ? new URL(process.env.SITE_URL)
      : process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
        : undefined,
    title: metaTitle,
    description,
    alternates: {
      canonical: HOME[lang],
      languages: { ko: HOME.ko, en: HOME.en, "x-default": HOME.ko },
    },
    openGraph: {
      title: "Snowy",
      description,
      locale: ogLocale,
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
