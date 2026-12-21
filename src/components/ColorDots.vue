<script setup lang="ts">
import { computed } from 'vue'
import { hasStock } from '@/composables/useChairs'
import type { ColorScheme } from '@/types/chair'
import { pluralize } from '@/utils/format'

const props = defineProps<{
  schemes: ColorScheme[]
}>()

const dots = computed(() =>
  props.schemes.map((scheme) => ({
    name: scheme.name,
    available: hasStock(scheme),
    style: { '--swatch-main': scheme.main, '--swatch-accent': scheme.accent },
  })),
)

const countLabel = computed(() => pluralize(props.schemes.length, 'color', 'colors'))
</script>

<template>
  <div class="color-dots">
    <ul class="color-dots__list" aria-hidden="true">
      <li
        v-for="dot in dots"
        :key="dot.name"
        class="color-dots__dot color-chip"
        :class="{ 'color-dots__dot--sold-out': !dot.available }"
        :style="dot.style"
      ></li>
    </ul>
    <span class="color-dots__count">{{ countLabel }}</span>
  </div>
</template>

<style scoped>
.color-dots {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-size: var(--text-sm);
  color: var(--muted);
}

.color-dots__list {
  display: flex;
  gap: var(--space-2);
}

.color-dots__dot {
  width: var(--space-3);
  height: var(--space-3);
}

.color-dots__dot--sold-out {
  opacity: var(--opacity-disabled);
}
</style>
