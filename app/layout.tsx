import type { Metadata } from "next";
import { Gowun_Dodum, Nanum_Pen_Script } from "next/font/google";
import "./globals.css";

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

const description = "Snowy는 계속 눈이 내리는 마당에서 눈을 굴려 혼자 눈사람을 만드는 1인칭 게임이에요.";

export const metadata: Metadata = {
  metadataBase: process.env.SITE_URL
    ? new URL(process.env.SITE_URL)
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
      : undefined,
  title: "Snowy, 눈사람 만드는 게임",
  description,
  openGraph: {
    title: "Snowy",
    description,
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${pen.variable} ${dodum.variable}`} suppressHydrationWarning>
      <head>
        {/* 스크립트가 도는 경우에만 영상 멈춤 버튼을 보입니다. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
