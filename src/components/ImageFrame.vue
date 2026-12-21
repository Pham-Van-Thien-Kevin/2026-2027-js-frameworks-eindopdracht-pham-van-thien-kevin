<script setup lang="ts">
import { computed, ref, watch, type ImgHTMLAttributes } from 'vue'

const props = withDefaults(
  defineProps<{
    src: string | null
    alt: string
    ratio: string
    priority?: boolean
    fit?: 'cover' | 'contain'
    position?: string
  }>(),
  { priority: false, fit: 'cover', position: 'center' },
)

const emit = defineEmits<{
  error: []
}>()

const hasError = ref(false)

const loadingAttributes = computed<ImgHTMLAttributes>(() =>
  props.priority
    ? { loading: 'eager', fetchpriority: 'high' }
    : { loading: 'lazy', decoding: 'async' },
)

const visibleSrc = computed(() => (hasError.value ? null : props.src))

const imageStyle = computed(() => ({ objectFit: props.fit, objectPosition: props.position }))

watch(
  () => props.src,
  () => {
    hasError.value = false
  },
)

function onError() {
  hasError.value = true
  emit('error')
}
</script>

<template>
  <div class="frame" :style="{ aspectRatio: ratio }">
    <img
      v-if="visibleSrc"
      class="frame__image"
      :src="visibleSrc"
      :alt="alt"
      v-bind="loadingAttributes"
      :style="imageStyle"
      @error="onError"
    />
    <div v-else class="frame__placeholder" role="img" :aria-label="alt"></div>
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
  background: linear-gradient(
    160deg,
    var(--surface),
    color-mix(in srgb, var(--surface) 90%, var(--text))
  );
}
</style>
