<script setup>
import { useFixturesStore } from '../stores/fixtures'
import PageCard from '../components/PageCard.vue'

const store = useFixturesStore()
</script>

<template>
  <h1>Prehľad</h1>

  <PageCard title="Spolu">
    <p>Počet svetiel: <strong>{{ store.fixtureCount }}</strong></p>
    <p>Obsadené kanály: <strong>{{ store.channelCount }}</strong></p>
  </PageCard>

  <PageCard title="Univerzá">
    <table>
      <thead>
        <tr>
          <th>Univerzum</th>
          <th>Svetlá</th>
          <th>Obsadené kanály</th>
          <th>Voľné kanály</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in store.universeSummary" :key="row.universe">
          <td>{{ row.universe }}</td>
          <td>{{ row.fixtures }}</td>
          <td>{{ row.channels }}</td>
          <td>{{ row.free }}</td>
        </tr>
      </tbody>
    </table>
  </PageCard>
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
</style>
