import Image from "next/image";
import { GlideLink } from "@/components/GlideLink";
import { PlayVideo } from "@/components/PlayVideo";
import { ScrollSettle } from "@/components/ScrollSettle";
import { formatDate, formatSize, getRelease, type Download } from "@/lib/release";
import { PLAY_VIDEO, RELEASES_URL, REPO_URL } from "@/lib/site";

import fountain from "@/assets/scenes/fountain.jpg";
import hotSpring from "@/assets/scenes/hot-spring.jpg";
import bedroom from "@/assets/scenes/bedroom.jpg";
import yard from "@/assets/scenes/yard.jpg";
import coalFace from "@/assets/props/coal-face.png";
import twig from "@/assets/props/twig.png";

// 최신 릴리스를 10분마다 다시 읽습니다 (lib/release.ts 의 RELEASE_REVALIDATE 와 같게).
export const revalidate = 600;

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
function DownloadControl({ d, primary }: { d: Download; primary: boolean }) {
  const cls = primary ? "btn" : "btn btn--quiet";
  if (d.kind === "missing" || !d.href) {
    return (
      <span className="btn btn--quiet" aria-disabled="true">
        {d.label} 준비 중
      </span>
    );
  }
  if (d.kind === "page") {
    return (
      <a className={cls} href={d.href}>
        {d.label} 릴리스 페이지
      </a>
    );
  }
  return (
    <a className={cls} href={d.href}>
      {d.label} 다운로드
    </a>
  );
}

