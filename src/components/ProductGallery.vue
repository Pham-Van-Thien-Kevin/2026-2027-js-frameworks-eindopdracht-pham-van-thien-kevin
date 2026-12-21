<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import ImageFrame from '@/components/ImageFrame.vue'
import { IMAGE_RATIO } from '@/config/images'
import type { GalleryImage } from '@/types/ui'

const props = defineProps<{
  images: GalleryImage[]
  glow?: string
}>()

const activeIndex = ref(0)
const failedSources = ref<string[]>([])

const visibleImages = computed(() =>
  props.images.filter((image) => !image.src || !failedSources.value.includes(image.src)),
)

const activeImage = computed(() => visibleImages.value[activeIndex.value] ?? visibleImages.value[0])
const activeSrc = computed(() => activeImage.value?.src ?? null)
const activeAlt = computed(() => activeImage.value?.alt ?? '')

const thumbnails = computed(() =>
  visibleImages.value.map((image, index) => ({
    key: image.src ?? image.alt,
    src: image.src,
    label: `Show ${image.alt}`,
    active: index === activeIndex.value,
  })),
)

const hasThumbnails = computed(() => thumbnails.value.length > 1)
const stageStyle = computed(() => (props.glow ? { '--glow': props.glow } : {}))

watch(
  () => props.images,
  () => {
    activeIndex.value = 0
  },
)

function select(index: number) {
  activeIndex.value = index
}

function hideThumbnail(src: string | null) {
  if (src) {
    failedSources.value = [...failedSources.value, src]
  }
}
</script>

<template>
  <div class="gallery">
    <div class="gallery__stage" :style="stageStyle">
      <ImageFrame
        :src="activeSrc"
        :alt="activeAlt"
        :ratio="IMAGE_RATIO.podium"
        fit="contain"
        priority
      />
    </div>
    <ul v-if="hasThumbnails" class="gallery__thumbs">
      <li v-for="(thumbnail, index) in thumbnails" :key="thumbnail.key">
        <button
          type="button"
          class="gallery__thumb"
          :class="{ 'gallery__thumb--active': thumbnail.active }"
          :aria-label="thumbnail.label"
          :aria-pressed="thumbnail.active"
          @click="select(index)"
        >
          <ImageFrame
            :src="thumbnail.src"
            alt=""
            :ratio="IMAGE_RATIO.square"
            @error="hideThumbnail(thumbnail.src)"
          />
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.gallery {
  display: grid;
  gap: var(--space-3);
}

.gallery__stage {
  --glow: transparent;
  box-shadow: 0 var(--space-5) var(--space-7) calc(-1 * var(--space-5))
    color-mix(in srgb, var(--glow) 45%, transparent);
  transition: box-shadow var(--duration-slow) var(--ease);
}

.gallery__thumbs {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: var(--space-2);
}

.gallery__thumb {
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid transparent;
  background: none;
  cursor: pointer;
  opacity: var(--opacity-muted);
  transition:
    opacity var(--duration) var(--ease),
    border-color var(--duration) var(--ease);
}

.gallery__thumb:hover,
.gallery__thumb--active {
  opacity: 1;
}

.gallery__thumb--active {
  border-color: var(--accent);
}
</style>
