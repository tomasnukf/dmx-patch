<script setup>
import { useFixturesStore, UNIVERSE_SIZE } from '../stores/fixtures'
import AlertBox from '../components/AlertBox.vue'
import ChannelMap from '../components/ChannelMap.vue'
import FixtureTable from '../components/FixtureTable.vue'
import PageCard from '../components/PageCard.vue'
import UniverseSelect from '../components/UniverseSelect.vue'
import UsageBar from '../components/UsageBar.vue'

const store = useFixturesStore()
</script>

<template>
  <header class="page-head">
    <h1>DMX patch</h1>
    <p>Svetlá jedného univerza zoradené podľa adresy a kontrola prekrytia.</p>
  </header>

  <PageCard title="Univerzum">
    <div class="pick">
      <UniverseSelect v-model="store.selectedUniverse" label="Zobraziť" />
      <div class="usage-box">
        <span class="usage-label">Obsadené kanály</span>
        <UsageBar :used="store.selectedChannels" :total="UNIVERSE_SIZE" />
      </div>
    </div>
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

  <PageCard :title="`Svetlá v univerze ${store.selectedUniverse}`">
    <FixtureTable :fixtures="store.selectedFixtures" :conflict-ids="store.conflictIds" />
  </PageCard>

  <PageCard title="Mapa kanálov" hint="Každý štvorček je jeden kanál, zľava doprava od 1 po 512.">
    <ChannelMap :fixtures="store.selectedFixtures" :size="UNIVERSE_SIZE" />
  </PageCard>
</template>

<style scoped>
.pick {
  display: grid;
  grid-template-columns: minmax(180px, 240px) 1fr;
  gap: 20px;
  align-items: end;
}

.usage-box {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 10px;
}

.usage-label {
  color: var(--muted);
  font-size: 0.82rem;
}

.conflicts {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

@media (max-width: 640px) {
  .pick {
    grid-template-columns: 1fr;
  }
}
</style>
