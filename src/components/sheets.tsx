"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { contacts, type Dict, type Format, type Locale } from "@/i18n/dict";
import { formatPrice } from "@/lib/format";
import { actions, useStore } from "@/lib/store";

function Sheet({
  open,
  side = false,
  label,
  closeLabel,
  children,
}: {
  open: boolean;
  side?: boolean;
  label: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; dy: number } | null>(null);
  const openRef = useRef(open);

  useEffect(() => {
    openRef.current = open;
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const start = (e: React.PointerEvent) => {
    if (innerWidth >= 768) return;
    drag.current = { y: e.clientY, dy: 0 };
    (e.target as Element).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    if (!drag.current || !panel.current) return;
    drag.current.dy = Math.max(0, e.clientY - drag.current.y);
    panel.current.style.transition = "none";
    panel.current.style.transform = `translateY(${drag.current.dy}px)`;
  };
  const end = () => {
    if (!drag.current || !panel.current) return;
    const { dy } = drag.current;
    drag.current = null;
    panel.current.style.transition = "transform 0.4s var(--ease-lux)";
    panel.current.style.transform = "";
    if (dy > 110) actions.close();
  };

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`sheet ${side ? "side" : ""}`}
      onClose={() => openRef.current && actions.close()}
      onClick={(e) => e.target === ref.current && actions.close()}
    >
      <div
        ref={panel}
        className={`sheet-panel relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[26px] bg-paper text-ink md:max-h-[88dvh] md:rounded-none ${side ? "md:h-dvh md:max-h-none md:w-[460px]" : "md:w-[620px]"}`}
      >
        <div className="flex touch-none justify-center pb-3 pt-3 md:hidden" onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end}>
          <span className="h-1 w-10 rounded-full bg-line" />
        </div>
        <button
          onClick={actions.close}
          aria-label={closeLabel}
          className="absolute right-4 top-5 z-10 grid h-10 w-10 place-items-center rounded-full border border-line transition hover:rotate-90 hover:border-ink md:right-6 md:top-6"
        >
          ✕
        </button>
        <div className="pb-safe flex min-h-0 flex-1 flex-col">
          {children}
        </div>
      </div>
    </dialog>
  );
}

function maskPhone(v: string) {
  const d = v.replace(/\D/g, "").replace(/^8/, "7").slice(0, 11);
  if (!d) return "";
  const n = d.startsWith("7") ? d : `7${d}`.slice(0, 11);
  const p = [n.slice(1, 4), n.slice(4, 7), n.slice(7, 9), n.slice(9, 11)];
  let out = "+7";
  if (p[0]) out += ` (${p[0]}`;
  if (p[0].length === 3) out += ")";
  if (p[1]) out += ` ${p[1]}`;
  if (p[2]) out += `-${p[2]}`;
  if (p[3]) out += `-${p[3]}`;
  return out;
}

