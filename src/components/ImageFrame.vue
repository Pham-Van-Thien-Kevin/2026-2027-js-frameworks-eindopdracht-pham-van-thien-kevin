<script setup lang="ts">
import { computed, ref, watch, type ImgHTMLAttributes } from 'vue'

const props = withDefaults(
  defineProps<{
    src: string
    alt: string
    ratio: string
    priority?: boolean
    fit?: 'cover' | 'contain'
    position?: string
  }>(),
  { priority: false, fit: 'cover', position: 'center' },
)

const hasError = ref(false)

const loadingAttributes = computed<ImgHTMLAttributes>(() =>
  props.priority
    ? { loading: 'eager', fetchpriority: 'high' }
    : { loading: 'lazy', decoding: 'async' },
)

const imageStyle = computed(() => ({ objectFit: props.fit, objectPosition: props.position }))

watch(
  () => props.src,
  () => {
    hasError.value = false
  },
)

function onError() {
  hasError.value = true
}
</script>

<template>
  <div class="frame" :style="{ aspectRatio: ratio }">
    <div v-if="hasError" class="frame__placeholder" role="img" :aria-label="alt"></div>
    <img
      v-else
      class="frame__image"
      :src="src"
      :alt="alt"
      v-bind="loadingAttributes"
      :style="imageStyle"
      @error="onError"
    />
  </div>
</template>

<style scoped>
.frame {
  position: relative;
  overflow: hidden;
  background-color: var(--surface);
}

.frame__image,
.frame__placeholder {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.frame__placeholder {
  background:
    radial-gradient(ellipse at 35% 40%, var(--surface), transparent 70%),
    linear-gradient(160deg, var(--surface), var(--bg));
}
</style>
