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

export function rangesOverlap(a, b) {
  return a.address <= lastChannel(b) && b.address <= lastChannel(a)
}

export const useFixturesStore = defineStore('fixtures', () => {
  const fixtures = ref([
    createFixture('Spot 1', 'Otočná hlava spot', 16, 1, 1),
    createFixture('Spot 2', 'Otočná hlava spot', 16, 1, 17),
    createFixture('Wash 1', 'Otočná hlava wash', 14, 1, 101),
    createFixture('Wash 2', 'Otočná hlava wash', 14, 1, 110),
    createFixture('PAR 1', 'LED PAR', 7, 2, 1),
    createFixture('PAR 2', 'LED PAR', 7, 2, 8),
    createFixture('Strobo', 'Stroboskop', 2, 2, 50),
  ])

  const selectedUniverse = ref(1)

  const fixtureCount = computed(() => fixtures.value.length)

  const channelCount = computed(() =>
    fixtures.value.reduce((sum, fixture) => sum + fixture.channels, 0),
  )

  const conflicts = computed(() => {
    const found = []
    const list = fixtures.value
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i]
        const b = list[j]
        if (a.universe === b.universe && rangesOverlap(a, b)) {
          found.push({
            key: `${a.id}-${b.id}`,
            universe: a.universe,
            first: a,
            second: b,
            from: Math.max(a.address, b.address),
            to: Math.min(lastChannel(a), lastChannel(b)),
          })
        }
      }
    }
    return found
  })

  const conflictIds = computed(() => {
    const ids = []
    for (const conflict of conflicts.value) {
      if (!ids.includes(conflict.first.id)) ids.push(conflict.first.id)
      if (!ids.includes(conflict.second.id)) ids.push(conflict.second.id)
    }
    return ids
  })

  const universeSummary = computed(() =>
    UNIVERSES.map((universe) => {
      const list = fixtures.value.filter((fixture) => fixture.universe === universe)
      const channels = list.reduce((sum, fixture) => sum + fixture.channels, 0)
      const conflictCount = conflicts.value.filter((item) => item.universe === universe).length
      return { universe, fixtures: list.length, channels, conflicts: conflictCount }
    }),
  )

  const selectedFixtures = computed(() =>
    fixtures.value
      .filter((fixture) => fixture.universe === selectedUniverse.value)
      .sort((a, b) => a.address - b.address),
  )

  const selectedConflicts = computed(() =>
    conflicts.value.filter((item) => item.universe === selectedUniverse.value),
  )

  function addFixture(data) {
    fixtures.value.push(
      createFixture(data.name, data.type, data.channels, data.universe, data.address),
    )
  }

  function updateFixture(id, data) {
    const fixture = fixtures.value.find((item) => item.id === id)
    if (fixture) Object.assign(fixture, data)
  }

  function removeFixture(id) {
    fixtures.value = fixtures.value.filter((fixture) => fixture.id !== id)
  }

  return {
    fixtures,
    selectedUniverse,
    fixtureCount,
    channelCount,
    conflicts,
    conflictIds,
    universeSummary,
    selectedFixtures,
    selectedConflicts,
    addFixture,
    updateFixture,
    removeFixture,
  }
})
