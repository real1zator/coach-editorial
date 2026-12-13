"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Dict } from "@/i18n/dict";
import { actions } from "@/lib/store";
import { GoldDust } from "./gold-dust";
import { Magnetic } from "./motion";

const DURATION = 7000;

export function HeroSlider({ t }: { t: Dict["hero"] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef<number | null>(null);
  const n = t.slides.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => go(1), DURATION);
    return () => clearTimeout(id);
  }, [i, paused, go]);

  const s = t.slides[i];

  return (
    <section
      aria-roledescription="carousel"
      className={`relative h-[100svh] min-h-[620px] overflow-hidden bg-ink text-paper md:h-[calc(100svh-40px)] ${paused ? "paused" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      {t.slides.map((sl, k) => (
        <div
          key={sl.image}
          aria-hidden={k !== i}
          className="absolute inset-0 transition-opacity duration-[1600ms] ease-[var(--ease-lux)]"
          style={{ opacity: k === i ? 1 : 0, zIndex: k === i ? 1 : 0 }}
        >
          <Image
            key={k === i ? `on-${i}` : `off-${k}`}
            src={sl.image}
            alt=""
            fill
            priority={k === 0}
            sizes="100vw"
            className={`object-cover object-[50%_25%] ${k === i ? "slide-img" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 z-[2] bg-[linear-gradient(180deg,rgba(14,12,12,0.35)_0%,rgba(14,12,12,0)_30%,rgba(14,12,12,0.15)_55%,rgba(43,10,16,0.85)_100%)]" />
      <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_20%_80%,rgba(43,10,16,0.55),transparent_60%)]" />
      <GoldDust className="z-[3]" />

      <div className="relative z-[4] mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-[112px] pt-28 md:px-14 md:pb-16">
        <div key={i} className="max-w-[820px]">
          <p className="caps fade-up text-blush" style={{ "--d": "100ms" } as CSSProperties}>
            {s.eyebrow}
          </p>
          <h1 className="display mt-5 text-[64px] leading-[0.92] md:mt-7 md:text-[128px]">
            <span className="line-rise">
              <span style={{ "--d": "150ms" } as CSSProperties}>{s.title[0]}</span>
            </span>
            <span className="line-rise">
              <span className="shimmer italic" style={{ "--d": "280ms" } as CSSProperties}>
                {s.title[1]}
              </span>
            </span>
          </h1>
          <p className="fade-up mt-6 max-w-[480px] text-[15px] leading-7 text-paper/80 md:text-[17px]" style={{ "--d": "500ms" } as CSSProperties}>
            {s.text}
          </p>
        </div>

        <div className="fade-up mt-8 flex flex-col gap-2 sm:flex-row sm:gap-3" style={{ "--d": "650ms" } as CSSProperties}>
          <Magnetic block>
            <button onClick={() => actions.book("intro")} className="btn w-full whitespace-nowrap bg-paper px-5 text-ink [--fill:var(--color-wine)] sm:w-auto sm:px-8">
              {t.primary}
              <span aria-hidden>→</span>
            </button>
          </Magnetic>
          <a href="#shop" className="btn border border-paper/50 px-5 text-paper sm:px-8 [--fill:var(--color-paper)] [--hover-color:var(--color-ink)]">
            {t.secondary}
          </a>
        </div>

        <div className="mt-8 flex items-end justify-between gap-6 md:mt-14">
          <div className="flex flex-1 items-center gap-4 md:max-w-[520px]">
            <span className="caps tnum text-paper/90">
              {String(i + 1).padStart(2, "0")} <span className="text-paper/40">/ {String(n).padStart(2, "0")}</span>
            </span>
            <div className="flex flex-1 gap-2">
              {t.slides.map((_, k) => (
                <button
                  key={k}
                  aria-label={`${k + 1}`}
                  onClick={() => setI(k)}
                  className="group relative h-6 flex-1"
                >
                  <span className="absolute inset-x-0 top-1/2 h-px bg-paper/25" />
                  <span
                    key={k === i ? `bar-${i}` : undefined}
                    className={`absolute inset-x-0 top-1/2 h-px bg-paper ${k === i ? "bar-fill" : k < i ? "" : "scale-x-0"}`}
                    style={{ "--dur": `${DURATION}ms` } as CSSProperties}
                  />
                </button>
              ))}
            </div>
            <div className="hidden gap-2 md:flex">
              <button aria-label="prev" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-paper/30 transition hover:bg-paper hover:text-ink">←</button>
              <button aria-label="next" onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full border border-paper/30 transition hover:bg-paper hover:text-ink">→</button>
            </div>
          </div>
          <div className="hidden items-center gap-4 md:flex">
            <span className="caps text-paper/70">{t.online}</span>
            <span className="relative block h-12 w-px overflow-hidden bg-paper/20">
              <span className="scroll-dot absolute inset-x-0 top-0 h-1/2 bg-paper" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
