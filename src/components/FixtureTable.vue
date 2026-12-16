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
  <table v-else>
    <thead>
      <tr>
        <th>Názov</th>
        <th>Typ</th>
        <th>Univerzum</th>
        <th>Adresa</th>
        <th>Kanály</th>
        <th>Rozsah</th>
        <th>Stav</th>
        <th v-if="editable"></th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="fixture in fixtures" :key="fixture.id">
        <td>{{ fixture.name }}</td>
        <td>{{ fixture.type }}</td>
        <td>{{ fixture.universe }}</td>
        <td>{{ fixture.address }}</td>
        <td>{{ fixture.channels }}</td>
        <td>{{ fixture.address }} – {{ lastChannel(fixture) }}</td>
        <td><StatusBadge :ok="!conflictIds.includes(fixture.id)" /></td>
        <td v-if="editable" class="actions">
          <button type="button" @click="emit('edit', fixture)">Upraviť</button>
          <button type="button" @click="emit('remove', fixture.id)">Odstrániť</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  text-align: left;
  padding: 8px 10px;
  border-bottom: 1px solid var(--line);
}

th {
  color: var(--muted);
  font-size: 0.85rem;
  font-weight: 600;
}

.actions {
  text-align: right;
  white-space: nowrap;
}

.actions button + button {
  margin-left: 6px;
}

.empty {
  color: var(--muted);
}
</style>
