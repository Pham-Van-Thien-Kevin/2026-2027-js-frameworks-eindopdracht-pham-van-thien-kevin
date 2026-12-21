<script setup lang="ts">
import { computed, nextTick, reactive, ref, useTemplateRef } from 'vue'
import FormField from '@/components/FormField.vue'
import { CHECKOUT_FIELDS, EMPTY_CHECKOUT_FORM } from '@/config/checkout'
import type { CheckoutErrors, CheckoutForm } from '@/types/checkout'
import { trimCheckoutForm, validateCheckout } from '@/utils/checkout-validation'

const emit = defineEmits<{
  submit: [form: CheckoutForm]
}>()

const form = reactive<CheckoutForm>({ ...EMPTY_CHECKOUT_FORM })
const hasTriedSubmit = ref(false)
const formElement = useTemplateRef<HTMLFormElement>('formElement')

const errors = computed<CheckoutErrors>(() =>
  hasTriedSubmit.value ? validateCheckout(trimCheckoutForm(form)) : {},
)
const hasErrors = computed(() => Object.keys(errors.value).length > 0)

async function focusFirstInvalidField() {
  await nextTick()
  formElement.value?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus()
}

function onSubmit() {
  hasTriedSubmit.value = true
  Object.assign(form, trimCheckoutForm(form))

  if (hasErrors.value) {
    focusFirstInvalidField()
    return
  }
  emit('submit', { ...form })
}
</script>

<template>
  <form ref="formElement" class="checkout-form" novalidate @submit.prevent="onSubmit">
    <FormField
      v-for="field in CHECKOUT_FIELDS"
      :key="field.name"
      v-model="form[field.name]"
      :label="field.label"
      :type="field.type"
      :autocomplete="field.autocomplete"
      :inputmode="field.inputmode"
      :error="errors[field.name]"
    />
    <button type="submit" class="button button--solid checkout-form__submit">Place order</button>
  </form>
</template>

<style scoped>
.checkout-form {
  display: grid;
  gap: var(--space-4);
}

.checkout-form__submit {
  justify-self: start;
  margin-top: var(--space-3);
}
</style>
