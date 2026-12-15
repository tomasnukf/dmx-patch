<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="header">
    <div class="header-inner">
      <span class="title">DMX Patch</span>
      <nav aria-label="Hlavná navigácia">
        <RouterLink :to="{ name: 'overview' }">Prehľad</RouterLink>
        <RouterLink :to="{ name: 'fixtures' }">Svetlá</RouterLink>
        <RouterLink :to="{ name: 'patch' }">DMX patch</RouterLink>
      </nav>
    </div>
  </header>

  <main class="main">
    <RouterView />
  </main>
</template>
