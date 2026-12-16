import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

export const UNIVERSE_SIZE = 512
export const UNIVERSES = [1, 2, 3, 4]

const STORAGE_KEY = 'dmx-patch-fixtures-v1'

function demoFixtures() {
  return [
    { id: 1, name: 'Spot 1', type: 'Otočná hlava spot', channels: 16, universe: 1, address: 1 },
    { id: 2, name: 'Spot 2', type: 'Otočná hlava spot', channels: 16, universe: 1, address: 17 },
    { id: 3, name: 'Wash 1', type: 'Otočná hlava wash', channels: 14, universe: 1, address: 101 },
    { id: 4, name: 'Wash 2', type: 'Otočná hlava wash', channels: 14, universe: 1, address: 110 },
    { id: 5, name: 'PAR 1', type: 'LED PAR', channels: 7, universe: 2, address: 1 },
    { id: 6, name: 'PAR 2', type: 'LED PAR', channels: 7, universe: 2, address: 8 },
    { id: 7, name: 'Strobo', type: 'Stroboskop', channels: 2, universe: 2, address: 50 },
  ]
}

function loadFixtures() {
  try {
    const text = localStorage.getItem(STORAGE_KEY)
    if (!text) return demoFixtures()
    const data = JSON.parse(text)
    return Array.isArray(data) ? data : demoFixtures()
  } catch {
    return demoFixtures()
  }
}

export function lastChannel(fixture) {
  return fixture.address + fixture.channels - 1
}

export function rangesOverlap(a, b) {
  return a.address <= lastChannel(b) && b.address <= lastChannel(a)
}

export const useFixturesStore = defineStore('fixtures', () => {
  const fixtures = ref(loadFixtures())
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

  const usedUniverses = computed(
    () => universeSummary.value.filter((row) => row.fixtures > 0).length,
  )

  const selectedFixtures = computed(() =>
    fixtures.value
      .filter((fixture) => fixture.universe === selectedUniverse.value)
      .sort((a, b) => a.address - b.address),
  )

  const selectedConflicts = computed(() =>
    conflicts.value.filter((item) => item.universe === selectedUniverse.value),
  )

  const selectedChannels = computed(() =>
    selectedFixtures.value.reduce((sum, fixture) => sum + fixture.channels, 0),
  )

  function nextId() {
    return fixtures.value.reduce((max, fixture) => Math.max(max, fixture.id), 0) + 1
  }

  function addFixture(data) {
    fixtures.value.push({ id: nextId(), ...data })
  }

  function updateFixture(id, data) {
    const fixture = fixtures.value.find((item) => item.id === id)
    if (fixture) Object.assign(fixture, data)
  }

  function removeFixture(id) {
    fixtures.value = fixtures.value.filter((fixture) => fixture.id !== id)
  }

  function resetDemo() {
    fixtures.value = demoFixtures()
    selectedUniverse.value = 1
  }

  watch(
    fixtures,
    (value) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      } catch {}
    },
    { deep: true },
  )

  return {
    fixtures,
    selectedUniverse,
    fixtureCount,
    channelCount,
    conflicts,
    conflictIds,
    universeSummary,
    usedUniverses,
    selectedFixtures,
    selectedConflicts,
    selectedChannels,
    addFixture,
    updateFixture,
    removeFixture,
    resetDemo,
  }
})
