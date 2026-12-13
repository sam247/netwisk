"use client";

import { useEffect } from "react";

/**
 * Makes the hero whisk lean toward the pointer: a gentle 3D tilt and turn, with its
 * glow sliding toward the pointer side. Eases back to rest when the pointer leaves.
 * Renders nothing; it drives CSS variables on the parent section's .hero-art.
 */
export function WhiskTilt() {
  useEffect(() => {
    const art = document.querySelector<HTMLElement>(".hero-art");
    const host = art?.closest("section");
    if (!art || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.07;
      pos.y += (target.y - pos.y) * 0.07;
      art.style.setProperty("--px", pos.x.toFixed(4));
      art.style.setProperty("--py", pos.y.toFixed(4));
      frame =
        Math.abs(target.x - pos.x) > 0.001 || Math.abs(target.y - pos.y) > 0.001
          ? requestAnimationFrame(tick)
          : 0;
    };
    const go = () => { if (!frame) frame = requestAnimationFrame(tick); };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const a = art.getBoundingClientRect();
      const h = host.getBoundingClientRect();
      // -1..1 from the whisk's centre, scaled by the section size
      const nx = (e.clientX - (a.left + a.width / 2)) / (h.width / 2);
      const ny = (e.clientY - (a.top + a.height / 2)) / (h.height / 2);
      target.x = Math.max(-1, Math.min(1, nx));
      target.y = Math.max(-1, Math.min(1, ny));
      go();
    };
    const leave = () => { target.x = 0; target.y = 0; go(); };

    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return null;
}
