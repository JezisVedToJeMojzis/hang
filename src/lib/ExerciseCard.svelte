<script>
  import { dragHandle } from 'svelte-dnd-action';

  let { exercise, locked, done, onToggleLock, onReroll, onToggleDone } = $props();
  let open = $state(false);

  const diffColor = {
    beginner: 'var(--ok)',
    intermediate: 'var(--warn)',
    advanced: 'var(--danger)',
  };
</script>

{#if exercise}
  <article class="card" class:locked class:done>
    <div class="head-row">
      <div class="handle" use:dragHandle aria-label="Drag to reorder" title="Drag to reorder">⠿</div>
      <button class="head" onclick={() => (open = !open)} aria-expanded={open}>
        <div class="title">
          <h3>{exercise.name}</h3>
        <div class="meta">
          <span class="pill" style="--c: {diffColor[exercise.difficulty]}">
            {exercise.difficulty}
          </span>
          {#each exercise.bodyParts as part}
            <span class="tag">{part}</span>
          {/each}
        </div>
      </div>
      <div class="scheme">
        <strong>{exercise.sets}</strong><span>sets</span>
        <em>×</em>
        <strong>{exercise.reps}</strong><span>reps</span>
      </div>
        <span class="chev" class:open>▾</span>
      </button>
    </div>

    {#if open}
      <div class="guide">
        <ul>
          {#each exercise.cues as cue}
            <li>{cue}</li>
          {/each}
        </ul>
        {#if exercise.equipment?.length}
          <p class="equip">Equipment: {exercise.equipment.join(', ')}</p>
        {/if}
      </div>
    {/if}

    <div class="actions">
      <button class="act done-btn" class:on={done} onclick={onToggleDone}>
        {done ? '✅ Done' : '✓ Done'}
      </button>
      <button class="act" class:on={locked} onclick={onToggleLock}>
        {locked ? '🔒 Locked' : '🔓 Lock'}
      </button>
      <button class="act" onclick={onReroll} disabled={locked}>🔄 Refresh</button>
    </div>
  </article>
{:else}
  <article class="card empty">
    <p>No exercise matches your filters for this slot.</p>
  </article>
{/if}

<style>
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
    transition: border-color 0.15s;
  }
  .card.locked {
    border-color: var(--accent);
  }
  .card.done {
    opacity: 0.55;
  }
  .card.done h3 {
    text-decoration: line-through;
  }
  .card.empty {
    padding: 1rem;
    color: var(--muted);
    text-align: center;
  }
  .head-row {
    display: flex;
    align-items: stretch;
  }
  .handle {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    padding: 0 0.4rem 0 0.7rem;
    background: none;
    border: none;
    color: var(--muted);
    font-size: 1.1rem;
    line-height: 1;
    cursor: grab;
    touch-action: none; /* let dnd handle touch, not the browser scroll */
  }
  .handle:active {
    cursor: grabbing;
  }
  .head {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.9rem 1rem 0.9rem 0.4rem;
    background: none;
    border: none;
    color: inherit;
    text-align: left;
    cursor: pointer;
  }
  .title {
    flex: 1;
    min-width: 0;
  }
  h3 {
    margin: 0 0 0.35rem;
    font-size: 1.05rem;
  }
  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem;
  }
  .pill {
    font-size: 0.7rem;
    text-transform: capitalize;
    padding: 0.1rem 0.5rem;
    border-radius: 999px;
    color: var(--c);
    border: 1px solid var(--c);
  }
  .tag {
    font-size: 0.7rem;
    color: var(--muted);
    background: var(--chip);
    padding: 0.1rem 0.5rem;
    border-radius: 999px;
    text-transform: capitalize;
  }
  .scheme {
    display: flex;
    align-items: baseline;
    gap: 0.2rem;
    white-space: nowrap;
    color: var(--text);
  }
  .scheme strong {
    font-size: 1rem;
  }
  .scheme span {
    font-size: 0.65rem;
    color: var(--muted);
    margin-right: 0.3rem;
  }
  .scheme em {
    color: var(--muted);
    margin: 0 0.1rem;
  }
  .chev {
    color: var(--muted);
    transition: transform 0.15s;
  }
  .chev.open {
    transform: rotate(180deg);
  }
  .guide {
    padding: 0 1rem 0.5rem 1rem;
    border-top: 1px solid var(--border);
  }
  .guide ul {
    margin: 0.75rem 0 0.5rem;
    padding-left: 1.1rem;
    color: var(--text);
    line-height: 1.5;
  }
  .guide li {
    margin-bottom: 0.35rem;
  }
  .equip {
    color: var(--muted);
    font-size: 0.8rem;
    text-transform: capitalize;
  }
  .actions {
    display: flex;
    gap: 0.5rem;
    padding: 0.6rem 1rem 0.9rem;
  }
  .act {
    flex: 1;
    padding: 0.5rem;
    border-radius: 10px;
    border: 1px solid var(--border);
    background: var(--chip);
    color: var(--text);
    cursor: pointer;
    font-size: 0.85rem;
  }
  .act:hover:not(:disabled) {
    border-color: var(--accent);
  }
  .act.on {
    border-color: var(--accent);
    color: var(--accent);
  }
  .done-btn.on {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--accent-text);
  }
  .act:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
</style>
