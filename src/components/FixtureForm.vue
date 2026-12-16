<script setup>
import { reactive, ref, watch } from 'vue'
import { UNIVERSE_SIZE } from '../stores/fixtures'
import UniverseSelect from './UniverseSelect.vue'

const props = defineProps({
  fixture: { type: Object, default: null },
})

const emit = defineEmits(['save', 'cancel'])

const form = reactive({ name: '', type: '', channels: 1, universe: 1, address: 1 })
const error = ref('')

function fill(fixture) {
  if (fixture) {
    form.name = fixture.name
    form.type = fixture.type
    form.channels = fixture.channels
    form.universe = fixture.universe
    form.address = fixture.address
  } else {
    form.name = ''
    form.type = ''
  }
  error.value = ''
}

watch(() => props.fixture, fill)

function submit() {
  const name = form.name.trim()
  const channels = Number(form.channels)
  const address = Number(form.address)

  if (!name) {
    error.value = 'Zadaj názov svetla.'
    return
  }
  if (!Number.isInteger(channels) || channels < 1) {
    error.value = 'Počet kanálov musí byť celé číslo od 1.'
    return
  }
  if (!Number.isInteger(address) || address < 1 || address > UNIVERSE_SIZE) {
    error.value = `Adresa musí byť od 1 do ${UNIVERSE_SIZE}.`
    return
  }
  if (address + channels - 1 > UNIVERSE_SIZE) {
    error.value = `Svetlo sa nezmestí do univerza, posledný kanál by bol ${address + channels - 1}.`
    return
  }

  emit('save', { name, type: form.type.trim(), channels, universe: form.universe, address })

  if (!props.fixture) {
    error.value = ''
    form.name = ''
    form.address = Math.min(address + channels, UNIVERSE_SIZE)
  }
}
</script>

<template>
  <form novalidate @submit.prevent="submit">
    <div class="grid">
      <label class="field">
        <span>Názov</span>
        <input v-model="form.name" type="text" placeholder="napr. Spot 3" />
      </label>
      <label class="field">
        <span>Typ</span>
        <input v-model="form.type" type="text" placeholder="napr. LED PAR" />
      </label>
      <label class="field">
        <span>Počet kanálov</span>
        <input v-model.number="form.channels" type="number" min="1" />
      </label>
      <UniverseSelect v-model="form.universe" />
      <label class="field">
        <span>Štartovacia adresa</span>
        <input v-model.number="form.address" type="number" min="1" :max="UNIVERSE_SIZE" />
      </label>
    </div>
    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <div class="buttons">
      <button type="submit" class="primary">
        {{ fixture ? 'Uložiť zmeny' : 'Pridať svetlo' }}
      </button>
      <button v-if="fixture" type="button" @click="emit('cancel')">Zrušiť</button>
    </div>
  </form>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 14px;
  margin-bottom: 14px;
}

.error {
  color: var(--danger);
  margin-bottom: 14px;
}

.buttons {
  display: flex;
  gap: 8px;
}
</style>
