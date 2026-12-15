import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const UNIVERSE_SIZE = 512
export const UNIVERSES = [1, 2, 3, 4]

let nextId = 1

function createFixture(name, type, channels, universe, address) {
  return { id: nextId++, name, type, channels, universe, address }
}

export function lastChannel(fixture) {
  return fixture.address + fixture.channels - 1
}

export const useFixturesStore = defineStore('fixtures', () => {
  const fixtures = ref([
    createFixture('Spot 1', 'Otočná hlava spot', 16, 1, 1),
    createFixture('Spot 2', 'Otočná hlava spot', 16, 1, 17),
    createFixture('Wash 1', 'Otočná hlava wash', 14, 1, 101),
    createFixture('Wash 2', 'Otočná hlava wash', 14, 1, 115),
    createFixture('PAR 1', 'LED PAR', 7, 2, 1),
    createFixture('PAR 2', 'LED PAR', 7, 2, 8),
    createFixture('Strobo', 'Stroboskop', 2, 2, 50),
  ])

  const selectedUniverse = ref(1)

  const fixtureCount = computed(() => fixtures.value.length)

  const channelCount = computed(() =>
    fixtures.value.reduce((sum, fixture) => sum + fixture.channels, 0),
  )

  const universeSummary = computed(() =>
    UNIVERSES.map((universe) => {
      const list = fixtures.value.filter((fixture) => fixture.universe === universe)
      const channels = list.reduce((sum, fixture) => sum + fixture.channels, 0)
      return { universe, fixtures: list.length, channels, free: UNIVERSE_SIZE - channels }
    }),
  )

  const selectedFixtures = computed(() =>
    fixtures.value
      .filter((fixture) => fixture.universe === selectedUniverse.value)
      .sort((a, b) => a.address - b.address),
  )

  function addFixture(data) {
    fixtures.value.push(
      createFixture(data.name, data.type, data.channels, data.universe, data.address),
    )
  }

  function removeFixture(id) {
    fixtures.value = fixtures.value.filter((fixture) => fixture.id !== id)
  }

  return {
    fixtures,
    selectedUniverse,
    fixtureCount,
    channelCount,
    universeSummary,
    selectedFixtures,
    addFixture,
    removeFixture,
  }
})
