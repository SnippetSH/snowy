import type { Lang } from "./copy";

/**
 * 릴리스 노트 본문에서 영어 부분이 시작되는 제목. 마크다운으로는 "## English" 한 줄입니다.
 * 그 앞이 한국어이고, 영어는 다음 ## 제목이나 본문 끝까지입니다. (### 제목은 영어 부분 안에 들어갑니다.)
 * GitHub 은 자리에 따라 제목을 <div class="markdown-heading"> 으로 감싸기도 해서 두 모양을 모두 찾습니다.
 */
const HEADING = String.raw`(?:<div class="markdown-heading"[^>]*>\s*)?<h2\b[^>]*>`;
const ENGLISH = new RegExp(String.raw`${HEADING}\s*English\s*</h2>(?:\s*<a\b[^>]*class="anchor"[\s\S]*?</a>\s*</div>)?`, "i");
const NEXT = new RegExp(HEADING, "i");

/** GitHub 이 만든 릴리스 노트 HTML 에서 그 언어 부분만 고릅니다. 그 언어로 쓴 부분이 없으면 있는 쪽을 돌려줍니다. */
export function pickNote(html: string, lang: Lang): { html: string; lang: Lang } {
  const start = ENGLISH.exec(html);
  if (!start) return { html: html.trim(), lang: "ko" };

  const rest = html.slice(start.index + start[0].length);
  const end = NEXT.exec(rest)?.index ?? rest.length;
  const en = rest.slice(0, end).trim();
  // 두 언어 사이에 그은 가로줄(---)은 한쪽만 보일 때 필요 없습니다.
  const ko = (html.slice(0, start.index).replace(/(?:\s*<hr\s*\/?>)+\s*$/i, "") + rest.slice(end)).trim();

  if (lang === "en") return en ? { html: en, lang: "en" } : { html: ko, lang: "ko" };
  return ko ? { html: ko, lang: "ko" } : { html: en, lang: "en" };
}
