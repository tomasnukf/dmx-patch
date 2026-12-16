<script setup>
defineProps({
  title: { type: String, required: true },
  hint: { type: String, default: '' },
})
</script>

<template>
  <section class="card">
    <header class="head">
      <div>
        <h2>{{ title }}</h2>
        <p v-if="hint" class="hint">{{ hint }}</p>
      </div>
      <div v-if="$slots.actions" class="actions">
        <slot name="actions" />
      </div>
    </header>
    <slot />
  </section>
</template>

<style scoped>
.card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 18px 20px;
}

.head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 14px;
}

h2 {
  font-size: 1rem;
  font-weight: 600;
}

.hint {
  color: var(--muted);
  font-size: 0.85rem;
  margin-top: 2px;
}

.actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}
</style>
