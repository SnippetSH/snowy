import { COPY, HOME, type Lang } from "@/lib/copy";

const OPTIONS: { lang: Lang; short: string; name: string }[] = [
  { lang: "en", short: "EN", name: "English" },
  { lang: "ko", short: "KO", name: "한국어" },
];

/** 오른쪽 위 EN / KO 전환. 언어마다 주소가 따로 있어서 스크립트 없이도 동작하는 보통 링크입니다. */
export function LangSwitch({ lang }: { lang: Lang }) {
  return (
    <nav className="lang-switch" aria-label={COPY[lang].langLabel}>
      {OPTIONS.map((o) => (
        <a key={o.lang} href={HOME[o.lang]} hrefLang={o.lang} lang={o.lang} aria-label={`${o.short}, ${o.name}`} aria-current={o.lang === lang ? "true" : undefined}>
          {o.short}
        </a>
      ))}
    </nav>
  );
}
