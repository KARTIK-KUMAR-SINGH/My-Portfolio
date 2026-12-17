"use client";
import { useEffect, useRef } from "react";

type Trace = { pts: [number, number][]; len: number; t: number; speed: number; cyan: boolean };

// Animated circuit-board traces with moving signal pulses.
export default function CircuitBg() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CELL = 22;
    let traces: Trace[] = [];
    let w = 0, h = 0, raf = 0;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 26000);
      traces = [];
      for (let i = 0; i < n; i++) {
        let x = Math.round((Math.random() * w) / CELL) * CELL;
        let y = Math.round((Math.random() * h) / CELL) * CELL;
        const pts: [number, number][] = [[x, y]];
        let horiz = Math.random() > 0.5, len = 0;
        const segs = 3 + Math.floor(Math.random() * 3);
        for (let s = 0; s < segs; s++) {
          const d = (2 + Math.floor(Math.random() * 7)) * CELL * (Math.random() > 0.5 ? 1 : -1);
          if (horiz) x += d; else y += d;
          pts.push([x, y]); len += Math.abs(d); horiz = !horiz;
        }
        traces.push({ pts, len, t: Math.random(), speed: 0.0015 + Math.random() * 0.003, cyan: Math.random() > 0.8 });
      }
    };

    const pointAt = (tr: Trace, t: number): [number, number] => {
      let d = t * tr.len;
      for (let i = 1; i < tr.pts.length; i++) {
        const [ax, ay] = tr.pts[i - 1], [bx, by] = tr.pts[i];
        const seg = Math.abs(bx - ax) + Math.abs(by - ay);
        if (d <= seg) return [ax + ((bx - ax) * d) / seg, ay + ((by - ay) * d) / seg];
        d -= seg;
      }
      return tr.pts[tr.pts.length - 1];
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const tr of traces) {
        const rgb = tr.cyan ? "160,140,255" : "77,184,255";
        ctx.strokeStyle = `rgba(${rgb},0.13)`; ctx.lineWidth = 1.2; ctx.shadowBlur = 0;
        ctx.beginPath(); ctx.moveTo(tr.pts[0][0], tr.pts[0][1]);
        for (let i = 1; i < tr.pts.length; i++) ctx.lineTo(tr.pts[i][0], tr.pts[i][1]);
        ctx.stroke();
        for (const p of [tr.pts[0], tr.pts[tr.pts.length - 1]]) {
          ctx.beginPath(); ctx.arc(p[0], p[1], 2.6, 0, Math.PI * 2);
          ctx.fillStyle = "#050810"; ctx.fill();
          ctx.strokeStyle = `rgba(${rgb},0.4)`; ctx.stroke();
        }
        const [px, py] = pointAt(tr, tr.t);
        ctx.shadowColor = `rgb(${rgb})`; ctx.shadowBlur = 12;
        ctx.fillStyle = `rgba(${rgb},0.95)`;
        ctx.beginPath(); ctx.arc(px, py, 1.8, 0, Math.PI * 2); ctx.fill();
        tr.t += tr.speed; if (tr.t > 1) tr.t = 0;
      }
      ctx.shadowBlur = 0;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    build(); draw();
    const onResize = () => { build(); if (reduce) draw(); };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="absolute inset-0 h-full w-full"
      style={{
        maskImage: "radial-gradient(ellipse at 50% 35%, black 30%, transparent 78%)",
        WebkitMaskImage: "radial-gradient(ellipse at 50% 35%, black 30%, transparent 78%)",
      }}
    />
  );
}
