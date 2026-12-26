"use client";

import { useSyncExternalStore } from "react";

type Listener = () => void;

type TokenStore = {
  subscribe: (listener: Listener) => () => void;
  getSnapshot: () => string | null | undefined;
  getServerSnapshot: () => undefined;
  clear: () => void;
};

const stores = new Map<string, TokenStore>();

function createTokenStore(storageKey: string): TokenStore {
  let snapshot: string | null | undefined = undefined;
  const listeners = new Set<Listener>();

  const read = (): string | null => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");

    if (urlToken) {
      sessionStorage.setItem(storageKey, urlToken);

      // Hapus token dari URL setelah dibaca.
      window.history.replaceState({}, document.title, window.location.pathname);

      return urlToken;
    }

    return sessionStorage.getItem(storageKey);
  };

  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot() {
      if (snapshot === undefined) snapshot = read();
      return snapshot;
    },
    getServerSnapshot() {
      return undefined;
    },
    clear() {
      sessionStorage.removeItem(storageKey);
      snapshot = null;
      listeners.forEach((listener) => listener());
    },
  };
}

function getTokenStore(storageKey: string) {
  let store = stores.get(storageKey);

  if (!store) {
    store = createTokenStore(storageKey);
    stores.set(storageKey, store);
  }

  return store;
}

/**
 * Membaca token dari query string (`?token=`) sekali saja, menyimpannya ke
 * sessionStorage, lalu membersihkan URL. Mengembalikan `undefined` selama
 * render di server / sebelum hidrasi selesai.
 */
export function useUrlToken(storageKey: string) {
  const store = getTokenStore(storageKey);

  const token = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );

  return { token, clearToken: store.clear };
}
