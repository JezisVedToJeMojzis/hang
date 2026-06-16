<script>
  import { dragHandleZone } from 'svelte-dnd-action';
  import { flip } from 'svelte/animate';
  import { settings } from './lib/settings.js';
  import { theme, toggleTheme } from './lib/theme.js';
  import { generate, reroll, matchingExercises } from './lib/generator.js';
  import ExerciseCard from './lib/ExerciseCard.svelte';
  import SettingsPanel from './lib/SettingsPanel.svelte';

  // Settings store -> local reactive copy so the panel can bind to it.
  let cfg = $state($settings);
  $effect(() => settings.set(cfg));

  let workout = $state([]);
  let locked = $state(new Set());
  let done = $state(new Set());
  let showSettings = $state(false);
  let started = $state(false);

  const flipDurationMs = 200;

  let matchCount = $derived(matchingExercises(cfg).length);
  // generate() returns all-null only when no exercise matches the filters.
  let emptyPool = $derived(started && workout.every((ex) => ex === null));

  // Drop done-marks for exercises no longer in the list (rerolled/replaced).
  function pruneDone(list) {
    const ids = new Set(list.filter(Boolean).map((ex) => ex.id));
    const next = new Set();
    for (const id of done) if (ids.has(id)) next.add(id);
    done = next;
  }

  function start() {
    workout = generate(cfg, workout, locked);
    pruneDone(workout);
    started = true;
  }

  function refreshAll() {
    workout = generate(cfg, workout, locked);
    pruneDone(workout);
  }

  function rerollOne(id) {
    if (locked.has(id)) return;
    const index = workout.findIndex((ex) => ex && ex.id === id);
    if (index < 0) return;
    workout = reroll(cfg, workout, index);
    pruneDone(workout);
  }

  function toggleLock(id) {
    const next = new Set(locked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    locked = next;
  }

  function toggleDone(id) {
    const next = new Set(done);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    done = next;
  }

  // Drag-and-drop reordering (svelte-dnd-action; drag starts from the handle).
  function handleConsider(e) {
    workout = e.detail.items;
  }
  function handleFinalize(e) {
    workout = e.detail.items;
  }
</script>

<main>
  <header class="top">
    <h1>Hang</h1>
    <div class="top-actions">
      <button
        class="gear"
        onclick={toggleTheme}
        aria-label="Toggle dark/light mode"
        title="Toggle dark/light mode"
      >{$theme === 'dark' ? '☀️' : '🌙'}</button>
      <button class="gear" onclick={() => (showSettings = true)} aria-label="Settings">⚙️</button>
    </div>
  </header>

  {#if !started}
    <section class="hero">
      <p class="lead">
        Generate a random {cfg.count}-exercise workout from your selected body
        parts, difficulty and equipment.
      </p>
      <p class="hint">{matchCount} exercises match your current filters.</p>
      <button class="primary" onclick={start} disabled={matchCount === 0}>
        Generate workout
      </button>
    </section>
  {:else if emptyPool}
    <section class="list">
      <p class="empty-msg">No exercises match your filters. Open ⚙️ to widen them.</p>
    </section>
    <div class="bar">
      <button class="primary" onclick={refreshAll}>🔄 Refresh all</button>
    </div>
  {:else}
    <section
      class="list"
      use:dragHandleZone={{ items: workout, flipDurationMs, dropTargetStyle: {} }}
      onconsider={handleConsider}
      onfinalize={handleFinalize}
    >
      {#each workout as exercise (exercise.id)}
        <div animate:flip={{ duration: flipDurationMs }}>
          <ExerciseCard
            {exercise}
            locked={locked.has(exercise.id)}
            done={done.has(exercise.id)}
            onToggleLock={() => toggleLock(exercise.id)}
            onReroll={() => rerollOne(exercise.id)}
            onToggleDone={() => toggleDone(exercise.id)}
          />
        </div>
      {/each}
    </section>

    <div class="bar">
      <button class="primary" onclick={refreshAll}>🔄 Refresh all</button>
    </div>
  {/if}
</main>

{#if showSettings}
  <SettingsPanel settings={cfg} onClose={() => (showSettings = false)} />
{/if}

<style>
  main {
    max-width: 600px;
    margin: 0 auto;
    padding: 1rem 1rem calc(5rem + env(safe-area-inset-bottom));
  }
  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
  }
  h1 {
    font-size: 1.3rem;
    margin: 0;
  }
  .top-actions {
    display: flex;
    gap: 0.5rem;
  }
  .gear {
    background: var(--chip);
    border: 1px solid var(--border);
    border-radius: 10px;
    width: 40px;
    height: 40px;
    font-size: 1.1rem;
    cursor: pointer;
  }
  .hero {
    text-align: center;
    padding: 3rem 1rem;
  }
  .lead {
    color: var(--text);
    font-size: 1.05rem;
    line-height: 1.5;
  }
  .hint {
    color: var(--muted);
    font-size: 0.85rem;
    margin: 0.5rem 0 1.5rem;
  }
  .list {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
  }
  .empty-msg {
    text-align: center;
    color: var(--muted);
    padding: 2rem 1rem;
  }
  .bar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 0.8rem 1rem calc(0.8rem + env(safe-area-inset-bottom));
    background: linear-gradient(transparent, var(--bg) 30%);
    display: flex;
    justify-content: center;
  }
  .primary {
    padding: 0.85rem 1.6rem;
    border: none;
    border-radius: 12px;
    background: var(--accent);
    color: var(--accent-text);
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    width: 100%;
    max-width: 568px;
  }
  .primary:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
</style>
