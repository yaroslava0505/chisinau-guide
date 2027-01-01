import { useSyncExternalStore } from 'react';

/**
 * Events the visitor saved, kept in their browser like favourite places.
 *
 * A tiny store rather than App state: the heart sits on event cards in five
 * different sections, and threading a handler through each would be noise.
 */
const KEY = 'chisinau_saved_events_v1';
const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    cache = Array.isArray(parsed) ? parsed : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: string[]): void {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch (err) {
    console.error('Error saving events', err);
  }
  listeners.forEach((listener) => listener());
}

export function toggleSavedEvent(slug: string): void {
  const current = read();
  write(current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]);
}

export function addSavedEvents(slugs: string[]): void {
  write([...new Set([...read(), ...slugs])]);
}

export function clearSavedEvents(): void {
  write([]);
}

export function useSavedEvents(): string[] {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    read,
    () => EMPTY,
  );
}
