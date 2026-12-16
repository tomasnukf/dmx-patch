<script setup>
import { ref } from 'vue'
import { useFixturesStore } from '../stores/fixtures'
import AlertBox from '../components/AlertBox.vue'
import FixtureForm from '../components/FixtureForm.vue'
import FixtureTable from '../components/FixtureTable.vue'
import PageCard from '../components/PageCard.vue'

const store = useFixturesStore()

const editedFixture = ref(null)

function save(data) {
  if (editedFixture.value) {
    store.updateFixture(editedFixture.value.id, data)
    editedFixture.value = null
  } else {
    store.addFixture(data)
  }
}

function remove(id) {
  if (editedFixture.value && editedFixture.value.id === id) editedFixture.value = null
  store.removeFixture(id)
}
</script>

<template>
  <header class="page-head">
    <h1>Svetlá</h1>
    <p>Pridaj svetlo, nastav mu univerzum a štartovaciu adresu.</p>
  </header>

  <PageCard :title="editedFixture ? `Úprava: ${editedFixture.name}` : 'Nové svetlo'">
    <FixtureForm :fixture="editedFixture" @save="save" @cancel="editedFixture = null" />
  </PageCard>

  <AlertBox v-if="store.conflicts.length > 0" type="warn">
    Počet kolízií adries: {{ store.conflicts.length }}. Podrobnosti sú na stránke
    <RouterLink :to="{ name: 'patch' }">DMX patch</RouterLink>.
  </AlertBox>

  <PageCard title="Zoznam svetiel" :hint="`Spolu: ${store.fixtureCount}`">
    <FixtureTable
      :fixtures="store.fixtures"
      :conflict-ids="store.conflictIds"
      editable
      @edit="editedFixture = $event"
      @remove="remove"
    />
  </PageCard>
</template>
