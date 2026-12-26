import Image from "next/image";
import { GlideLink } from "@/components/GlideLink";
import { LangSwitch } from "@/components/LangSwitch";
import { PlayVideo } from "@/components/PlayVideo";
import { ScrollSettle } from "@/components/ScrollSettle";
import { formatDate, formatSize, getRelease, type Download } from "@/lib/release";
import { COPY, HOME, type Lang } from "@/lib/copy";
import { ISSUES_URL, RELEASES_URL, REPO_URL, TRAILERS } from "@/lib/site";

import fountain from "@/assets/scenes/fountain.jpg";
import hotSpring from "@/assets/scenes/hot-spring.jpg";
import bedroom from "@/assets/scenes/bedroom.jpg";
import yard from "@/assets/scenes/yard.jpg";
import coalFace from "@/assets/props/coal-face.png";
import twig from "@/assets/props/twig.png";

/** 도구 칸에서 잘라 낸 소품. 파일은 캡처의 2배 크기이고, 캡처의 1.4배로 보여 줍니다. */
function Prop({ src, className }: { src: typeof twig; className: string }) {
  return (
    <Image
      src={src}
      width={Math.round(src.width * 0.7)}
      height={Math.round(src.height * 0.7)}
      alt=""
      aria-hidden="true"
      unoptimized
      className={`prop ${className}`}
    />
  );
}

