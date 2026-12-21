<script setup lang="ts">
import { computed } from 'vue'
import ImageFrame from '@/components/ImageFrame.vue'
import { getChairHeroUrl, getChairRoute } from '@/composables/useChairs'
import { CARD_IMAGE_POSITION, IMAGE_RATIO } from '@/config/images'
import { CONFIGURE_HASH } from '@/config/site'
import type { Chair } from '@/types/chair'
import type { NavLink } from '@/types/ui'
import { formatPrice } from '@/utils/format'

const props = defineProps<{
  links: NavLink[]
  chairs: Chair[]
}>()

const emit = defineEmits<{
  navigate: []
}>()

const items = computed(() =>
  props.chairs.map((chair) => ({
    id: chair.id,
    name: chair.name,
    priceLabel: `From ${formatPrice(chair.basePrice, chair.currency)}`,
    imageSrc: getChairHeroUrl(chair),
    configureRoute: getChairRoute(chair, CONFIGURE_HASH),
    discoverRoute: getChairRoute(chair),
  })),
)

function onNavigate() {
  emit('navigate')
}
</script>

<template>
  <div class="menu">
    <div class="menu__inner container">
      <nav class="menu__nav" aria-label="Main">
        <ul class="menu__nav-list">
          <li v-for="link in links" :key="link.label">
            <RouterLink :to="link.to" class="menu__nav-link" @click="onNavigate">
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="menu__flagships">
        <div class="menu__intro">
          <p class="menu__title label">Flagships</p>
          <p class="menu__text">Our most considered chairs, each one ready to configure.</p>
        </div>
        <ul class="menu__list">
          <li v-for="item in items" :key="item.id" class="menu__item">
            <ImageFrame
              class="menu__image"
              :src="item.imageSrc"
              alt=""
              :ratio="IMAGE_RATIO.card"
              :position="CARD_IMAGE_POSITION"
            />
            <p class="menu__name">{{ item.name }}</p>
            <p class="menu__price">{{ item.priceLabel }}</p>
            <div class="menu__links">
              <RouterLink :to="item.configureRoute" class="menu__link" @click="onNavigate">
                Configure<span class="visually-hidden"> the {{ item.name }}</span>
              </RouterLink>
              <RouterLink :to="item.discoverRoute" class="menu__link" @click="onNavigate">
                Discover<span class="visually-hidden"> the {{ item.name }}</span>
              </RouterLink>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.menu {
  max-height: var(--menu-max-height);
  overflow-y: auto;
  border-bottom: var(--border);
  background-color: var(--bg);
}

.menu__inner {
  display: grid;
  gap: var(--space-5);
  padding-block: var(--space-5) var(--space-6);
}

.menu__nav {
  padding-bottom: var(--space-4);
  border-bottom: var(--border);
}

.menu__nav-list {
  display: grid;
  gap: var(--space-2);
}

.menu__nav-link {
  font-size: var(--text-xl);
  font-weight: var(--weight-light);
  line-height: var(--leading-tight);
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease);
}

.menu__nav-link:hover {
  color: var(--accent);
}

.menu__flagships {
  display: grid;
  gap: var(--space-4);
}

.menu__intro {
  display: grid;
  gap: var(--space-1);
}

.menu__title {
  color: var(--accent);
}

.menu__text {
  font-size: var(--text-sm);
  color: var(--muted);
}

.menu__list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(var(--tile-min), 1fr));
  gap: var(--space-5) var(--space-4);
}

.menu__item {
  display: grid;
  justify-items: center;
  align-content: start;
  gap: var(--space-1);
  text-align: center;
}

.menu__image {
  width: 100%;
}

.menu__name {
  margin-top: var(--space-2);
}

.menu__price {
  font-size: var(--text-sm);
  color: var(--muted);
}

.menu__links {
  display: flex;
  gap: var(--space-3);
  font-size: var(--text-sm);
}

.menu__link {
  color: var(--muted);
  text-underline-offset: 0.3em;
  transition: color var(--duration-fast) var(--ease);
}

.menu__link:hover {
  color: var(--accent);
}

@media (min-width: 64rem) {
  .menu__inner {
    grid-template-columns: 1fr 3fr;
    gap: var(--space-6);
  }

  .menu__nav {
    padding-right: var(--space-5);
    padding-bottom: 0;
    border-right: var(--border);
    border-bottom: 0;
  }
}
</style>
