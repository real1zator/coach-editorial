"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Dict, Format, Locale } from "@/i18n/dict";
import { formatPrice } from "@/lib/format";
import { actions, useStore } from "@/lib/store";
import { Reveal } from "./motion";

export function BookButton({
  intent = "intro",
  className = "",
  children,
}: {
  intent?: Format["id"];
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button onClick={() => actions.book(intent)} className={className}>
      {children}
    </button>
  );
}

export function Shop({ t, lang }: { t: Dict["shop"]; lang: Locale }) {
  const [filter, setFilter] = useState(0);
  const { cart } = useStore();
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const list = filter === 0 ? t.products : t.products.filter((p) => p.kind === t.filters[filter]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const on = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    on();
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, [filter]);

  const scroll = (d: number) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <>
      <div className="mt-8 flex items-center justify-between gap-6">
        <div className="no-bar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:gap-7 md:px-0">
          {t.filters.map((f, k) => (
            <button
              key={f}
              onClick={() => setFilter(k)}
              className={`caps shrink-0 whitespace-nowrap rounded-full border px-4 py-2.5 transition md:rounded-none md:border-0 md:px-0 md:py-1 ${k === filter ? "border-ink bg-ink text-paper md:bg-transparent md:text-ink md:shadow-[inset_0_-1px_0_currentColor]" : "border-line text-taupe hover:text-ink"}`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="hidden gap-2 md:flex">
          <button aria-label="prev" disabled={edge.start} onClick={() => scroll(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-paper disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink">←</button>
          <button aria-label="next" disabled={edge.end} onClick={() => scroll(1)} className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-paper disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink">→</button>
        </div>
      </div>

      <div ref={track} className="no-bar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 md:-mx-14 md:gap-5 md:px-14">
        {list.map((p, k) => {
          const inCart = cart.includes(p.id);
          return (
            <Reveal key={p.id} delay={k * 110} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-60px)/4)]">
              <article className="group">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#E7DED1]">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 80vw, 25vw"
                    className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-lux)] group-hover:scale-[1.06]"
                  />
                  {p.badge && <span className="caps absolute left-3 top-3 bg-paper px-2.5 py-1.5 text-[10px]">{p.badge}</span>}
                  <button
                    onClick={() => actions.add(p.id, `${p.title} · ${t.added.toLowerCase()}`)}
                    className={`caps absolute inset-x-3 bottom-3 py-4 text-center backdrop-blur transition-all duration-500 ease-[var(--ease-lux)] md:translate-y-[calc(100%+12px)] md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 ${inCart ? "bg-wine text-paper" : "bg-paper/90 text-ink hover:bg-ink hover:text-paper"}`}
                  >
                    {inCart ? `✓ ${t.added}` : `+ ${t.add}`}
                  </button>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="caps text-[12px] tracking-[0.14em]">{p.title}</h3>
                  <span className="caps tnum shrink-0 text-[12px] tracking-[0.1em]">{formatPrice(p.price, lang)}</span>
                </div>
                <p className="mt-1.5 text-[13px] text-taupe">{p.meta}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
      <p className="caps mt-8 flex items-center gap-3 text-taupe">
        <span className="text-wine">✦</span>
        {t.instant}
      </p>
    </>
  );
}

export function Reviews({ items }: { items: Dict["reviews"] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setI((v) => (v + 1) % items.length), 6500);
    return () => clearTimeout(id);
  }, [i, items.length]);
  return (
    <div className="mx-auto flex max-w-[960px] flex-col items-center text-center">
      <span className="serif text-[96px] leading-[0.6] text-wine">“</span>
      <div className="relative mt-6 grid w-full">
        {items.map((r, k) => (
          <figure
            key={k}
            aria-hidden={k !== i}
            className="col-start-1 row-start-1 transition-all duration-1000 ease-[var(--ease-lux)]"
            style={{ opacity: k === i ? 1 : 0, transform: `translateY(${k === i ? 0 : 16}px)`, filter: k === i ? "none" : "blur(6px)" }}
          >
            <blockquote className="serif text-[30px] font-light italic leading-[1.25] md:text-[44px]">{r.text}</blockquote>
            <figcaption className="caps mt-8 text-taupe">{r.who}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-10 flex gap-2.5">
        {items.map((_, k) => (
          <button key={k} aria-label={`${k + 1}`} onClick={() => setI(k)} className="py-3">
            <span className={`block h-0.5 transition-all duration-500 ${k === i ? "w-10 bg-ink" : "w-5 bg-line"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProgramWeeks({ weeks }: { weeks: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % weeks.length), 1800);
    return () => clearInterval(id);
  }, [weeks.length]);
  return (
    <div className="grid grid-cols-3 gap-x-1.5 gap-y-4 md:grid-cols-6">
      {weeks.map((w, k) => (
        <div key={w} className="flex flex-col gap-2">
          <span className={`h-[3px] rounded-full transition-colors duration-700 ${k <= i ? "bg-blush" : "bg-paper/15"}`} />
          <span className={`text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors duration-700 md:text-[11px] ${k === i ? "text-paper" : "text-paper/45"}`}>
            <span className="tnum block text-paper/40">{String(k + 1).padStart(2, "0")}</span>
            <span className="block truncate">{w}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
