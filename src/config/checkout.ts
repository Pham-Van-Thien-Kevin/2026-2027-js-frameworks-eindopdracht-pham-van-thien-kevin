import type { CheckoutField, CheckoutForm } from '@/types/checkout'

export const CHECKOUT_FIELDS: CheckoutField[] = [
  {
    name: 'name',
    label: 'Full name',
    type: 'text',
    autocomplete: 'name',
    requiredMessage: 'Enter your full name.',
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    autocomplete: 'email',
    requiredMessage: 'Enter your email address.',
  },
  {
    name: 'address',
    label: 'Street and number',
    type: 'text',
    autocomplete: 'street-address',
    requiredMessage: 'Enter your street and house number.',
  },
  {
    name: 'postalCode',
    label: 'Postal code',
    type: 'text',
    autocomplete: 'postal-code',
    inputmode: 'numeric',
    requiredMessage: 'Enter your postal code.',
  },
  {
    name: 'city',
    label: 'City',
    type: 'text',
    autocomplete: 'address-level2',
    requiredMessage: 'Enter your city.',
  },
]

export const EMPTY_CHECKOUT_FORM: CheckoutForm = {
  name: '',
  email: '',
  address: '',
  postalCode: '',
  city: '',
}

export const MIN_NAME_LENGTH = 2
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const POSTAL_CODE_PATTERN = /^\d{4}$/
