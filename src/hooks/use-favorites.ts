import { useSyncExternalStore } from "react";
import { FAVORITES_KEY, parseFavorites, toggleFavorite } from "@/data/favorites";

const EMPTY: string[] = [];
let cache: string[] | null = null;
const listeners = new Set<() => void>();

function snapshot(): string[] {
  if (cache === null) {
    try {
      cache = parseFavorites(window.localStorage.getItem(FAVORITES_KEY));
    } catch {
      cache = EMPTY;
    }
  }
  return cache;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keeps other open tabs in step.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== FAVORITES_KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function write(next: string[]) {
  cache = next;
  try {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
  } catch {
    // Private mode or full storage: the choice still holds for this visit.
  }
  listeners.forEach((listener) => listener());
}

/** The server and the first client render see no favorites, so markup always matches. */
export function useFavorites() {
  const slugs = useSyncExternalStore(subscribe, snapshot, () => EMPTY);
  return {
    slugs,
    has: (slug: string) => slugs.includes(slug),
    toggle: (slug: string) => write(toggleFavorite(snapshot(), slug)),
  };
}
