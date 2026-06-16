import { EXERCISES } from './exercises.js';

// Returns exercises that satisfy the active settings filters.
export function matchingExercises(settings) {
  return EXERCISES.filter((ex) => {
    const bodyOk =
      settings.bodyParts.length === 0 ||
      ex.bodyParts.some((p) => settings.bodyParts.includes(p));
    const diffOk =
      settings.difficulties.length === 0 ||
      settings.difficulties.includes(ex.difficulty);
    const equipOk =
      settings.equipment.length === 0 ||
      ex.equipment.some((e) => settings.equipment.includes(e));
    return bodyOk && diffOk && equipOk;
  });
}

// Pick a random exercise from the pool whose id isn't already used.
// Returns null when every matching exercise is taken (no duplicates allowed).
function pickUnique(pool, excludeIds) {
  const available = pool.filter((ex) => !excludeIds.has(ex.id));
  if (available.length === 0) return null;
  return available[Math.floor(Math.random() * available.length)];
}

// Build a fresh workout, preserving locked exercises and never repeating one.
// The result holds at most `count` items — fewer if the pool is smaller — and
// is compacted so it contains no empty slots (each item has a unique id).
export function generate(settings, current = [], locked = new Set()) {
  const pool = matchingExercises(settings);
  const slots = [];
  const usedIds = new Set();

  // Reserve locked exercises in their existing positions first.
  for (let i = 0; i < settings.count; i++) {
    const existing = current[i];
    if (existing && locked.has(existing.id)) {
      slots.push(existing);
      usedIds.add(existing.id);
    } else {
      slots.push(null);
    }
  }

  // Fill the remaining slots with unique random picks.
  for (let i = 0; i < slots.length; i++) {
    if (slots[i] === null) {
      const pick = pickUnique(pool, usedIds);
      if (pick) {
        slots[i] = pick;
        usedIds.add(pick.id);
      }
    }
  }

  return slots.filter(Boolean);
}

// Reroll a single slot, keeping the rest of the list intact.
// Picks a different exercise not already in the workout; if none is available
// (pool exhausted) the current exercise is kept.
export function reroll(settings, current, index) {
  const pool = matchingExercises(settings);
  const usedIds = new Set(current.filter(Boolean).map((ex) => ex.id));
  if (current[index]) usedIds.delete(current[index].id);
  const pick = pickUnique(pool, usedIds);
  const next = [...current];
  if (pick) next[index] = pick;
  return next;
}
