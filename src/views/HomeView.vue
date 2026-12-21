<script setup lang="ts">
import { getChairSlug, useChairs } from '@/composables/useChairs'

const { getChairs } = useChairs()
const chairs = getChairs()
</script>

<template>
  <section>
    <h1>The collection</h1>
    <ul>
      <li v-for="chair in chairs" :key="chair.id">
        <RouterLink :to="{ name: 'chair-detail', params: { id: getChairSlug(chair.id) } }">
          View {{ chair.name }}
        </RouterLink>
      </li>
    </ul>
  </section>
</template>
