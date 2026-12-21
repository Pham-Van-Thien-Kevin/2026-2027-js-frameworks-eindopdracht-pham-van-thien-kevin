<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useChairs } from '@/composables/useChairs'

const route = useRoute()
const router = useRouter()
const { getChairById } = useChairs()

const chairId = computed(() => String(route.params.id))
const chair = computed(() => getChairById(chairId.value))

watch(
  chairId,
  () => {
    if (!chair.value) {
      router.replace({
        name: 'not-found',
        params: { pathMatch: route.path.substring(1).split('/') },
        query: route.query,
        hash: route.hash,
      })
    }
  },
  { immediate: true },
)
</script>

<template>
  <article v-if="chair">
    <p>{{ chair.brand }}</p>
    <h1>{{ chair.name }}</h1>
    <p>{{ chair.tagline }}</p>
  </article>
</template>
