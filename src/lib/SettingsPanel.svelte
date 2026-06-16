<script>
  import { BODY_PARTS, DIFFICULTIES, EQUIPMENT } from './exercises.js';

  let { settings, onClose } = $props();

  function toggle(key, value) {
    const set = new Set(settings[key]);
    if (set.has(value)) set.delete(value);
    else set.add(value);
    settings[key] = [...set];
  }
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && onClose()} />

<div
  class="backdrop"
  onclick={(e) => e.target === e.currentTarget && onClose()}
  role="presentation"
>
  <div class="panel" role="dialog" aria-modal="true" aria-label="Settings" tabindex="-1">
    <header>
      <h2>Settings</h2>
      <button class="x" onclick={onClose} aria-label="Close">✕</button>
    </header>

    <label class="count">
      How many exercises: <strong>{settings.count}</strong>
      <input type="range" min="1" max="10" bind:value={settings.count} />
    </label>

    <fieldset>
      <legend>Target body parts</legend>
      <div class="chips">
        {#each BODY_PARTS as part}
          <button
            class="chip"
            class:on={settings.bodyParts.includes(part)}
            onclick={() => toggle('bodyParts', part)}
          >{part}</button>
        {/each}
      </div>
    </fieldset>

    <fieldset>
      <legend>Difficulty</legend>
      <div class="chips">
        {#each DIFFICULTIES as d}
          <button
            class="chip"
            class:on={settings.difficulties.includes(d)}
            onclick={() => toggle('difficulties', d)}
          >{d}</button>
        {/each}
      </div>
    </fieldset>

    <fieldset>
      <legend>Available equipment</legend>
      <div class="chips">
        {#each EQUIPMENT as e}
          <button
            class="chip"
            class:on={settings.equipment.includes(e)}
            onclick={() => toggle('equipment', e)}
          >{e}</button>
        {/each}
      </div>
    </fieldset>

    <button class="done" onclick={onClose}>Done</button>
  </div>
</div>

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    align-items: flex-end;
    justify-content: center;
    z-index: 50;
  }
  .panel {
    width: 100%;
    max-width: 520px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 18px 18px 0 0;
    padding: 1.2rem 1.2rem calc(1.2rem + env(safe-area-inset-bottom));
    max-height: 85vh;
    overflow-y: auto;
  }
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }
  h2 {
    margin: 0;
  }
  .x {
    background: none;
    border: none;
    color: var(--muted);
    font-size: 1.2rem;
    cursor: pointer;
  }
  .count {
    display: block;
    margin-bottom: 1.2rem;
    color: var(--text);
  }
  .count input {
    width: 100%;
    margin-top: 0.5rem;
    accent-color: var(--accent);
  }
  fieldset {
    border: none;
    padding: 0;
    margin: 0 0 1.2rem;
  }
  legend {
    color: var(--muted);
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.5rem;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .chip {
    padding: 0.45rem 0.8rem;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: var(--chip);
    color: var(--muted);
    cursor: pointer;
    text-transform: capitalize;
    font-size: 0.85rem;
  }
  .chip.on {
    border-color: var(--accent);
    color: var(--text);
    background: color-mix(in srgb, var(--accent) 18%, var(--chip));
  }
  .done {
    width: 100%;
    padding: 0.8rem;
    border: none;
    border-radius: 12px;
    background: var(--accent);
    color: var(--accent-text);
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
  }
</style>