function Chip({ on, onClick, children, disabled }: { on: boolean; onClick: () => void; children: ReactNode; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={on}
      className={`tnum rounded-xl border px-3 py-3 text-[14px] font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-35 disabled:line-through ${on ? "scale-[1.02] border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}
    >
      {children}
    </button>
  );
}

const SLOTS = { day: ["11:00", "12:30", "14:00", "15:30"], evening: ["18:00", "19:30", "21:00"] };

type FormProps = { t: Dict["sheet"]; shop: Dict["shop"]; lang: Locale };

function BookForm({ t, shop, lang, intent }: FormProps & { intent: Format["id"] }) {
  const { cart } = useStore();
  const [step, setStep] = useState(0);
  const [format, setFormat] = useState<Format["id"]>(intent);
  const [request, setRequest] = useState("");
  const [day, setDay] = useState(1);
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [messenger, setMessenger] = useState("Telegram");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "demo" | "error">("idle");

  const days = useMemo(() => {
    const out: Date[] = [];
    const d = new Date();
    while (out.length < 6) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0) out.push(new Date(d));
    }
    return out;
  }, []);

  const items = shop.products.filter((p) => cart.includes(p.id));
  const total = items.reduce((s, p) => s + p.price, 0);
  const formats = t.formats.filter((f) => f.id !== "purchase" || items.length > 0);
  const busy = (k: number, s: string) => (k * 7 + s.length + Number(s.slice(0, 2))) % 5 === 0;
  const canNext = step === 0 || (step === 1 && slot) || (step === 2 && name.trim().length > 1 && phone.replace(/\D/g, "").length >= 10 && consent);

  const submit = async () => {
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          format,
          request,
          date: days[day].toISOString().slice(0, 10),
          slot,
          name,
          phone,
          messenger,
          items: format === "purchase" ? items.map((p) => p.title) : [],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error();
      setStatus(data.delivered ? "done" : "demo");
      if (format === "purchase") actions.clearCart();
    } catch {
      setStatus("error");
    }
  };

  const done = status === "done" || status === "demo";

  return done ? (
          <div className="flex flex-col items-start gap-6 overflow-y-auto px-6 pb-8 pt-6 md:px-12 md:pb-12 md:pt-14">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-wine text-2xl text-paper fade-up">✦</span>
            <h2 className="display text-[52px] leading-[0.95] md:text-[64px]">
              {t.doneTitle[0]} <em className="text-wine">{t.doneTitle[1]}</em>
            </h2>
            <p className="max-w-[420px] text-[15px] leading-7 text-taupe">{t.doneText}</p>
            {status === "demo" && <p className="border-l-2 border-gold pl-4 text-[13px] text-taupe">{t.demo}</p>}
            <a href={contacts.telegram} target="_blank" rel="noreferrer" className="btn mt-2 w-full bg-ink text-paper md:w-auto">
              {t.write} →
            </a>
          </div>
        ) : (
          <>
            <div className="px-6 pt-4 md:px-12 md:pt-12">
              <p className="caps tnum text-wine">
                {t.step} {step + 1} {t.of} 3 · {t.labels[step]}
              </p>
              <h2 key={step} className="display fade-up mt-3 pr-12 text-[40px] leading-none md:text-[52px]">
                {t.titles[step]}
              </h2>
              <div className="mt-5 grid grid-cols-3 gap-1.5">
                {[0, 1, 2].map((k) => (
                  <span key={k} className="h-[3px] overflow-hidden rounded-full bg-line">
                    <span className="block h-full bg-wine transition-transform duration-700 ease-[var(--ease-lux)]" style={{ transform: `scaleX(${k <= step ? 1 : 0})`, transformOrigin: "left" }} />
                  </span>
                ))}
              </div>
            </div>

            <div key={step} className="fade-up min-h-0 flex-1 overflow-y-auto px-6 py-6 md:px-12">
              {step === 0 && (
                <div className="flex flex-col gap-3">
                  {formats.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFormat(f.id)}
                      className={`flex items-center justify-between border px-5 py-4 text-left transition-all duration-300 ${format === f.id ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}
                    >
                      <span className="serif text-[24px] leading-tight">{f.label}</span>
                      <span className={`caps tnum ${format === f.id ? "text-blush" : "text-taupe"}`}>
                        {f.id === "purchase" ? formatPrice(total, lang) : f.note}
                      </span>
                    </button>
                  ))}
                  <label className="mt-3 flex flex-col gap-2">
                    <span className="text-[13px] font-semibold text-taupe">{t.request}</span>
                    <textarea
                      value={request}
                      onChange={(e) => setRequest(e.target.value)}
                      rows={3}
                      placeholder={t.requestPh}
                      className="resize-none border border-line bg-transparent px-4 py-3 text-[15px] outline-none transition placeholder:text-taupe/60 focus:border-ink"
                    />
                  </label>
                </div>
              )}

              {step === 1 && (
                <div className="flex flex-col gap-5">
                  <div className="no-bar -mx-6 flex gap-2 overflow-x-auto px-6 md:mx-0 md:grid md:grid-cols-6 md:px-0">
                    {days.map((d, k) => (
                      <button
                        key={k}
                        onClick={() => {
                          setDay(k);
                          setSlot("");
                        }}
                        className={`tnum flex min-w-[62px] flex-col items-center gap-0.5 rounded-2xl border py-3 transition-all duration-300 ${day === k ? "border-wine bg-wine text-paper" : "border-line hover:border-ink"}`}
                      >
                        <span className={`text-[11px] ${day === k ? "text-paper/70" : "text-taupe"}`}>{t.days[d.getDay()]}</span>
                        <span className="text-[18px] font-semibold">{d.getDate()}</span>
                      </button>
                    ))}
                  </div>
                  {(["day", "evening"] as const).map((g) => (
                    <div key={g} className="flex flex-col gap-2.5">
                      <span className="text-[12px] font-semibold text-taupe">{g === "day" ? t.day : t.evening}</span>
                      <div className="grid grid-cols-3 gap-2 md:grid-cols-4">
                        {SLOTS[g].map((s) => (
                          <Chip key={s} on={slot === s} disabled={busy(day, s)} onClick={() => setSlot(s)}>
                            {s}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  ))}
                  <p className="text-[12px] text-taupe">{t.tz}</p>
                </div>
              )}

              {step === 2 && (
                <div className="flex flex-col gap-4">
                  <label className="flex flex-col gap-2">
                    <span className="text-[13px] font-semibold text-taupe">{t.name}</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="border-b border-line bg-transparent py-3 text-[17px] outline-none transition focus:border-ink" />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-[13px] font-semibold text-taupe">{t.phone}</span>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(lang === "ru" ? maskPhone(e.target.value) : e.target.value.replace(/[^\d+()\s-]/g, ""))}
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder={lang === "ru" ? "+7 (___) ___-__-__" : "+44 …"}
                      className="tnum border-b border-line bg-transparent py-3 text-[17px] outline-none transition placeholder:text-taupe/50 focus:border-ink"
                    />
                  </label>
                  <div className="flex flex-col gap-2.5">
                    <span className="text-[13px] font-semibold text-taupe">{t.messenger}</span>
                    <div className="grid grid-cols-3 gap-2">
                      {["Telegram", "WhatsApp", lang === "ru" ? "Звонок" : "Call"].map((m) => (
                        <Chip key={m} on={messenger === m} onClick={() => setMessenger(m)}>
                          {m}
                        </Chip>
                      ))}
                    </div>
                  </div>
                  <label className="mt-2 flex cursor-pointer items-start gap-3 text-[13px] text-taupe">
                    <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[var(--color-wine)]" />
                    {t.consent}
                  </label>
                  {status === "error" && <p className="text-[13px] text-wine">{t.error}</p>}
                </div>
              )}
            </div>

            <div className="border-t border-line px-6 pb-5 pt-4 md:px-12 md:pb-10">
              <div className="flex gap-2">
                {step > 0 && (
                  <button onClick={() => setStep(step - 1)} className="btn border border-line px-5 text-ink [--fill:var(--color-ivory)] [--hover-color:var(--color-ink)]">
                    ←<span className="sr-only">{t.back}</span>
                  </button>
                )}
                <button
                  disabled={!canNext || status === "sending"}
                  onClick={() => (step < 2 ? setStep(step + 1) : submit())}
                  className="btn flex-1 justify-between bg-wine text-paper [--fill:var(--color-ink)] disabled:opacity-40"
                >
                  <span>{step < 2 ? t.next : status === "sending" ? t.sending : t.submit}</span>
                  <span className="tnum font-normal normal-case tracking-normal opacity-75">
                    {step >= 1 && slot ? `${t.days[days[day].getDay()]}, ${days[day].getDate()} · ${slot}` : "→"}
                  </span>
                </button>
              </div>
              <p className="mt-3 flex justify-center gap-2 text-[13px] text-taupe">
                {t.quick}
                <a href={contacts.telegram} target="_blank" rel="noreferrer" className="link-line font-semibold text-ink">Telegram</a>·
                <a href={contacts.whatsapp} target="_blank" rel="noreferrer" className="link-line font-semibold text-ink">WhatsApp</a>
              </p>
            </div>
          </>
        );
}

export function Sheets({ t, shop, lang }: FormProps) {
  const { sheet, cart } = useStore();
  const items = shop.products.filter((p) => cart.includes(p.id));
  const total = items.reduce((s, p) => s + p.price, 0);
  return (
    <>
      <Sheet open={sheet?.kind === "book"} label={t.titles[0]} closeLabel={t.close}>
        {sheet?.kind === "book" && <BookForm key={sheet.n} intent={sheet.intent} t={t} shop={shop} lang={lang} />}
      </Sheet>

      <Sheet open={sheet?.kind === "cart"} side label={t.cartTitle} closeLabel={t.close}>
        <div className="px-6 pt-4 md:px-10 md:pt-10">
          <h2 className="display text-[44px] leading-none">
            {t.cartTitle} <span className="tnum text-taupe">({items.length})</span>
          </h2>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6 md:px-10">
          {items.length === 0 ? (
            <p className="text-taupe">{t.cartEmpty}</p>
          ) : (
            <ul className="flex flex-col divide-y divide-line border-y border-line">
              {items.map((p) => (
                <li key={p.id} className="flex gap-4 py-4">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-[#E7DED1]">
                    <Image src={p.image} alt="" fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <span className="caps text-[12px] tracking-[0.14em]">{p.title}</span>
                    <span className="mt-1 text-[13px] text-taupe">{p.meta}</span>
                    <div className="mt-auto flex items-center justify-between">
                      <span className="tnum text-[14px] font-semibold">{formatPrice(p.price, lang)}</span>
                      <button onClick={() => actions.remove(p.id)} className="link-line text-[12px] text-taupe">{t.remove}</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {items.length > 0 && (
          <div className="border-t border-line px-6 pb-5 pt-5 md:px-10 md:pb-10">
            <div className="flex items-baseline justify-between">
              <span className="caps">{t.total}</span>
              <span className="serif text-[34px]">{formatPrice(total, lang)}</span>
            </div>
            <button onClick={() => actions.book("purchase")} className="btn mt-4 w-full bg-ink text-paper">
              {t.checkout} →
            </button>
            <p className="mt-3 text-center text-[12px] text-taupe">{t.checkoutNote}</p>
          </div>
        )}
      </Sheet>
    </>
  );
}
