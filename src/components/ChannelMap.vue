<script setup>
import { computed } from 'vue'
import { lastChannel } from '../stores/fixtures'

const props = defineProps({
  fixtures: { type: Array, required: true },
  size: { type: Number, default: 512 },
})

const cells = computed(() => {
  const list = []
  for (let channel = 1; channel <= props.size; channel++) {
    list.push({ channel, names: [], shade: 0 })
  }

  props.fixtures.forEach((fixture, index) => {
    const end = Math.min(lastChannel(fixture), props.size)
    for (let channel = fixture.address; channel <= end; channel++) {
      const cell = list[channel - 1]
      cell.names.push(fixture.name)
      cell.shade = index % 2
    }
  })

  return list
})

function cellClass(cell) {
  if (cell.names.length === 0) return 'free'
  if (cell.names.length > 1) return 'clash'
  return cell.shade === 0 ? 'used' : 'used alt'
}

function cellTitle(cell) {
  if (cell.names.length === 0) return `Kanál ${cell.channel}: voľný`
  return `Kanál ${cell.channel}: ${cell.names.join(', ')}`
}
</script>

<template>
  <div class="map" role="img" :aria-label="`Mapa ${size} kanálov univerza`">
    <span
      v-for="cell in cells"
      :key="cell.channel"
      class="cell"
      :class="cellClass(cell)"
      :title="cellTitle(cell)"
    ></span>
  </div>
  <ul class="legend">
    <li><span class="cell free"></span> voľný</li>
    <li><span class="cell used"></span> obsadený</li>
    <li><span class="cell clash"></span> kolízia</li>
  </ul>
</template>

<style scoped>
.map {
  display: grid;
  grid-template-columns: repeat(32, 1fr);
  gap: 3px;
}

.cell {
  display: block;
  aspect-ratio: 1;
  border-radius: 3px;
  background: var(--bg);
  border: 1px solid var(--line);
}

.cell.used {
  background: var(--accent);
  border-color: var(--accent);
}

.cell.used.alt {
  background: var(--accent-2);
  border-color: var(--accent-2);
}

.cell.clash {
  background: var(--danger);
  border-color: var(--danger);
}

.legend {
  display: flex;
  gap: 18px;
  margin-top: 12px;
  color: var(--muted);
  font-size: 0.85rem;
}

.legend li {
  display: flex;
  align-items: center;
  gap: 6px;
}

.legend .cell {
  width: 12px;
}

@media (max-width: 640px) {
  .map {
    grid-template-columns: repeat(16, 1fr);
  }
}
</style>
