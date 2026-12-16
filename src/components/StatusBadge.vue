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
  min-width: 62px;
  text-align: center;
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.78rem;
  font-weight: 600;
}

.badge.bad {
  background: var(--danger-soft);
  color: var(--danger);
}
</style>
