"use client";

import { useEffect, useRef } from "react";

/**
 * A jade light that follows the pointer around its parent section, easing behind it.
 * Rests on the hero whisk when the pointer leaves, and on touch devices.
 */
export function PointerGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rest = () => {
      const art = host.querySelector(".hero-art");
      const h = host.getBoundingClientRect();
      if (!art) return { x: h.width * 0.7, y: h.height * 0.45 };
      const a = art.getBoundingClientRect();
      return { x: a.left - h.left + a.width / 2, y: a.top - h.top + a.height / 2 };
    };

    let target = rest();
    const pos = { ...target };
    let frame = 0;

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.08;
      pos.y += (target.y - pos.y) * 0.08;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (Math.abs(target.x - pos.x) > 0.5 || Math.abs(target.y - pos.y) > 0.5) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };
    const go = () => { if (!frame) frame = requestAnimationFrame(tick); };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const h = host.getBoundingClientRect();
      target = { x: e.clientX - h.left, y: e.clientY - h.top };
      el.dataset.active = "true";
      go();
    };
    const leave = () => { target = rest(); delete el.dataset.active; go(); };
    const resize = () => { if (!el.dataset.active) { target = rest(); go(); } };

    el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <div ref={ref} className="pointer-glow" aria-hidden="true" />;
}
