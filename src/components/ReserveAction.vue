<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  available: boolean
  summary: string[]
  total: string
}>()

const isConfirmed = ref(false)

const summaryText = computed(() => props.summary.join(', '))

watch(summaryText, () => {
  isConfirmed.value = false
})

function confirm() {
  isConfirmed.value = true
}
</script>

<template>
  <div class="reserve">
    <p v-if="!available" class="reserve__unavailable label">Currently unavailable</p>
    <button type="button" class="button reserve__button" :disabled="!available" @click="confirm">
      Reserve this configuration
    </button>
    <div class="reserve__status" role="status">
      <div v-if="isConfirmed" class="reserve__confirmation">
        <p class="reserve__title label">Configuration reserved</p>
        <p>{{ summaryText }}</p>
        <p class="reserve__total">Total {{ total }}</p>
        <p class="reserve__note">
          This is a demo: nothing has been ordered or charged.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.reserve {
  display: grid;
  gap: var(--space-3);
}

.reserve__button {
  width: 100%;
  padding-block: var(--space-4);
}

.reserve__unavailable {
  color: var(--muted);
}

.reserve__confirmation {
  display: grid;
  gap: var(--space-2);
  padding: var(--space-4);
  border: 1px solid var(--accent);
  animation: reserve-in var(--duration) var(--ease);
}

.reserve__title {
  color: var(--accent);
}

.reserve__total {
  font-weight: var(--weight-medium);
}

.reserve__note {
  font-size: var(--text-sm);
  color: var(--muted);
}

@keyframes reserve-in {
  from {
    opacity: 0;
    transform: translateY(var(--space-2));
  }
  to {
    opacity: 1;
    transform: none;
  }
}
</style>
