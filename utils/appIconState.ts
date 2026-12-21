import { useEffect, useState } from 'react';
import { maglevEngine } from 'maglev-engine';
import { APP_ICONS, DEFAULT_APP_ICON } from '../constants/appIcons';

const KNOWN = new Set(APP_ICONS.map((icon) => icon.id));
let currentIcon = DEFAULT_APP_ICON;
let requested = false;
const listeners = new Set<() => void>();

/** Unknown or missing ids fall back to the default so a stale value can never blank an emblem. */
export function normalizeAppIcon(id: unknown): string {
  return typeof id === 'string' && KNOWN.has(id) ? id : DEFAULT_APP_ICON;
}

export function getAppIconState(): string {
  return currentIcon;
}

export function setAppIconState(id: unknown): void {
  const next = normalizeAppIcon(id);
  if (next === currentIcon) return;
  currentIcon = next;
  for (const listener of listeners) listener();
}

/** Loads the chosen Android icon once and keeps every in-app emblem in step with it. */
export function useAppIconId(): string {
  const [id, setId] = useState(currentIcon);
  useEffect(() => {
    const sync = () => setId(currentIcon);
    listeners.add(sync);
    sync();
    if (!requested) {
      requested = true;
      maglevEngine.getAppIcon().then(
        (value) => setAppIconState(value),
        () => {
          requested = false;
        },
      );
    }
    return () => {
      listeners.delete(sync);
    };
  }, []);
  return id;
}
