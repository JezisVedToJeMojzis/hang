import { writable } from 'svelte/store';
import { BODY_PARTS, DIFFICULTIES, EQUIPMENT } from './exercises.js';

const STORAGE_KEY = 'calisthenics-settings';

export const defaultSettings = {
  count: 5,
  bodyParts: [...BODY_PARTS], // all selected = no filter
  difficulties: [...DIFFICULTIES],
  equipment: [...EQUIPMENT],
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultSettings };
    const parsed = JSON.parse(raw);
    return { ...defaultSettings, ...parsed };
  } catch {
    return { ...defaultSettings };
  }
}

export const settings = writable(load());

settings.subscribe((value) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // ignore storage errors (e.g. private mode)
  }
});
