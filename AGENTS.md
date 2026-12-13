<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Проект «Alexandra Orlova» (сайт коуча, RU/EN)

- Dev: `npm run dev` (порт 3200). Prod: `npm run build` (= `next build --webpack`, нужен для `public/sw.js` через Serwist), `npx next start -p 3201`.
- Проверка: `npx tsc --noEmit`, `npx eslint src`. QA-скрипты Playwright лежат вне репо: `../coach-research/qa.py`, `../coach-research/flow.py` (запускать с `PYTHONIOENCODING=utf-8` из `D:\PROJCT\сайты`).
- Локали: `src/app/[lang]` (ru, en), редирект с `/` — `src/proxy.ts`. Все тексты в `src/i18n/dict.ts` (тип `Dict` выводится из ru — en обязан совпадать по структуре).
- Состояние (шторка записи, корзина, тост) — `src/lib/store.ts` (useSyncExternalStore + localStorage). `actions.book(intent)` открывает форму записи; `formatPrice` — в `src/lib/format.ts` (не в client-модуле, т.к. используется в server-компонентах).
- Анимации: `src/components/motion.tsx` (Reveal, Split, Counter, Parallax, Magnetic, ScrollWords), золотая пыль — `gold-dust.tsx` (canvas), слайдер — `hero-slider.tsx`. Всё уважает `prefers-reduced-motion`.
- Кастомные классы `.btn`, `.caps`, `.display` и т.п. обязаны быть в `@layer components` в globals.css — иначе перебивают Tailwind-утилиты (`hidden`, `w-full`).
- Заявки: `POST /api/lead` → Telegram, если заданы `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID`; иначе отвечает `delivered:false`, и форма честно показывает демо-режим.
- Дизайн: Paper-файл «Coach Editorial — сайт коуча (RU/EN)», страница «V2 · Maison». Палитра: ivory #F4EFE7, paper #FBF9F5, wine #5B1420, wine-deep #2B0A10, ink #0E0C0C. Шрифты Cormorant Garamond + Manrope.
- Фото в `public/images` — временные стоковые (Pexels, бесплатная лицензия), заменить на фото клиентки. Имя, регалии, цены и отзывы — заглушки.
