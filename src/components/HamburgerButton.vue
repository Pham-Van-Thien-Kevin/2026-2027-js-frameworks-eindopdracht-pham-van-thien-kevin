<script setup lang="ts">
import { useTemplateRef } from 'vue'

defineProps<{
  open: boolean
  controls: string
}>()

const emit = defineEmits<{
  toggle: []
}>()

const button = useTemplateRef<HTMLButtonElement>('button')

function onToggle() {
  emit('toggle')
}

function focus() {
  button.value?.focus()
}

defineExpose({ focus })
</script>

<template>
  <button
    ref="button"
    type="button"
    class="icon-button"
    aria-label="Menu"
    :aria-expanded="open"
    :aria-controls="controls"
    @click="onToggle"
  >
    <svg class="icon-button__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path v-if="open" d="M6 6l12 12M18 6L6 18" />
      <path v-else d="M4 9h16M4 15h16" />
    </svg>
  </button>
</template>
