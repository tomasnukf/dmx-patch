<script setup>
defineProps({
  ok: { type: Boolean, required: true },
})
</script>

<template>
  <span class="badge" :class="{ bad: !ok }">{{ ok ? 'OK' : 'Kolízia' }}</span>
</template>

<style scoped>
.badge {
  display: inline-block;
  padding: 1px 8px;
  border-radius: 999px;
  border: 1px solid var(--accent);
  color: var(--accent);
  font-size: 0.8rem;
  font-weight: 600;
}

.badge.bad {
  border-color: var(--danger);
  color: var(--danger);
}
</style>
