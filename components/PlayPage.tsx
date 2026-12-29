import Image from "next/image";
import { Colophon } from "@/components/Colophon";
import { LangSwitch } from "@/components/LangSwitch";
import { COPY, HOME, PLAY, type Lang } from "@/lib/copy";
import { getAppAndWebVersions } from "@/lib/release";
import { PLAY_URL } from "@/lib/site";

import fountain from "@/assets/scenes/fountain.jpg";

/** 웹 버전을 짧게 소개하고 게임으로 보내는 페이지 (/play, /en/play). */
export async function PlayPage({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const versions = await getAppAndWebVersions();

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
          <a className="masthead-link" href={`${HOME[lang]}#download`}>
            {t.downloadLink}
          </a>
          <LangSwitch lang={lang} hrefs={PLAY} />
        </div>
      </header>

      <main id="main" className="web container">
        <div className="web-text">
          <h1>{t.web.title}</h1>
          <p className="lede">{t.web.lede}</p>
          <dl className="web-facts">
            {t.web.facts.map((f) => (
              <div key={f.name}>
                <dt>{f.name}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
            <div>
              <dt>{t.web.behind.name}</dt>
              <dd>
                {t.web.behind.text}
                {versions && (
                  <>
                    <br />
                    {t.web.behind.versions(<span className="num">{versions.app}</span>, <span className="num">{versions.web}</span>)}
                  </>
                )}
              </dd>
            </div>
          </dl>
          <a className="btn web-go" href={PLAY_URL}>
            {t.web.go}
          </a>
          <p className="web-touch">{t.web.touch}</p>
        </div>

        <div className="scene-frame web-picture" data-slot="scene-web" data-kind="product">
          <Image src={fountain} sizes="(min-width: 60rem) 55vw, 100vw" placeholder="blur" loading="eager" alt={t.fountain.alt} />
        </div>
      </main>

      <Colophon lang={lang} />
    </>
  );
}
