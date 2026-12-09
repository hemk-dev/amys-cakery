"use client";

import { useSyncExternalStore } from "react";
import { products, type Product } from "@/content/site";

/** Demo cart: lives in localStorage only. Nothing is sent anywhere. */
export type CartLine = { key: string; productId: string; option?: string; qty: number };

const KEY = "amys-cakery-demo-cart";
const EMPTY: CartLine[] = [];
let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();
const openListeners = new Set<() => void>();
let open = false;
let lastAdded: { name: string; at: number } | null = null;

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as CartLine[]) : [];
    lines = Array.isArray(parsed)
      ? parsed.filter((l) => products.some((p) => p.id === l.productId) && l.qty > 0).slice(0, 50)
      : [];
  } catch {
    lines = [];
  }
}

function commit(next: CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode: keep in memory */
  }
  listeners.forEach((l) => l());
}

export const cart = {
  add(product: Product, option?: string, qty = 1) {
    load();
    const key = `${product.id}::${option ?? ""}`;
    const existing = lines.find((l) => l.key === key);
    commit(
      existing
        ? lines.map((l) => (l.key === key ? { ...l, qty: Math.min(l.qty + qty, 20) } : l))
        : [...lines, { key, productId: product.id, option, qty }],
    );
    lastAdded = { name: product.name, at: Date.now() };
  },
  setQty(key: string, qty: number) {
    load();
    commit(qty <= 0 ? lines.filter((l) => l.key !== key) : lines.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, 20) } : l)));
  },
  remove(key: string) {
    load();
    commit(lines.filter((l) => l.key !== key));
  },
  clear() {
    commit([]);
  },
  open() {
    open = true;
    openListeners.forEach((l) => l());
  },
  close() {
    open = false;
    openListeners.forEach((l) => l());
  },
  get lastAdded() {
    return lastAdded;
  },
};

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      load();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
};

const getSnapshot = () => {
  load();
  return lines;
};

export function useCart() {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

export function useCartOpen() {
  return useSyncExternalStore(
    (cb) => {
      openListeners.add(cb);
      return () => openListeners.delete(cb);
    },
    () => open,
    () => false,
  );
}

export function lineDetails(l: CartLine) {
  const product = products.find((p) => p.id === l.productId)!;
  return { ...l, product, total: product.price * l.qty };
}

export function useCartSummary() {
  const items = useCart().map(lineDetails);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((n, i) => n + i.total, 0);
  return { items, count, subtotal };
}
