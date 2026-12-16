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
    <slot />
  </div>
</template>

<style scoped>
.alert {
  border: 1px solid var(--line);
  border-left: 4px solid var(--accent);
  border-radius: 4px;
  padding: 10px 12px;
  background: #fff;
}

.alert.warn {
  border-left-color: var(--danger);
}
</style>
