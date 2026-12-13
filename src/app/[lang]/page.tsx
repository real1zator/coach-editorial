import Image from "next/image";
import { notFound } from "next/navigation";
import { contacts, dictionaries, hasLocale, type Format } from "@/i18n/dict";
import { formatPrice } from "@/lib/format";
import { HeroSlider } from "@/components/hero-slider";
import { Counter, Magnetic, Parallax, Reveal, ScrollWords, Split } from "@/components/motion";
import { BookButton, ProgramWeeks, Reviews, Shop } from "@/components/shop";
import { GoldDust } from "@/components/gold-dust";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dictionaries[lang];

  return (
    <main id="top">
      <HeroSlider t={t.hero} />

      {/* Marquee */}
      <div className="overflow-hidden border-b border-line bg-paper py-5 md:py-7" aria-hidden>
        <div className="marquee flex w-max gap-10 whitespace-nowrap md:gap-14">
          {[...t.marquee, ...t.marquee].map((w, k) => (
            <span key={k} className="flex items-center gap-10 md:gap-14">
              <span className="serif text-[26px] italic text-ink md:text-[38px]">{w}</span>
              <span className="text-[12px] text-gold">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Statement */}
      <section className="mx-auto flex max-w-[1180px] flex-col items-center px-5 py-24 text-center md:py-40">
        <Reveal as="p" className="caps text-wine">
          {t.statement.eyebrow}
        </Reveal>
        <ScrollWords
          text={t.statement.text}
          className="serif mt-8 text-[32px] font-light leading-[1.18] tracking-[-0.01em] md:text-[56px]"
        />
        <Reveal as="span" delay={200} className="serif mt-8 text-[26px] italic text-taupe md:text-[30px]">
          {t.statement.sign}
        </Reveal>
      </section>

      {/* Shop */}
      <section id="shop" className="mx-auto max-w-[1440px] px-5 pb-24 md:px-14 md:pb-36">
        <div className="flex flex-col gap-3 border-t border-line pt-7">
          <Reveal as="p" className="caps text-taupe">
            {t.shop.eyebrow}
          </Reveal>
          <h2 className="display text-[48px] leading-none md:text-[72px]">
            <Split text={t.shop.title[0]} /> <Split text={t.shop.title[1]} className="italic text-wine" delay={120} />
          </h2>
        </div>
        <Shop t={t.shop} lang={lang} />
      </section>

      {/* Program */}
      <section id="program" className="relative overflow-hidden bg-wine-deep text-ivory md:flex">
        <div className="relative h-[62vh] min-h-[420px] overflow-hidden md:h-auto md:min-h-[860px] md:w-1/2">
          <Parallax speed={0.1}>
            <Image src="/images/program.webp" alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-[22%_50%] md:object-center" />
          </Parallax>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(43,10,16,0)_40%,rgba(43,10,16,0.9)_100%)] md:bg-[linear-gradient(90deg,rgba(43,10,16,0)_60%,rgba(43,10,16,0.6)_100%)]" />
          <span className="caps tnum absolute left-5 top-6 border border-paper/30 bg-wine-deep/40 px-3 py-2 text-paper backdrop-blur md:left-10 md:top-10">
            {t.program.stream}
          </span>
        </div>
        <div className="relative flex flex-col gap-10 px-5 py-14 md:w-1/2 md:justify-between md:px-16 md:py-20">
          <GoldDust density={0.00002} />
          <Reveal as="p" className="caps relative text-gold">
            {t.program.eyebrow}
          </Reveal>
          <div className="relative flex flex-col gap-7">
            <h2 className="display text-[64px] leading-[0.92] text-paper md:text-[104px]">
              <Split text={t.program.title[0]} />
              <br />
              <Split text={t.program.title[1]} className="shimmer italic" delay={150} />
            </h2>
            <Reveal as="p" delay={200} className="max-w-[460px] text-[15px] leading-7 text-ivory/75 md:text-[16px]">
              {t.program.text}
            </Reveal>
            <Reveal delay={300}>
              <ProgramWeeks weeks={t.program.weeks} />
            </Reveal>
          </div>
          <div className="relative">
            {t.program.rows.map(([k, v], i) => (
              <Reveal key={k} delay={i * 90} className="flex justify-between border-t border-ivory/15 py-4 text-[14px] last:border-b">
                <span className="text-ivory/55">{k}</span>
                <span className="tnum">{v}</span>
              </Reveal>
            ))}
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="serif text-[44px] text-paper">{formatPrice(t.program.price, lang)}</span>
              <Magnetic>
                <BookButton intent="program" className="btn w-full bg-paper text-wine-deep [--fill:var(--color-blush)] [--hover-color:var(--color-wine-deep)] sm:w-auto">
                  {t.program.cta} →
                </BookButton>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>

      {/* Sessions */}
      <section id="sessions" className="bg-paper">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-14 px-5 py-24 md:flex-row md:gap-24 md:px-14 md:py-36">
          <div className="flex flex-1 flex-col gap-10">
            <div className="flex flex-col gap-3">
              <Reveal as="p" className="caps text-wine">
                {t.sessions.eyebrow}
              </Reveal>
              <h2 className="display text-[48px] leading-none md:text-[72px]">
                <Split text={t.sessions.title[0]} /> <Split text={t.sessions.title[1]} className="italic" delay={140} />
              </h2>
            </div>
            <div className="border-t border-ink">
              {t.sessions.items.map((s, i) => (
                <Reveal key={s.n} delay={i * 120}>
                  <BookButton
                    intent={s.intent as Format["id"]}
                    className="group flex w-full items-baseline gap-4 border-b border-line py-6 text-left transition-colors hover:bg-ivory/60 md:gap-6 md:py-7"
                  >
                    <span className="serif w-8 shrink-0 text-[15px] italic text-taupe md:w-12">{s.n}</span>
                    <span className="flex flex-1 flex-col gap-1.5">
                      <span className="serif text-[28px] leading-tight transition-transform duration-500 group-hover:translate-x-2 md:text-[36px]">{s.title}</span>
                      <span className="text-[13px] text-taupe md:text-[14px]">{s.note}</span>
                    </span>
                    <span className="flex shrink-0 flex-col items-end gap-2">
                      {s.price === 0 ? (
                        <span className="caps text-wine">{t.sessions.free}</span>
                      ) : (
                        <span className="serif text-[24px] md:text-[30px]">{formatPrice(s.price, lang)}</span>
                      )}
                      <span className="caps text-[10px] text-taupe opacity-0 transition-opacity duration-500 group-hover:opacity-100">→</span>
                    </span>
                  </BookButton>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <Magnetic>
                <BookButton intent="session" className="btn bg-ink text-paper">
                  {t.sessions.cta} →
                </BookButton>
              </Magnetic>
            </Reveal>
          </div>
          <Reveal variant="img" className="relative aspect-[3/4] overflow-hidden md:w-[520px] md:shrink-0">
            <Image src="/images/consult.webp" alt="" fill sizes="(max-width: 768px) 100vw, 520px" className="object-cover" />
          </Reveal>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-14 md:py-32">
        <Reveal as="p" className="caps text-taupe">
          {t.steps.eyebrow}
        </Reveal>
        <ol className="relative mt-10 grid gap-10 md:mt-14 md:grid-cols-4 md:gap-8">
          <span className="absolute left-[7px] top-2 h-[calc(100%-16px)] w-px bg-line md:left-0 md:top-[7px] md:h-px md:w-full" />
          {t.steps.items.map((s, i) => (
            <Reveal as="li" key={s.day} delay={i * 160} className="relative pl-9 md:pl-0 md:pt-10">
              <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border border-wine bg-ivory md:top-0">
                <span className="absolute inset-[3px] rounded-full bg-wine" />
              </span>
              <span className="caps tnum text-wine">{s.day}</span>
              <h3 className="serif mt-3 text-[32px] leading-none md:text-[40px]">{s.title}</h3>
              <p className="mt-3 max-w-[280px] text-[14px] leading-6 text-taupe">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* About */}
      <section id="about" className="relative flex min-h-[760px] items-end overflow-hidden bg-ink text-ivory md:items-center">
        <div className="absolute inset-0">
          <Parallax speed={0.08}>
            <Image src="/images/about.webp" alt="" fill sizes="100vw" className="object-cover object-[70%_20%] md:object-[50%_25%]" />
          </Parallax>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,12,12,0.1)_20%,rgba(14,12,12,0.95)_75%)] md:bg-[linear-gradient(90deg,rgba(14,12,12,0.94)_0%,rgba(14,12,12,0.6)_45%,rgba(14,12,12,0)_75%)]" />
        <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-14 pt-64 md:px-14 md:py-24">
          <div className="flex max-w-[560px] flex-col gap-7">
            <Reveal as="p" className="caps text-gold">
              {t.about.eyebrow}
            </Reveal>
            <h2 className="display text-[56px] leading-[0.95] text-paper md:text-[84px]">
              <Split text={t.about.name[0]} /> <Split text={t.about.name[1]} className="italic text-blush" delay={140} />
            </h2>
            <Reveal as="p" delay={150} className="text-[15px] leading-7 text-ivory/75 md:text-[16px]">
              {t.about.text}
            </Reveal>
            <Reveal delay={250} className="flex gap-8 border-t border-ivory/20 pt-6 md:gap-12">
              {t.about.stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="serif text-[40px] leading-none text-paper md:text-[52px]">
                    {"text" in s && s.text ? s.text : <Counter value={s.value} suffix={s.suffix} />}
                  </span>
                  <span className="text-[13px] text-ivory/60">{s.label}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="px-5 py-24 md:py-36">
        <Reveal>
          <Reviews items={t.reviews} />
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-ink text-ivory/60">
        <GoldDust density={0.000015} />
        <div className="relative mx-auto flex max-w-[1440px] flex-col gap-14 px-5 pb-10 pt-20 md:gap-20 md:px-14 md:pt-28">
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div className="flex max-w-[520px] flex-col gap-5">
              <Reveal as="p" className="caps text-gold">
                {t.footer.eyebrow}
              </Reveal>
              <h2 className="serif text-[36px] font-light leading-[1.1] text-paper md:text-[46px]">
                {t.footer.title[0]} <em>{t.footer.title[1]}</em>
              </h2>
            </div>
            <a href={contacts.telegram} target="_blank" rel="noreferrer" className="flex w-full items-center justify-between gap-4 border-b border-ivory/40 pb-3 text-[15px] transition hover:border-paper md:w-[460px]">
              <span>Telegram</span>
              <span className="caps shrink-0 text-paper">{t.footer.subscribe} →</span>
            </a>
          </div>
          <Reveal className="serif select-none text-center text-[23vw] font-normal uppercase leading-[0.8] tracking-[0.04em] text-ivory md:text-[14vw]">
            Orlova
          </Reveal>
          <div className="flex flex-col gap-5 border-t border-ivory/15 pt-6 text-[11px] uppercase tracking-[0.14em] md:flex-row md:justify-between">
            <span>© 2026 Alexandra Orlova</span>
            <div className="flex flex-wrap gap-x-7 gap-y-3">
              {t.footer.links.map((l) => (
                <a key={l} href="#" className="transition hover:text-paper">
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
