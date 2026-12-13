"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dict, Locale } from "@/i18n/dict";
import { actions, useStore } from "@/lib/store";

function LangSwitch({ lang, className = "" }: { lang: Locale; className?: string }) {
  const path = usePathname() || `/${lang}`;
  const to = (l: Locale) => path.replace(/^\/(ru|en)/, `/${l}`);
  return (
    <span className={`caps flex items-center gap-1.5 ${className}`}>
      {(["ru", "en"] as const).map((l, k) => (
        <span key={l} className="flex items-center gap-1.5">
          {k > 0 && <span className="opacity-40">/</span>}
          <Link href={to(l)} hrefLang={l} aria-current={l === lang} className={l === lang ? "" : "opacity-50 transition hover:opacity-100"}>
            {l.toUpperCase()}
          </Link>
        </span>
      ))}
    </span>
  );
}

export function Header({ t, lang }: { t: Dict; lang: Locale }) {
  const [solid, setSolid] = useState(false);
  const { cart } = useStore();
  useEffect(() => {
    const on = () => setSolid(scrollY > 60);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const links = [
    ["#sessions", t.nav.sessions],
    ["#program", t.nav.program],
    ["#shop", t.nav.shop],
    ["#about", t.nav.about],
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className={`overflow-hidden bg-wine-deep text-center text-[#E9DCC9] transition-[max-height] duration-500 ease-[var(--ease-lux)] ${solid ? "max-h-0" : "max-h-10"}`}
      >
        <button onClick={() => actions.book("intro")} className="caps w-full truncate px-4 py-3 text-[9.5px] tracking-[0.12em] md:text-[11px] md:tracking-[0.24em]">
          {t.announcement.text} <span className="mx-2 hidden text-gold sm:inline">—</span>
          <span className="hidden border-b border-current sm:inline">{t.announcement.cta}</span>
        </button>
      </div>
      <div
        className={`transition-colors duration-500 ${solid ? "border-b border-line bg-paper/90 text-ink backdrop-blur-md" : "border-b border-paper/15 bg-transparent text-paper"}`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center px-5 md:h-[76px] md:px-14">
          <nav className="hidden flex-1 gap-8 md:flex">
            {links.map(([href, label]) => (
              <a key={href} href={href} className="caps group relative py-2">
                {label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-current transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
          <LangSwitch lang={lang} className="flex-1 md:hidden" />
          <Link
            href={`/${lang}`}
            className="serif whitespace-nowrap text-[20px] font-medium uppercase tracking-[0.34em] md:text-[24px] md:tracking-[0.32em]"
          >
            <span className="md:hidden">Orlova</span>
            <span className="hidden md:inline">Alexandra Orlova</span>
          </Link>
          <div className="flex flex-1 items-center justify-end gap-7">
            <LangSwitch lang={lang} className="hidden md:flex" />
            <button onClick={actions.openCart} className="caps tnum flex items-center gap-2" aria-label={t.nav.cart}>
              <span className="hidden md:inline">{t.nav.cart}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="md:hidden">
                <path d="M5 8h14l-1.2 12H6.2z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <span>({cart.length})</span>
            </button>
            <button
              onClick={() => actions.book("intro")}
              className={`btn hidden px-6 py-3.5 lg:inline-flex ${solid ? "bg-ink text-paper" : "bg-paper text-ink [--hover-color:var(--color-paper)]"}`}
            >
              {t.nav.book}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

const icons = {
  home: <path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" />,
  sessions: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </>
  ),
  shop: (
    <>
      <path d="M5 8h14l-1.2 12H6.2z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  program: (
    <>
      <circle cx="8" cy="9" r="3" />
      <circle cx="16" cy="9" r="3" />
      <path d="M2 20c1-3 3.5-5 6-5s5 2 6 5M14 15.5c.6-.3 1.3-.5 2-.5 2.5 0 5 2 6 5" />
    </>
  ),
};

export function BottomBar({ t }: { t: Dict }) {
  const { cart } = useStore();
  const [active, setActive] = useState("top");
  useEffect(() => {
    const ids = ["sessions", "program", "shop"];
    const on = () => {
      let cur = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.5) cur = id;
      }
      setActive(cur);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  const items: [string, keyof typeof icons, string][] = [
    ["#top", "home", t.nav.home],
    ["#sessions", "sessions", t.nav.sessionsShort],
    ["#program", "program", t.nav.program],
    ["#shop", "shop", t.nav.shop],
  ];

  return (
    <nav className="pb-safe fixed inset-x-0 bottom-0 z-40 px-3 pb-3 md:hidden">
      <div className="flex items-center gap-1 rounded-full bg-ink/95 p-1.5 pl-3 text-paper/60 shadow-[0_18px_40px_-12px_rgba(14,12,12,0.55)] backdrop-blur-md">
        {items.map(([href, icon, label]) => {
          const on = active === href.slice(1);
          return (
            <a
              key={href}
              href={href}
              className={`relative flex min-w-0 flex-1 flex-col items-center gap-1 py-1.5 text-[9.5px] font-semibold transition-colors ${on ? "text-paper" : ""}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                {icons[icon]}
              </svg>
              <span className="w-full truncate text-center">{label}</span>
              {icon === "shop" && cart.length > 0 && (
                <span className="tnum absolute right-[18%] top-0 grid h-4 min-w-4 place-items-center rounded-full bg-blush px-1 text-[9px] text-ink">
                  {cart.length}
                </span>
              )}
              <span className={`absolute -bottom-0.5 h-1 w-1 rounded-full bg-blush transition-opacity ${on ? "opacity-100" : "opacity-0"}`} />
            </a>
          );
        })}
        <button onClick={() => actions.book("intro")} className="shrink-0 rounded-full bg-wine px-5 py-3.5 text-[13px] font-semibold text-paper active:scale-95">
          {t.nav.book}
        </button>
      </div>
    </nav>
  );
}

export function Toast() {
  const { toast } = useStore();
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed left-1/2 z-50 -translate-x-1/2 transition-all duration-500 ease-[var(--ease-lux)] bottom-[104px] md:bottom-10 ${toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
    >
      <div className="caps flex items-center gap-3 bg-ink px-6 py-4 text-paper shadow-xl">
        <span className="text-blush">✦</span>
        {toast}
      </div>
    </div>
  );
}
