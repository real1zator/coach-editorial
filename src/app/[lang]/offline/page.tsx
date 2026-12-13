import { dictionaries, hasLocale } from "@/i18n/dict";
import { notFound } from "next/navigation";

export default async function Offline({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dictionaries[lang].offline;
  return (
    <main className="grid min-h-[100svh] place-items-center bg-wine-deep px-6 text-center text-paper">
      <div className="flex max-w-md flex-col items-center gap-6">
        <span className="serif text-[22px] uppercase tracking-[0.32em]">Alexandra Orlova</span>
        <h1 className="display text-[56px] italic leading-none">{t.title}</h1>
        <p className="text-paper/70">{t.text}</p>
        <a href={`/${lang}`} className="btn bg-paper text-ink">
          {t.retry}
        </a>
      </div>
    </main>
  );
}
