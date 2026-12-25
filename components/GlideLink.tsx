"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: `#${string}` };

// 가속했다가 내려앉는 곡선. 거리에 따라 0.38~0.65초.
const curve = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const duration = (distance: number) => Math.min(650, Math.max(380, Math.abs(distance) * 0.25));

/**
 * 같은 페이지 안의 자리로 빠르게 미끄러져 내려가는 링크.
 * 움직임 줄이기를 켠 사람에게는 바로 이동하고, 도중에 휠이나 터치로 스크롤하면 거기서 멈춥니다.
 * 스크립트가 없으면 보통 앵커 링크로 동작합니다.
 */
export function GlideLink({ href, onClick, ...rest }: Props) {
  function glide(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();

    // 브라우저의 앵커 이동과 같은 자리에 내려앉도록 scroll-padding-top 과 scroll-margin-top 을 함께 셉니다.
    const root = document.documentElement;
    const pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const end = Math.max(0, Math.min(target.getBoundingClientRect().top + window.scrollY - pad - margin, root.scrollHeight - window.innerHeight));
    const arrive = () => {
      history.pushState(null, "", href);
      target.focus({ preventScroll: true });
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo(0, end);
      arrive();
      return;
    }

    // 미끄러지는 동안에는 ScrollSettle 이 끼어들지 않게 표시해 둡니다.
    root.dataset.gliding = "1";
    const start = window.scrollY;
    const distance = end - start;
    const total = duration(distance);
    const t0 = performance.now();
    let cancelled = false;
    const cancel = () => {
      cancelled = true;
    };
    window.addEventListener("wheel", cancel, { passive: true, once: true });
    window.addEventListener("touchstart", cancel, { passive: true, once: true });
    const done = () => {
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      delete root.dataset.gliding;
    };

    const step = (now: number) => {
      if (cancelled) return done();
      const p = Math.min(1, (now - t0) / total);
      window.scrollTo(0, start + distance * curve(p));
      if (p < 1) requestAnimationFrame(step);
      else {
        done();
        arrive();
      }
    };
    requestAnimationFrame(step);
  }

  return <a href={href} onClick={glide} {...rest} />;
}
