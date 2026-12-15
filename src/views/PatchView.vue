<script setup>
import { useFixturesStore } from '../stores/fixtures'
import FixtureTable from '../components/FixtureTable.vue'
import PageCard from '../components/PageCard.vue'
import UniverseSelect from '../components/UniverseSelect.vue'

const store = useFixturesStore()
</script>

<template>
  <h1>DMX patch</h1>

  <PageCard title="Výber univerza">
    <UniverseSelect v-model="store.selectedUniverse" label="Zobraziť" />
  </PageCard>

  <PageCard :title="`Univerzum ${store.selectedUniverse}`">
    <FixtureTable :fixtures="store.selectedFixtures" />
  </PageCard>

  <PageCard title="Kontrola prekrytia adries">
    <p class="todo">Táto časť ešte nie je hotová.</p>
  </PageCard>
</template>

<style scoped>
.todo {
  color: var(--muted);
}
</style>
