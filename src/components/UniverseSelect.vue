<script setup>
import { UNIVERSES } from '../stores/fixtures'

const universe = defineModel({ type: Number, required: true })

defineProps({
  label: { type: String, default: 'Univerzum' },
})
</script>

<template>
  <label class="field">
    <span>{{ label }}</span>
    <select v-model.number="universe">
      <option v-for="item in UNIVERSES" :key="item" :value="item">Univerzum {{ item }}</option>
    </select>
  </label>
</template>
