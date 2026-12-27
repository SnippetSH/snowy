import { COPY, type Lang } from "@/lib/copy";
import type { Download } from "@/lib/release";

/** 플랫폼별 다운로드 버튼. 릴리스 상태에 따라 문구와 목적지가 함께 바뀝니다. */
export function DownloadControl({ d, primary, lang }: { d: Download; primary: boolean; lang: Lang }) {
  const t = COPY[lang];
  const cls = primary ? "btn" : "btn btn--quiet";
  if (d.kind === "missing" || !d.href) {
    return (
      <span className="btn btn--quiet" aria-disabled="true">
        {t.missing(d.label)}
      </span>
    );
  }
  if (d.kind === "page") {
    return (
      <a className={cls} href={d.href}>
        {t.page(d.label)}
      </a>
    );
  }
  return (
    <a className={cls} href={d.href}>
      {t.direct(d.label)}
    </a>
  );
}
