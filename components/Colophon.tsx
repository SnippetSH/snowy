import { Prop } from "@/components/Prop";
import { COPY, type Lang } from "@/lib/copy";
import { ISSUES_URL, RELEASES_URL, REPO_URL } from "@/lib/site";

import twig from "@/assets/props/twig.png";

/** 모든 페이지가 함께 쓰는 맨 아랫줄. */
export function Colophon({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <footer className="colophon container">
      <p className="colophon-mark">
        <Prop src={twig} className="prop--twig" />
        <span className="wordmark">Snowy</span>
      </p>
      <p className="colophon-line" lang="en">Made with Godot</p>
      <p className="colophon-links">
        <a href={ISSUES_URL}>{t.reportBug}</a>
        <a href={REPO_URL}>{t.repository}</a>
        <a href={RELEASES_URL}>{t.allVersions}</a>
      </p>
    </footer>
  );
}
