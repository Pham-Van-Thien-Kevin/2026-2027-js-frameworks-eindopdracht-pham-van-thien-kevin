<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  available: boolean
}>()

const emit = defineEmits<{
  add: []
}>()

const isAdded = ref(false)

function onAdd() {
  isAdded.value = true
  emit('add')
}
</script>

<template>
  <div class="add-to-cart">
    <p v-if="!available" class="add-to-cart__unavailable label">Currently unavailable</p>
    <button
      type="button"
      class="button add-to-cart__button"
      :disabled="!available"
      @click="onAdd"
    >
      Add to cart
    </button>
    <p class="add-to-cart__status" role="status">
      <template v-if="isAdded">Added to your cart.</template>
    </p>
  </div>
</template>

<style scoped>
.add-to-cart {
  display: grid;
  gap: var(--space-3);
}

.add-to-cart__button {
  width: 100%;
  padding-block: var(--space-4);
}

.add-to-cart__unavailable,
.add-to-cart__status {
  color: var(--muted);
}

.add-to-cart__status {
  font-size: var(--text-sm);
}
</style>
