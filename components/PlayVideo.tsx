"use client";

import { useEffect, useRef, useState } from "react";
import type { TrailerId } from "@/lib/site";
import { preload } from "react-dom";

// 코덱까지 적어 두면 AV1 을 못 푸는 브라우저(구형 기기의 Safari 등)가 WebM 을 건너뛰고 MP4 로 갑니다.
// public/video 의 파일을 다시 만들면 ffprobe 로 profile, level 을 보고 맞춰 주세요.
const WEBM_TYPE = 'video/webm; codecs="av01.0.08M.10"'; // AV1 Main, level 4.0, 10비트
const MP4_TYPE = 'video/mp4; codecs="avc1.640028"'; // H.264 High, level 4.0

type Props = {
  trailers: { file: TrailerId; title: string; label: string }[];
  text: { picker: string; play: string; pause: string };
};

export function PlayVideo({ trailers, text }: Props) {
  const [index, setIndex] = useState(0);
  const { file, label } = trailers[index];
  const src = "/video/" + file;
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
  }, [seen, held, index]);

  // 첫 화면에서 가장 먼저 보이는 그림이라 포스터를 미리 받아 둡니다.
  preload("/video/play-poster.webp", { as: "image", fetchPriority: "high" });

  return (
    <figure ref={frame} className="play-frame" data-slot="play-video">
      <video key={file} ref={video} muted playsInline preload="metadata"
        poster={src + "-poster.webp"} aria-label={label}
        onEnded={() => setIndex((i) => (i + 1) % trailers.length)}>
        <source src={src + ".webm"} type={WEBM_TYPE} />
        <source src={src + ".mp4"} type={MP4_TYPE} />
      </video>
      {/* 유튜브처럼 화면 어디를 눌러도 멈추고 다시 재생합니다. 멈춰 있을 때만 가운데에 재생 표시가 뜹니다. */}
      <button
        type="button"
        className="play-surface"
        data-keep
        aria-label={held ? text.play : text.pause}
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
      <figcaption className="trailer-picker" aria-label={text.picker}>
        {trailers.map(({ title, file }, i) => (
          <button type="button" key={file} data-keep aria-pressed={index === i}
            onClick={() => { setIndex(i); setHeld(false); }}>
            {title}
          </button>
        ))}
      </figcaption>
    </figure>
  );
}
