<script setup>
import { useFixturesStore } from '../stores/fixtures'
import AlertBox from '../components/AlertBox.vue'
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
    <FixtureTable :fixtures="store.selectedFixtures" :conflict-ids="store.conflictIds" />
  </PageCard>

  <PageCard title="Kontrola prekrytia adries">
    <AlertBox v-if="store.selectedConflicts.length === 0">
      V univerze {{ store.selectedUniverse }} sa žiadne adresy neprekrývajú.
    </AlertBox>
    <div v-else class="conflicts">
      <AlertBox v-for="conflict in store.selectedConflicts" :key="conflict.key" type="warn">
        <strong>{{ conflict.first.name }}</strong> a <strong>{{ conflict.second.name }}</strong>
        sa prekrývajú na kanáloch {{ conflict.from }} – {{ conflict.to }}.
      </AlertBox>
    </div>
  </PageCard>
</template>

<style scoped>
.conflicts {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
