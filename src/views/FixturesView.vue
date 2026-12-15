<script setup>
import { useFixturesStore } from '../stores/fixtures'
import FixtureForm from '../components/FixtureForm.vue'
import FixtureTable from '../components/FixtureTable.vue'
import PageCard from '../components/PageCard.vue'

const store = useFixturesStore()
</script>

<template>
  <h1>Svetlá</h1>

  <PageCard title="Nové svetlo">
    <FixtureForm @add="store.addFixture" />
  </PageCard>

  <PageCard title="Zoznam svetiel">
    <FixtureTable :fixtures="store.fixtures" removable @remove="store.removeFixture" />
  </PageCard>
</template>
