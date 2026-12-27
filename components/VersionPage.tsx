import { Colophon } from "@/components/Colophon";
import { DownloadControl } from "@/components/DownloadControl";
import { LangSwitch } from "@/components/LangSwitch";
import { COPY, HOME, versionPath, type Lang } from "@/lib/copy";
import { formatDate, formatSize, type VersionInfo } from "@/lib/release";
import { RELEASES_URL } from "@/lib/site";

/** 버전 하나의 다운로드와 릴리스 노트를 보여 주는 페이지 (/0.8.0, /en/0.8.0). */
export function VersionPage({ lang, info }: { lang: Lang; info: VersionInfo }) {
  const t = COPY[lang];
  const [windows, mac] = info.downloads;
  const sizes = info.downloads.filter((d) => d.size !== null).map((d) => `${d.label} ${formatSize(d.size!)}`);

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>

      <header className="masthead container">
        <a className="wordmark" href={HOME[lang]} aria-label={t.homeLabel}>
          Snowy
        </a>
        <LangSwitch lang={lang} hrefs={{ ko: versionPath("ko", info.version), en: versionPath("en", info.version) }} />
      </header>

      <main id="main" className="release container">
        <div className="release-head">
          <div className="release-name">
            <h1>Snowy {info.version}</h1>
            {info.publishedAt && (
              <p className="release-date">
                <time dateTime={info.publishedAt}>{formatDate(info.publishedAt, t.dateLocale)}</time>
                {info.prerelease && <>, {t.prerelease}</>}
              </p>
            )}
          </div>
          <div className="release-get">
            <div className="actions">
              <DownloadControl d={windows} primary lang={lang} />
              <DownloadControl d={mac} primary={false} lang={lang} />
            </div>
            {sizes.length > 0 && <p className="release-size num">{sizes.join(", ")}</p>}
            {info.latest && (
              <p className="release-latest">
                <a href={versionPath(lang, info.latest)}>{t.newestVersion(info.latest)}</a>
              </p>
            )}
          </div>
        </div>

        <section className="release-notes" aria-labelledby="notes-title">
          <h2 id="notes-title">{t.notesTitle}</h2>
          <div className="release-notes-text">
            {info.state === "unknown" && <p>{t.unknownVersion}</p>}
            {info.state === "ok" && !info.note && <p>{t.noNotes}</p>}
            {info.note && (
              <>
                {info.note.lang !== lang && <p className="notes-language">{t.noteLanguage}</p>}
                {/* GitHub 이 릴리스 노트 마크다운을 정리해서 만든 HTML 입니다. */}
                <div className="note-body note-body--large" lang={info.note.lang} dangerouslySetInnerHTML={{ __html: info.note.html }} />
              </>
            )}
            <a className="note-link" href={info.pageUrl}>
              {t.viewOnGitHub}
            </a>
          </div>
        </section>

        <nav className="release-nav" aria-label={t.versionNavLabel}>
          {info.older && (
            <a href={versionPath(lang, info.older)} rel="prev">
              {t.olderVersion(info.older)}
            </a>
          )}
          {info.newer && (
            <a href={versionPath(lang, info.newer)} rel="next">
              {t.newerVersion(info.newer)}
            </a>
          )}
          <a className="release-nav-home" href={HOME[lang]}>
            {t.aboutGame}
          </a>
        </nav>
      </main>

      <Colophon lang={lang} />
    </>
  );
}

/** 없는 버전이나 없는 주소로 들어왔을 때. */
export function VersionNotFound({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <>
      <header className="masthead container">
        <a className="wordmark" href={HOME[lang]} aria-label={t.homeLabel}>
          Snowy
        </a>
        <LangSwitch lang={lang} />
      </header>
      <main id="main" className="release release--missing container">
        <h1>{t.missingTitle}</h1>
        <p className="release-missing-links">
          <a href={HOME[lang]}>{t.homeLabel}</a>
          <a href={RELEASES_URL}>{t.allVersions}</a>
        </p>
      </main>
      <Colophon lang={lang} />
    </>
  );
}