export default async function Home() {
  const release = await getRelease();
  const [windows, mac] = release.downloads;

  return (
    <>
      <a className="skip" href="#main">
        본문으로 건너뛰기
      </a>

      <header className="masthead container">
        <a className="wordmark" href="/" aria-label="Snowy 첫 화면">
          Snowy
        </a>
        <GlideLink className="masthead-link" href="#download">
          다운로드
        </GlideLink>
      </header>

      <main id="main">
        <section className="opening container" aria-labelledby="title">
          <PlayVideo
            webm={PLAY_VIDEO.webm}
            mp4={PLAY_VIDEO.mp4}
            poster={PLAY_VIDEO.poster}
            label="Snowy 플레이 영상: 눈을 굴려 눈사람을 쌓는 장면"
          />
          <div className="opening-text">
            <h1 id="title">눈이 와요</h1>
            <div className="opening-side">
              <p className="lede">Snowy는 눈을 굴려 혼자 눈사람을 만드는 1인칭 게임이에요.</p>
              <div className="actions">
                {release.state === "none" ? (
                  <GlideLink className="btn" href="#download">
                    다운로드 안내
                  </GlideLink>
                ) : (
                  <>
                    <DownloadControl d={windows} primary />
                    <DownloadControl d={mac} primary={false} />
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="places" aria-labelledby="places-title" data-settle="edges">
          <div className="container places-grid">
            <div className="places-head">
              <h2 id="places-title">눈사람 세울 자리를 찾아서</h2>
              <p className="places-lede">곳곳에 숨겨진 겨울 풍경들</p>
            </div>

            <figure className="scene scene--fountain">
              <div className="scene-frame" data-slot="scene-fountain" data-kind="product" data-alt="얼어붙은 분수 위의 눈사람">
                <Image
                  src={fountain}
                  sizes="(min-width: 60rem) 62vw, 100vw"
                  placeholder="blur"
                  alt="얼어붙은 분수의 맨 위 접시에 털모자를 쓴 눈사람이 서 있고, 오른쪽에서 가로등이 켜져 있다."
                />
              </div>
              <figcaption>
                <span className="scene-name">얼어붙은 분수</span>
              </figcaption>
            </figure>

            <figure className="scene scene--spring">
              <div className="scene-frame" data-slot="scene-spring" data-kind="product" data-alt="노천 온천과 석등 위의 눈사람">
                <Image
                  src={hotSpring}
                  sizes="(min-width: 60rem) 30vw, 100vw"
                  placeholder="blur"
                  alt="김이 오르는 노천 온천에 유자가 떠 있고, 바위 너머 석등 위에 눈사람이 서 있다."
                />
              </div>
              <figcaption>
                <span className="scene-name">노천 온천</span>
              </figcaption>
            </figure>

            <figure className="scene scene--bed">
              <div className="scene-frame" data-slot="scene-bed" data-kind="product" data-alt="방 안 침대 위의 눈사람">
                <Image
                  src={bedroom}
                  sizes="(min-width: 60rem) 30vw, 100vw"
                  placeholder="blur"
                  alt="따뜻한 방 안, 빨간 줄무늬 이불을 덮은 침대 위에 검은 모자와 빨간 목도리를 한 작은 눈사람이 앉아 있다. 바닥에는 빨간 동심원 무늬 러그가 깔려 있다."
                />
              </div>
              <figcaption>
                <span className="scene-name">따뜻한 방</span>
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
                alt="마당에 큰 눈사람과 작은 눈사람이 나란히 서 있다. 큰 눈사람은 털모자와 줄무늬 목도리를 하고 나뭇가지 팔을 벌리고 있고, 작은 눈사람은 검은 모자를 썼다."
              />
            </div>
            <figcaption className="find find--coal">
              <Prop src={coalFace} className="prop--coal" />
              집 근처에 첫 눈사람을 꾸밀 만큼의 아이템이 숨어있어요
            </figcaption>
          </figure>

          {release.notes.length > 0 && (
            <div className="notes" aria-labelledby="notes-title">
              <h3 id="notes-title" className="notes-title">
                릴리스 노트
              </h3>
              {release.notes.map((n) => (
                <details key={n.tag} className="note">
                  <summary>
                    <span className="note-tag num">{n.tag}</span>
                    {n.title && <span className="note-name">{n.title}</span>}
                    {n.prerelease && <span className="note-date">시험판</span>}
                    {n.publishedAt && (
                      <time className="note-date" dateTime={n.publishedAt}>
                        {formatDate(n.publishedAt)}
                      </time>
                    )}
                  </summary>
                  {/* GitHub 이 릴리스 노트 마크다운을 정리해서 만든 HTML 입니다. */}
                  <div className="note-body" dangerouslySetInnerHTML={{ __html: n.html }} />
                  <a className="note-link" href={n.url}>
                    GitHub에서 보기
                  </a>
                </details>
              ))}
            </div>
          )}
          </div>

          <div className="download-body">
            <h2 id="download-title">Snowy 다운로드</h2>

            <ul className="platforms" role="list">
              {release.downloads.map((d) => (
                <li key={d.id} className="platform">
                  <DownloadControl d={d} primary={d.id === "windows"} />
                  <p className="platform-file">
                    {d.fileName}
                    {d.size !== null && <span className="num">, {formatSize(d.size)}</span>}
                  </p>
                  <p className="platform-note">
                    {d.howTo}
                    {d.needs && <> {d.needs}</>}
                  </p>
                </li>
              ))}
            </ul>

            <p className="version">
              {release.state === "ok" && release.tag && (
                <>
                  {release.publishedAt ? `${formatDate(release.publishedAt)}에 올린 ` : ""}
                  <span className="num">{release.tag}</span> {release.prerelease ? "시험판" : "버전"}이에요.{" "}
                </>
              )}
              {release.state === "none" && <>아직 올라온 버전이 없어요. 첫 버전이 올라오면 이 자리에서 바로 받을 수 있어요.</>}
              {release.state === "unknown" && <>지금은 버전 정보를 불러오지 못했어요. 버튼은 릴리스 목록으로 이어져요. </>}
              {release.state !== "none" && <a href={RELEASES_URL}>지난 버전 보기</a>}
            </p>

            <details className="first-run">
              <summary>처음 열 때 경고가 뜨면</summary>
              <p>
                {windows.label}: {windows.firstRun}
              </p>
              <p>
                {mac.label}: {mac.firstRun}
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
          <a href={REPO_URL}>GitHub 저장소</a>
          <a href={RELEASES_URL}>모든 버전</a>
        </p>
      </footer>
      <ScrollSettle />
    </>
  );
}
