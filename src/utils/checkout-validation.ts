import {
  CHECKOUT_FIELDS,
  EMAIL_PATTERN,
  MIN_NAME_LENGTH,
  POSTAL_CODE_PATTERN,
} from '@/config/checkout'
import type { CheckoutErrors, CheckoutForm } from '@/types/checkout'

export function trimCheckoutForm(form: CheckoutForm): CheckoutForm {
  const trimmed = { ...form }
  for (const field of CHECKOUT_FIELDS) {
    trimmed[field.name] = form[field.name].trim()
  }
  return trimmed
}

export function validateCheckout(form: CheckoutForm): CheckoutErrors {
  const errors: CheckoutErrors = {}

  for (const field of CHECKOUT_FIELDS) {
    if (form[field.name] === '') {
      errors[field.name] = field.requiredMessage
    }
  }

  if (!errors.name && form.name.length < MIN_NAME_LENGTH) {
    errors.name = `Your name needs at least ${MIN_NAME_LENGTH} characters.`
  }
  if (!errors.email && !EMAIL_PATTERN.test(form.email)) {
    errors.email = 'Enter an email address like name@example.com.'
  }
  if (!errors.postalCode && !POSTAL_CODE_PATTERN.test(form.postalCode)) {
    errors.postalCode = 'A Belgian postal code has 4 digits, like 8500.'
  }

  return errors
}
