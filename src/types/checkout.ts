export type CheckoutFieldName = 'name' | 'email' | 'address' | 'postalCode' | 'city'

export type CheckoutForm = Record<CheckoutFieldName, string>

export type CheckoutErrors = Partial<Record<CheckoutFieldName, string>>

export interface CheckoutField {
  name: CheckoutFieldName
  label: string
  type: 'text' | 'email'
  autocomplete: string
  inputmode?: 'numeric'
  requiredMessage: string
}
