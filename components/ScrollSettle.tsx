"use client";

import { useEffect } from "react";

// 스크롤이 멈춘 자리가 띠 경계에서 이만큼 안쪽이면 경계로 맞춥니다. 더 멀면 그대로 둡니다.
const REACH = 72;
const TIME = 220;
const curve = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * 스크롤이 멈췄을 때, 띠의 경계가 화면 가장자리에 살짝 걸쳐 있으면 경계에 맞춰 줍니다.
 * data-settle="edges": 띠의 위와 아래가 화면 위와 아래에 맞는 두 자리
 * data-settle="top": 위가 화면 위에 맞는 자리
 * 넓은 화면과 마우스 환경에서만 동작하고, 움직임 줄이기를 켜면 동작하지 않습니다.
 * 브라우저의 scroll-snap 과 달리 경계에서 먼 곳은 끌어당기지 않아서, 원하는 만큼 내려갈 수 있습니다.
 */
export function ScrollSettle() {
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 60.0625rem) and (pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    let moving = false;
    let cancelled = false;

    const targets = () => {
      const out: number[] = [];
      document.querySelectorAll<HTMLElement>("[data-settle]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const top = r.top + window.scrollY;
        out.push(top);
        if (el.dataset.settle === "edges") out.push(top + r.height - window.innerHeight);
      });
      return out;
    };

    const settle = () => {
      if (!wide.matches || still.matches || moving || document.documentElement.dataset.gliding) return;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      let best: number | null = null;
      for (const t of targets()) {
        const to = Math.max(0, Math.min(max, Math.round(t)));
        const d = to - y;
        if (d !== 0 && Math.abs(d) <= REACH && (best === null || Math.abs(d) < Math.abs(best - y))) best = to;
      }
      if (best === null) return;

      const from = y;
      const distance = best - from;
      const t0 = performance.now();
      moving = true;
      cancelled = false;
      const step = (now: number) => {
        if (cancelled) {
          moving = false;
          return;
        }
        const p = Math.min(1, (now - t0) / TIME);
        window.scrollTo(0, from + distance * curve(p));
        if (p < 1) requestAnimationFrame(step);
        else moving = false;
      };
      requestAnimationFrame(step);
    };

    const onScroll = () => {
      if (moving) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 140);
    };
    const onInput = () => {
      cancelled = true;
      window.clearTimeout(timer);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onInput, { passive: true });
    window.addEventListener("touchstart", onInput, { passive: true });
    window.addEventListener("keydown", onInput);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onInput);
      window.removeEventListener("touchstart", onInput);
      window.removeEventListener("keydown", onInput);
    };
  }, []);

  return null;
}
