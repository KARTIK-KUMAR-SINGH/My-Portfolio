"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";

// Types and deletes a list of words, one after another.
export function Typed({ words }: { words: readonly string[] }) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, n = words[0].length, del = true, timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[i];
      if (del) {
        n--; setText(word.slice(0, n));
        if (n === 0) { del = false; i = (i + 1) % words.length; }
        timer = setTimeout(tick, 45);
      } else {
        const next = words[i]; n++; setText(next.slice(0, n));
        if (n === next.length) { del = true; timer = setTimeout(tick, 1700); }
        else timer = setTimeout(tick, 85);
      }
    };
    timer = setTimeout(tick, 1700);
    return () => clearTimeout(timer);
  }, [words]);
  return (
    <span>
      <span className="text-acc">{text}</span>
      <span className="caret ml-1" aria-hidden />
    </span>
  );
}

// Counts up from 0 when it scrolls into view.
export function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now(), dur = 1300;
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref} className="tabular-nums">{n}{suffix}</span>;
}

// Fades content in as you scroll to it.
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); }
    }, { threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

// Your photo; shows your initials until you add public/me.jpg.
export function Avatar({ src, initials }: { src: string; initials: string }) {
  const [ok, setOk] = useState(true);
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => {
    // Catches a missing photo that failed before the page became interactive.
    if (img.current && img.current.complete && img.current.naturalWidth === 0) setOk(false);
  }, []);
  return (
    <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-acc/40 bg-ink shadow-[0_0_24px_-6px_#86ff5c]">
      {ok && <img ref={img} src={src} alt="" className="absolute inset-0 h-full w-full object-cover" onError={() => setOk(false)} />}
      {!ok && <div className="flex h-full w-full items-center justify-center font-mono text-lg font-bold text-acc">{initials}</div>}
    </div>
  );
}
