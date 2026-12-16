<script setup>
defineProps({
  type: {
    type: String,
    default: 'ok',
    validator: (value) => ['ok', 'warn'].includes(value),
  },
})
</script>

<template>
  <div class="alert" :class="type" role="status">
    <span class="dot" aria-hidden="true"></span>
    <div><slot /></div>
  </div>
</template>

<style scoped>
.alert {
  display: flex;
  align-items: baseline;
  gap: 10px;
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 10px 14px;
  background: var(--panel-2);
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
}

.alert.warn {
  border-color: var(--danger);
}

.alert.warn .dot {
  background: var(--danger);
}
</style>
