<script setup>
import { lastChannel } from '../stores/fixtures'

defineProps({
  fixtures: { type: Array, required: true },
  removable: { type: Boolean, default: false },
})

const emit = defineEmits(['remove'])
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
        <th v-if="removable"></th>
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
        <td v-if="removable" class="actions">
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
}

.empty {
  color: var(--muted);
}
</style>
