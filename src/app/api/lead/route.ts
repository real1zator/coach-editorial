import { NextResponse } from "next/server";

type Lead = {
  lang?: string;
  format?: string;
  request?: string;
  date?: string;
  slot?: string;
  name?: string;
  phone?: string;
  messenger?: string;
  items?: string[];
};

const clip = (v: unknown, n = 500) => String(v ?? "").slice(0, n);

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Lead | null;
  if (!body || clip(body.name).trim().length < 2 || clip(body.phone).replace(/\D/g, "").length < 10) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const text = [
    "✦ Новая заявка с сайта",
    `Формат: ${clip(body.format, 40)}`,
    body.items?.length ? `Материалы: ${body.items.map((i) => clip(i, 80)).join(", ")}` : "",
    `Время: ${clip(body.date, 20)} ${clip(body.slot, 10)} (МСК)`,
    `Имя: ${clip(body.name, 80)}`,
    `Телефон: ${clip(body.phone, 30)}`,
    `Связь: ${clip(body.messenger, 20)}`,
    body.request ? `Запрос: ${clip(body.request)}` : "",
    `Язык: ${clip(body.lang, 4)}`,
  ]
    .filter(Boolean)
    .join("\n");

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return NextResponse.json({ ok: true, delivered: false });

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text }),
  });
  if (!res.ok) return NextResponse.json({ ok: false, error: "delivery" }, { status: 502 });
  return NextResponse.json({ ok: true, delivered: true });
}
