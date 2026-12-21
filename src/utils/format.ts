import { LOCALE, SITE_NAME } from '@/config/site'

const CENTS_DIGITS = 2

export function formatPrice(amount: number, currency: string): string {
  const fractionDigits = Number.isInteger(amount) ? 0 : CENTS_DIGITS

  return new Intl.NumberFormat(LOCALE, {
    style: 'currency',
    currency,
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amount)
}

export function formatNumber(value: number, fractionDigits = 0): string {
  return new Intl.NumberFormat(LOCALE, {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value)
}

export function formatPriceDelta(amount: number, currency: string): string {
  return amount === 0 ? 'Included' : `+${formatPrice(amount, currency)}`
}

export function pluralize(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`
}

export function toKebabCase(value: string): string {
  return value.trim().toLowerCase().split(/\s+/).join('-')
}

export function formatSpecLabel(key: string): string {
  const words = key.replace(/([A-Z])/g, ' $1').toLowerCase()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

export function formatList(items: string[]): string {
  return new Intl.ListFormat(LOCALE, { type: 'conjunction' }).format(items)
}

export function formatPageTitle(title?: string): string {
  return title ? `${title} | ${SITE_NAME}` : SITE_NAME
}
