"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

type RGB = readonly [number, number, number];

// Warm palette, centre to edge: pale amber core, orange, deep red edges.
const CORE: RGB = [255, 214, 170];
const MID: RGB = [255, 130, 60];
const EDGE_A: RGB = [255, 84, 38];
const EDGE_B: RGB = [205, 44, 28];

/**
 * Page background: a ribbon of warm light strands that sweeps up from the
 * lower left, fanning out and pinching together as it drifts with time and
 * scroll. One fixed canvas behind everything, drawn at up to 1.5x pixel
 * density. Reduced motion gets a single still frame; a hidden tab pauses.
 */
export function Aurora() {
  const ref = useRef<HTMLCanvasElement>(null);
  // Case studies are long reads: keep the ribbon quieter behind the text.
  const reading = /^\/work\/[^/]+/.test(usePathname());

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let strands = 44;
    let raf = 0;
    let t = 20;
    let last = performance.now();
    let scrollEase = window.scrollY;

    // Drifting sparks: position along the ribbon (u) and across it (k).
    const sparks = Array.from({ length: 34 }, () => ({
      u: Math.random() * 1.2 - 0.1,
      k: (Math.random() - 0.5) * 0.9,
      v: 0.006 + Math.random() * 0.014,
      r: 0.6 + Math.random() * 1.6,
      p: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      strands = w < 768 ? 28 : 44;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Low-res buffer for the glow: drawn at 1/6 size and scaled up, so the
    // bilinear upscale does the blurring for free.
    const glow = document.createElement("canvas");
    const gctx = glow.getContext("2d");
    const G = 6;

    // Centre line of the ribbon at u (0..1, lower left to upper right).
    const centre = (u: number, s: number) => {
      const narrow = w < 768;
      const x = w * (narrow ? -0.15 + 1.35 * u : -0.02 + 1.08 * u);
      const y =
        h * (1.08 - 1.05 * u) +
        Math.sin(u * Math.PI * 1.25 + t * 0.09 + s) * h * 0.2 +
        Math.sin(u * 5.1 - t * 0.13) * h * 0.035;
      return [x, y] as const;
    };

    // Point on strand k (-0.5..0.5). The offset runs along the curve's
    // normal and swings through cos(), so the bundle twists: it fans out,
    // pinches, and the strands cross over like a turning ribbon.
    const point = (u: number, k: number, i: number, s: number) => {
      const [x0, y0] = centre(u, s);
      const [x1, y1] = centre(u + 0.002, s);
      const dx = x1 - x0;
      const dy = y1 - y0;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const spread = Math.min(h, 900) * 0.42;
      const twist = Math.cos(u * 3.6 - t * 0.21 + s * 1.3);
      const off =
        k * spread * (0.12 + 0.88 * twist) +
        Math.sin(u * 9 + t * 0.55 + i * 1.3) * (1.5 + Math.abs(k) * 12);
      return [x0 + nx * off, y0 + ny * off] as const;
    };

    const strand = (
      c: CanvasRenderingContext2D,
      k: number,
      i: number,
      s: number,
      scale = 1,
    ) => {
      const segs = 90;
      c.beginPath();
      for (let j = 0; j <= segs; j++) {
        const [x, y] = point((j / segs) * 1.25 - 0.12, k, i, s);
        if (j === 0) c.moveTo(x / scale, y / scale);
        else c.lineTo(x / scale, y / scale);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const s = scrollEase * 0.0009;

      // Glow pass.
      if (gctx) {
        const gw = Math.ceil(w / G);
        const gh = Math.ceil(h / G);
        if (glow.width !== gw || glow.height !== gh) {
          glow.width = gw;
          glow.height = gh;
        }
        gctx.clearRect(0, 0, gw, gh);
        gctx.globalCompositeOperation = "lighter";
        gctx.lineCap = "round";
        for (let g = 0; g < 9; g++) {
          const k = g / 8 - 0.5;
          strand(gctx, k, g * 5, s, G);
          gctx.strokeStyle = `rgba(255,${Math.abs(k) < 0.2 ? 110 : 70},40,0.10)`;
          gctx.lineWidth = 7;
          gctx.stroke();
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(glow, 0, 0, gw * G, gh * G);
      }

      ctx.globalCompositeOperation = "lighter";

      // Strands.
      for (let i = 0; i < strands; i++) {
        const k = i / (strands - 1) - 0.5;
        const ak = Math.abs(k);
        const bright = i % 7 === 3;
        const c = ak < 0.08 ? CORE : ak < 0.22 ? MID : i % 2 ? EDGE_A : EDGE_B;
        const alpha = bright ? 0.6 : 0.08 + (1 - ak * 2) * 0.24;
        strand(ctx, k, i, s);
        ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
        ctx.lineWidth = bright ? 1.3 : 1;
        ctx.stroke();
      }

      // Sparks.
      for (const p of sparks) {
        const [x, y] = point(p.u, p.k, 0, s);
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.8 + p.p));
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,190,140,${0.55 * tw})`;
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      t += dt;
      scrollEase += (window.scrollY - scrollEase) * 0.06;
      for (const p of sparks) {
        p.u += p.v * dt;
        if (p.u > 1.1) p.u = -0.1;
      }
      draw();
      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const onResize = () => {
      resize();
      if (reduce) draw();
    };

    resize();
    if (reduce) draw();
    else raf = requestAnimationFrame(frame);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn(
        "no-print pointer-events-none fixed inset-0 -z-10 h-full w-full transition-opacity duration-700",
        reading ? "opacity-35" : "opacity-70",
      )}
    />
  );
}
