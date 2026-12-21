<script setup lang="ts">
import { computed, useId } from 'vue'

const model = defineModel<string>({ required: true })

const props = defineProps<{
  label: string
  type: 'text' | 'email'
  autocomplete: string
  inputmode?: 'numeric'
  error?: string
}>()

const inputId = useId()
const errorId = `${inputId}-error`

const hasError = computed(() => Boolean(props.error))
const describedBy = computed(() => (hasError.value ? errorId : undefined))
</script>

<template>
  <div class="field">
    <label :for="inputId" class="field__label label">{{ label }}</label>
    <input
      :id="inputId"
      v-model="model"
      class="field__input"
      :class="{ 'field__input--invalid': hasError }"
      :type="type"
      :autocomplete="autocomplete"
      :inputmode="inputmode"
      required
      :aria-invalid="hasError"
      :aria-describedby="describedBy"
    />
    <p v-if="hasError" :id="errorId" class="field__error">{{ error }}</p>
  </div>
</template>

<style scoped>
.field {
  display: grid;
  gap: var(--space-2);
}

.field__label {
  color: var(--muted);
}

.field__input {
  width: 100%;
  min-height: var(--tap-size);
  padding: var(--space-2) 0;
  border: 0;
  border-bottom: var(--border);
  border-radius: 0;
  background-color: transparent;
  color: var(--text);
  transition: border-color var(--duration-fast) var(--ease);
}

.field__input:hover,
.field__input:focus {
  border-color: var(--accent);
}

.field__input--invalid,
.field__input--invalid:hover,
.field__input--invalid:focus {
  border-color: var(--error);
}

.field__error {
  font-size: var(--text-sm);
  color: var(--error);
}
</style>
