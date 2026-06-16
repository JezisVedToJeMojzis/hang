import { writable } from 'svelte/store';

const STORAGE_KEY = 'hang-theme';

// Stored preference wins; otherwise follow the OS setting; otherwise dark.
function initial() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore
  }
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark';
}

function apply(t) {
  document.documentElement.setAttribute('data-theme', t);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'light' ? '#f5f6f8' : '#0f1115');
}

export const theme = writable(initial());

theme.subscribe((t) => {
  apply(t);
  try {
    localStorage.setItem(STORAGE_KEY, t);
  } catch {
    // ignore storage errors (e.g. private mode)
  }
});

export function toggleTheme() {
  theme.update((t) => (t === 'dark' ? 'light' : 'dark'));
}
