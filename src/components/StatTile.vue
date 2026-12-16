<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  warn: { type: Boolean, default: false },
})
</script>

<template>
  <div class="tile">
    <p class="label">{{ label }}</p>
    <p class="value" :class="{ warn }">{{ value }}</p>
  </div>
</template>

<style scoped>
.tile {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 14px 16px;
}

.label {
  color: var(--muted);
  font-size: 0.82rem;
}

.value {
  font-size: 1.7rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
  margin-top: 4px;
}

.value.warn {
  color: var(--danger);
}
</style>
