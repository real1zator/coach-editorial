import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { dictionaries, hasLocale, locales } from "@/i18n/dict";
import { BottomBar, Header, Toast } from "@/components/chrome";
import { Sheets } from "@/components/sheets";
import { PwaRegister } from "@/components/pwa-register";
import "../globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = dictionaries[lang];
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3200"),
    title: t.meta.title,
    description: t.meta.description,
    applicationName: "A. Orlova",
    appleWebApp: { capable: true, title: "A. Orlova", statusBarStyle: "black-translucent" },
    icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-touch-icon.png" },
    alternates: { languages: { ru: "/ru", en: "/en" } },
    openGraph: { title: t.meta.title, description: t.meta.description, images: ["/images/hero-1.webp"], locale: lang },
  };
}

export const viewport: Viewport = {
  themeColor: "#2b0a10",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dictionaries[lang];
  return (
    <html lang={lang} className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <Header t={t} lang={lang} />
        {children}
        <BottomBar t={t} />
        <Sheets t={t.sheet} shop={t.shop} lang={lang} />
        <Toast />
        <PwaRegister />
      </body>
    </html>
  );
}
