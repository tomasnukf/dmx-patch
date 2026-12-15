<script setup>
defineProps({
  title: { type: String, required: true },
})
</script>

<template>
  <section class="card">
    <h2>{{ title }}</h2>
    <slot />
  </section>
</template>

<style scoped>
.card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 16px;
}

h2 {
  font-size: 1.05rem;
  margin-bottom: 12px;
}
</style>
