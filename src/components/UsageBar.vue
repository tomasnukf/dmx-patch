<script setup>
import { computed } from 'vue'

const props = defineProps({
  used: { type: Number, required: true },
  total: { type: Number, required: true },
})

const percent = computed(() => Math.min(100, Math.round((props.used / props.total) * 100)))
</script>

<template>
  <div class="usage">
    <div class="track" role="img" :aria-label="`Obsadené ${used} z ${total} kanálov`">
      <div class="fill" :class="{ full: used > total }" :style="{ width: `${percent}%` }"></div>
    </div>
    <span class="text">{{ used }} / {{ total }}</span>
  </div>
</template>

<style scoped>
.usage {
  display: flex;
  align-items: center;
  gap: 10px;
}

.track {
  flex: 1;
  min-width: 80px;
  height: 8px;
  border-radius: 999px;
  background: var(--bg);
  overflow: hidden;
}

.fill {
  height: 100%;
  border-radius: 999px;
  background: var(--accent);
}

.fill.full {
  background: var(--danger);
}

.text {
  color: var(--muted);
  font-size: 0.85rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
</style>
