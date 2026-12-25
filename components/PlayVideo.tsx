"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";

// 코덱까지 적어 두면 AV1 을 못 푸는 브라우저(구형 기기의 Safari 등)가 WebM 을 건너뛰고 MP4 로 갑니다.
// public/video 의 파일을 다시 만들면 ffprobe 로 profile, level 을 보고 맞춰 주세요.
const WEBM_TYPE = 'video/webm; codecs="av01.0.08M.10"'; // AV1 Main, level 4.0, 10비트
const MP4_TYPE = 'video/mp4; codecs="avc1.640028"'; // H.264 High, level 4.0

type Props = {
  webm: string | null;
  mp4: string | null;
  poster: string | null;
  label: string;
};

/**
 * 첫 화면의 플레이 영상. 소리 없이 반복하고, 화면을 누르면 멈추거나 다시 재생하고,
 * 화면 밖으로 나가면 멈추고, 움직임 줄이기를 켠 사람에게는 멈춘 채로 보여 줍니다.
 * 자동 재생 속성은 쓰지 않고, 설정을 확인한 뒤에만 재생합니다.
 * 영상이 아직 없으면 같은 크기의 빈 자리만 남깁니다.
 */
export function PlayVideo({ webm, mp4, poster, label }: Props) {
  const frame = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  // null: 아직 설정을 확인하지 않음
  const [held, setHeld] = useState<boolean | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    setHeld(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v || held === null) return;
    // React 가 muted 를 속성으로만 넣는 경우가 있어, 자동 재생 규칙(소리 없는 영상만 허용)을 위해 직접 켭니다.
    v.defaultMuted = true;
    v.muted = true;
    if (seen && !held) v.play().catch(() => {});
    else v.pause();
  }, [seen, held]);

  // 첫 화면에서 가장 먼저 보이는 그림이라 포스터를 미리 받아 둡니다.
  if (poster) preload(poster, { as: "image", fetchPriority: "high" });

  if (!webm && !mp4) {
    return <div className="play-frame" data-slot="play-video" data-alt={label} aria-hidden="true" />;
  }

  return (
    <figure ref={frame} className="play-frame" data-slot="play-video">
      <video ref={video} muted loop playsInline preload="auto" poster={poster ?? undefined} aria-label={label}>
        {webm && <source src={webm} type={WEBM_TYPE} />}
        {mp4 && <source src={mp4} type={MP4_TYPE} />}
      </video>
      {/* 유튜브처럼 화면 어디를 눌러도 멈추고 다시 재생합니다. 멈춰 있을 때만 가운데에 재생 표시가 뜹니다. */}
      <button
        type="button"
        className="play-surface"
        data-keep
        aria-label={held ? "영상 재생" : "영상 멈춤"}
        onClick={() => setHeld((h) => !h)}
      >
        {held && (
          <span className="play-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
              <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z" />
            </svg>
          </span>
        )}
      </button>
    </figure>
  );
}
