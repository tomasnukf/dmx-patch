<script setup>
import { lastChannel } from '../stores/fixtures'
import StatusBadge from './StatusBadge.vue'

defineProps({
  fixtures: { type: Array, required: true },
  conflictIds: { type: Array, default: () => [] },
  editable: { type: Boolean, default: false },
})

const emit = defineEmits(['edit', 'remove'])
</script>

<template>
  <p v-if="fixtures.length === 0" class="empty">Žiadne svetlá.</p>
  <div v-else class="wrap">
    <table>
      <thead>
        <tr>
          <th>Názov</th>
          <th>Typ</th>
          <th class="num">Univerzum</th>
          <th class="num">Adresa</th>
          <th class="num">Kanály</th>
          <th>Rozsah</th>
          <th>Stav</th>
          <th v-if="editable"></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="fixture in fixtures" :key="fixture.id">
          <td class="name">{{ fixture.name }}</td>
          <td class="muted">{{ fixture.type || '–' }}</td>
          <td class="num">{{ fixture.universe }}</td>
          <td class="num">{{ fixture.address }}</td>
          <td class="num">{{ fixture.channels }}</td>
          <td class="range">{{ fixture.address }} – {{ lastChannel(fixture) }}</td>
          <td><StatusBadge :ok="!conflictIds.includes(fixture.id)" /></td>
          <td v-if="editable" class="actions">
            <button type="button" class="small" @click="emit('edit', fixture)">Upraviť</button>
            <button type="button" class="small danger" @click="emit('remove', fixture.id)">
              Odstrániť
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.wrap {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  text-align: left;
  padding: 10px 12px;
  border-bottom: 1px solid var(--line);
  white-space: nowrap;
}

tbody tr:last-child td {
  border-bottom: 0;
}

tbody tr:hover {
  background: var(--panel-2);
}

th {
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: 600;
}

.num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.name {
  font-weight: 600;
}

.muted {
  color: var(--muted);
}

.range {
  font-variant-numeric: tabular-nums;
}

.actions {
  text-align: right;
}

.actions button + button {
  margin-left: 6px;
}

.empty {
  color: var(--muted);
}
</style>
