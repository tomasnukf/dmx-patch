<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useFixturesStore } from './stores/fixtures'

const store = useFixturesStore()
</script>

<template>
  <header class="header">
    <div class="header-inner">
      <RouterLink :to="{ name: 'overview' }" class="brand">
        <span class="brand-dot" aria-hidden="true"></span>
        DMX Patch
      </RouterLink>
      <nav aria-label="Hlavná navigácia">
        <RouterLink :to="{ name: 'overview' }">Prehľad</RouterLink>
        <RouterLink :to="{ name: 'fixtures' }">Svetlá</RouterLink>
        <RouterLink :to="{ name: 'patch' }">DMX patch</RouterLink>
      </nav>
      <span class="header-count">{{ store.fixtureCount }} svetiel</span>
    </div>
  </header>

  <main class="main">
    <RouterView />
  </main>

  <footer class="footer">DMX Patch · Vue 3, Vue Router, Pinia</footer>
</template>
