"use client";

import { useSyncExternalStore } from "react";
import type { Format } from "@/i18n/dict";

export type Sheet = null | { kind: "book"; intent: Format["id"]; n: number } | { kind: "cart" };
type State = { sheet: Sheet; cart: string[]; toast: string | null };

const KEY = "orlova-cart";
let state: State = { sheet: null, cart: [], toast: null };
let loaded = false;
const listeners = new Set<() => void>();
const serverState: State = { sheet: null, cart: [], toast: null };

function emit(next: Partial<State>) {
  state = { ...state, ...next };
  if (next.cart) localStorage.setItem(KEY, JSON.stringify(state.cart));
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  if (!loaded) {
    loaded = true;
    try {
      state = { ...state, cart: JSON.parse(localStorage.getItem(KEY) || "[]") };
    } catch {}
    queueMicrotask(() => listeners.forEach((fn) => fn()));
  }
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useStore() {
  return useSyncExternalStore(subscribe, () => state, () => serverState);
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export const actions = {
  book: (intent: Format["id"] = "intro") => emit({ sheet: { kind: "book", intent, n: Date.now() } }),
  openCart: () => emit({ sheet: { kind: "cart" } }),
  close: () => emit({ sheet: null }),
  add: (id: string, message: string) => {
    if (!state.cart.includes(id)) emit({ cart: [...state.cart, id] });
    emit({ toast: message });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => emit({ toast: null }), 2600);
  },
  remove: (id: string) => emit({ cart: state.cart.filter((c) => c !== id) }),
  clearCart: () => emit({ cart: [] }),
};