/** 플랫폼별 다운로드 버튼. 릴리스 상태에 따라 문구와 목적지가 함께 바뀝니다. */
function DownloadControl({ d, primary, lang }: { d: Download; primary: boolean; lang: Lang }) {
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

/** 두 언어가 함께 쓰는 소개 페이지. 문구는 lib/copy.tsx 에서 가져옵니다. */
export async function HomePage({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const release = await getRelease(lang);
  const [windows, mac] = release.downloads;

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>

      <header className="masthead container">
        <a className="wordmark" href={HOME[lang]} aria-label={t.homeLabel}>
          Snowy
        </a>
        <div className="masthead-side">
          <GlideLink className="masthead-link" href="#download">
            {t.downloadLink}
          </GlideLink>
          <LangSwitch lang={lang} />
        </div>
      </header>

      <main id="main">
        <section className="opening container" aria-labelledby="title">
          <PlayVideo
            trailers={TRAILERS.map((file) => ({ file, ...t.trailers[file] }))}
            text={{ picker: t.trailerPicker, play: t.play, pause: t.pause }}
          />
          <div className="opening-text">
            <h1 id="title">{t.headline}</h1>
            <div className="opening-side">
              <p className="lede">{t.lede}</p>
              <div className="actions">
                {release.state === "none" ? (
                  <GlideLink className="btn" href="#download">
                    {t.downloadGuide}
                  </GlideLink>
                ) : (
                  <>
                    <DownloadControl d={windows} primary lang={lang} />
                    <DownloadControl d={mac} primary={false} lang={lang} />
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="places" aria-labelledby="places-title" data-settle="edges">
          <div className="container places-grid">
            <div className="places-head">
              <h2 id="places-title">{t.placesTitle}</h2>
              <p className="places-lede">{t.placesLede}</p>
            </div>

            <figure className="scene scene--fountain">
              <div className="scene-frame" data-slot="scene-fountain" data-kind="product" data-alt="얼어붙은 분수 위의 눈사람">
                <Image
                  src={fountain}
                  sizes="(min-width: 60rem) 62vw, 100vw"
                  placeholder="blur"
                  alt={t.fountain.alt}
                />
              </div>
              <figcaption>
                <span className="scene-name">{t.fountain.name}</span>
              </figcaption>
            </figure>

            <figure className="scene scene--spring">
              <div className="scene-frame" data-slot="scene-spring" data-kind="product" data-alt="노천 온천과 석등 위의 눈사람">
                <Image
                  src={hotSpring}
                  sizes="(min-width: 60rem) 30vw, 100vw"
                  placeholder="blur"
                  alt={t.spring.alt}
                />
              </div>
              <figcaption>
                <span className="scene-name">{t.spring.name}</span>
              </figcaption>
            </figure>

            <figure className="scene scene--bed">
              <div className="scene-frame" data-slot="scene-bed" data-kind="product" data-alt="방 안 침대 위의 눈사람">
                <Image
                  src={bedroom}
                  sizes="(min-width: 60rem) 30vw, 100vw"
                  placeholder="blur"
                  alt={t.bedroom.alt}
                />
              </div>
              <figcaption>
                <span className="scene-name">{t.bedroom.name}</span>
              </figcaption>
            </figure>

          </div>
        </section>

        <section id="download" className="download container" aria-labelledby="download-title" tabIndex={-1} data-settle="top">
          <div className="download-side">
          <figure className="download-picture">
            <div className="scene-frame" data-slot="scene-yard" data-kind="product" data-alt="마당에 세운 눈사람 둘">
              <Image
                src={yard}
                sizes="(min-width: 60rem) 55vw, 100vw"
                placeholder="blur"
                alt={t.yardAlt}
              />
            </div>
            <figcaption className="find find--coal">
              <Prop src={coalFace} className="prop--coal" />
              {t.yardCaption}
            </figcaption>
          </figure>

          {release.notes.length > 0 && (
            <div className="notes" aria-labelledby="notes-title">
              <h3 id="notes-title" className="notes-title">
                {t.notesTitle}
              </h3>
              {release.notes.some((n) => n.lang !== lang) && <p className="notes-language">{t.notesLanguage}</p>}
              {release.notes.map((n) => (
                <details key={n.tag} className="note">
                  <summary>
                    <span className="note-tag num">{n.tag}</span>
                    {n.title && <span className="note-name" lang="ko">{n.title}</span>}
                    {n.prerelease && <span className="note-date">{t.prerelease}</span>}
                    {n.publishedAt && (
                      <time className="note-date" dateTime={n.publishedAt}>
                        {formatDate(n.publishedAt, t.dateLocale)}
                      </time>
                    )}
                  </summary>
                  {/* GitHub 이 릴리스 노트 마크다운을 정리해서 만든 HTML 입니다. */}
                  <div className="note-body" lang={n.lang} dangerouslySetInnerHTML={{ __html: n.html }} />
                  <a className="note-link" href={n.url}>
                    {t.viewOnGitHub}
                  </a>
                </details>
              ))}
            </div>
          )}
          </div>

          <div className="download-body">
            <h2 id="download-title">{t.downloadTitle}</h2>

            <ul className="platforms" role="list">
              {release.downloads.map((d) => (
                <li key={d.id} className="platform">
                  <DownloadControl d={d} primary={d.id === "windows"} lang={lang} />
                  <p className="platform-file">
                    {d.fileName}
                    {d.size !== null && <span className="num">, {formatSize(d.size)}</span>}
                  </p>
                  <p className="platform-note">
                    {t.platforms[d.id].howTo}
                    {t.platforms[d.id].needs && <> {t.platforms[d.id].needs}</>}
                  </p>
                </li>
              ))}
            </ul>

            <p className="version">
              {release.state === "ok" && release.tag && (
                <>
                  {t.version(
                    <span className="num">{release.tag}</span>,
                    release.publishedAt && formatDate(release.publishedAt, t.dateLocale),
                    release.prerelease,
                  )}{" "}
                </>
              )}
              {release.state === "none" && t.noRelease}
              {release.state === "unknown" && <>{t.unknownRelease} </>}
              {release.state !== "none" && <a href={RELEASES_URL}>{t.olderVersions}</a>}
            </p>

            <details className="first-run">
              <summary>{t.firstRunTitle}</summary>
              <p>{t.firstRunReason}</p>
              <p>
                <strong>{windows.label}</strong>: {t.platforms.windows.firstRun}
              </p>
              <p>
                <strong>{mac.label}</strong>: {t.platforms.mac.firstRun}
              </p>
            </details>
          </div>
        </section>
      </main>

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
      <ScrollSettle />
    </>
  );
}
