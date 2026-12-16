<script setup>
import { ref } from 'vue'
import { useFixturesStore, UNIVERSE_SIZE } from '../stores/fixtures'
import AlertBox from '../components/AlertBox.vue'
import PageCard from '../components/PageCard.vue'
import StatTile from '../components/StatTile.vue'
import StatusBadge from '../components/StatusBadge.vue'
import UsageBar from '../components/UsageBar.vue'

const store = useFixturesStore()

const confirmingReset = ref(false)

function reset() {
  store.resetDemo()
  confirmingReset.value = false
}
</script>

<template>
  <header class="page-head">
    <h1>Prehľad</h1>
    <p>Stav celého patchu na jednom mieste.</p>
  </header>

  <div class="tiles">
    <StatTile label="Svetlá" :value="store.fixtureCount" />
    <StatTile label="Obsadené kanály" :value="store.channelCount" />
    <StatTile label="Použité univerzá" :value="store.usedUniverses" />
    <StatTile label="Kolízie" :value="store.conflicts.length" :warn="store.conflicts.length > 0" />
  </div>

  <AlertBox v-if="store.conflicts.length === 0">Patch je v poriadku, žiadne kolízie adries.</AlertBox>
  <AlertBox v-else type="warn">
    Počet kolízií adries: {{ store.conflicts.length }}. Skontroluj stránku
    <RouterLink :to="{ name: 'patch' }">DMX patch</RouterLink>.
  </AlertBox>

  <PageCard title="Univerzá" hint="Každé univerzum má 512 kanálov.">
    <div class="wrap">
      <table>
        <thead>
          <tr>
            <th>Univerzum</th>
            <th class="num">Svetlá</th>
            <th>Obsadené kanály</th>
            <th>Stav</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in store.universeSummary" :key="row.universe">
            <td class="name">Univerzum {{ row.universe }}</td>
            <td class="num">{{ row.fixtures }}</td>
            <td class="bar"><UsageBar :used="row.channels" :total="UNIVERSE_SIZE" /></td>
            <td><StatusBadge :ok="row.conflicts === 0" /></td>
          </tr>
        </tbody>
      </table>
    </div>
  </PageCard>

  <PageCard title="Dáta" hint="Zoznam svetiel sa ukladá v tomto prehliadači.">
    <div v-if="confirmingReset" class="confirm">
      <span>Naozaj nahradiť všetky svetlá ukážkovými?</span>
      <button type="button" class="primary" @click="reset">Áno, obnoviť</button>
      <button type="button" @click="confirmingReset = false">Nie</button>
    </div>
    <button v-else type="button" @click="confirmingReset = true">Obnoviť ukážkové dáta</button>
  </PageCard>
</template>

<style scoped>
.tiles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 12px;
}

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

.bar {
  width: 50%;
  min-width: 200px;
}

.confirm {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
</style>
