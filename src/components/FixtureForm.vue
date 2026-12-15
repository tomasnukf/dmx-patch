<script setup>
import { reactive, ref } from 'vue'
import { UNIVERSE_SIZE } from '../stores/fixtures'
import UniverseSelect from './UniverseSelect.vue'

const emit = defineEmits(['add'])

const form = reactive({ name: '', type: '', channels: 1, universe: 1, address: 1 })
const error = ref('')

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

  emit('add', { name, type: form.type.trim(), channels, universe: form.universe, address })

  error.value = ''
  form.name = ''
  form.address = address + channels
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
    <button type="submit" class="primary">Pridať svetlo</button>
  </form>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 12px;
  margin-bottom: 12px;
}

.error {
  color: var(--danger);
  margin-bottom: 12px;
}
</style>
