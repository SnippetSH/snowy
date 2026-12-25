"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  webm: string | null;
  mp4: string | null;
  poster: string | null;
  label: string;
};

/**
 * 첫 화면의 플레이 영상. 소리 없이 반복하고, 화면 밖으로 나가면 멈추고,
 * 움직임 줄이기를 켠 사람에게는 멈춘 채로 보여 줍니다.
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
    if (seen && !held) v.play().catch(() => {});
    else v.pause();
  }, [seen, held]);

  if (!webm && !mp4) {
    return <div className="play-frame" data-slot="play-video" data-alt={label} aria-hidden="true" />;
  }

  return (
    <figure ref={frame} className="play-frame" data-slot="play-video">
      <video ref={video} muted loop playsInline preload="metadata" poster={poster ?? undefined} aria-label={label}>
        {webm && <source src={webm} type="video/webm" />}
        {mp4 && <source src={mp4} type="video/mp4" />}
      </video>
      <button type="button" className="play-toggle" data-keep onClick={() => setHeld((h) => !h)}>
        {held ? "영상 재생" : "영상 멈춤"}
      </button>
    </figure>
  );
}
