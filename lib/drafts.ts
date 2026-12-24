"use client";
import { useCallback, useEffect, useState } from "react";

/** Form progress, kept for this browser tab so moving between pages or reloading loses nothing. */
export const drafts: Record<string, unknown> = {};
const KEY = "angaza:";

function load<T>(key: string): T | undefined {
  if (key in drafts) return drafts[key] as T;
  try { const raw = sessionStorage.getItem(KEY + key); return raw ? (JSON.parse(raw) as T) : undefined; } catch { return undefined; }
}
export function saveDraft(key: string, value: unknown) {
  drafts[key] = value;
  try { sessionStorage.setItem(KEY + key, JSON.stringify(value)); } catch { /* storage unavailable: memory still works */ }
}
export function clearDraft(key: string) {
  delete drafts[key];
  try { sessionStorage.removeItem(KEY + key); } catch { /* nothing stored */ }
}
export const readDraft = load;

/** Like useState, restored after mount so server and client markup agree. */
export function useDraft<T>(key: string, initial: T) {
  const [value, set] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => { const saved = load<T>(key); if (saved !== undefined) set({ ...initial, ...saved }); setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  useEffect(() => { if (ready) saveDraft(key, value); }, [key, ready, value]);
  const patch = useCallback((p: Partial<T>) => set((v) => ({ ...v, ...p })), []);
  return { value, patch, set, ready };
}
