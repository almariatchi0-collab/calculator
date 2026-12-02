import type { Settings } from '../types';
import { DEFAULT_SETTINGS } from '../config';

const KEY = 'hz34_settings_v2';
const LEGACY_KEY = 'hz34_settings_v1';

function parse(raw: string | null): Settings | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<Settings>;
    const merged: Settings = { ...DEFAULT_SETTINGS };
    (Object.keys(DEFAULT_SETTINGS) as (keyof Settings)[]).forEach((k) => {
      if (typeof parsed[k] === 'string') merged[k] = parsed[k] as string;
    });
    return merged;
  } catch {
    return null;
  }
}

export function loadSettings(): Settings {
  try {
    const current = parse(localStorage.getItem(KEY));
    if (current) return current;
    const legacy = parse(localStorage.getItem(LEGACY_KEY));
    if (legacy) {
      // One-time migration: fill in the shop's social links when they are empty
      if (!legacy.facebook) legacy.facebook = DEFAULT_SETTINGS.facebook;
      if (!legacy.instagram) legacy.instagram = DEFAULT_SETTINGS.instagram;
      saveSettings(legacy);
      return legacy;
    }
  } catch {
    /* ignore */
  }
  return { ...DEFAULT_SETTINGS };
}

export function saveSettings(settings: Settings) {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    /* ignore */
  }
}
