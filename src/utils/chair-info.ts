import type { Chair } from '@/types/chair'
import type { InfoItem, StatItem } from '@/types/ui'
import { formatNumber, formatPrice, pluralize } from '@/utils/format'

const RATING_DIGITS = 1

const PAYMENT_LABELS: Record<string, string> = {
  card: 'Credit or debit card',
  bancontact: 'Bancontact',
  paypal: 'PayPal',
}

function shippingLines(chair: Chair): string[] {
  const { cost, days, assemblyRequired } = chair.shipping
  const costLine = cost === 0 ? 'Free shipping' : `Shipping ${formatPrice(cost, chair.currency)}`

  return [
    `${costLine}, delivered within ${pluralize(days, 'working day', 'working days')}.`,
    assemblyRequired
      ? 'Delivered flat-packed, light assembly required.'
      : 'Delivered fully assembled.',
  ]
}

function returnLines(chair: Chair): string[] {
  const { days, freeReturns, returnShippingCost } = chair.returnPolicy
  const costLine = freeReturns
    ? 'Returns are free of charge.'
    : `Return shipping costs ${formatPrice(returnShippingCost, chair.currency)}.`

  return [`Return within ${pluralize(days, 'day', 'days')} of delivery.`, costLine]
}

function warrantyLines(chair: Chair): string[] {
  const { years, frameYears } = chair.warranty

  return [
    `${pluralize(years, 'year', 'years')} warranty on the complete chair.`,
    `${pluralize(frameYears, 'year', 'years')} warranty on the frame.`,
  ]
}

function paymentLines(chair: Chair): string[] {
  return chair.paymentOptions.map((option) => PAYMENT_LABELS[option] ?? option)
}

export function getChairInfoItems(chair: Chair): InfoItem[] {
  return [
    { title: 'Shipping', lines: shippingLines(chair) },
    { title: 'Returns', lines: returnLines(chair) },
    { title: 'Warranty', lines: warrantyLines(chair) },
    { title: 'Payment options', lines: paymentLines(chair) },
  ]
}

export function getChairStats(chair: Chair): StatItem[] {
  const stats: StatItem[] = [
    { label: 'Starting price', value: formatPrice(chair.basePrice, chair.currency) },
  ]
  const recline = chair.specifications.recline
  const loads = chair.sizeFit.map((size) => size.maxLoadKg)

  if (recline) {
    stats.push({ label: 'Recline', value: recline })
  }
  if (loads.length > 0) {
    stats.push({ label: 'Maximum load', value: `${Math.max(...loads)} kg` })
  }
  return stats
}

export function getCollectionStats(chairs: Chair[]): StatItem[] {
  if (chairs.length === 0) {
    return []
  }
  const reviews = chairs.reduce((sum, chair) => sum + chair.reviewCount, 0)
  const ratingTotal = chairs.reduce((sum, chair) => sum + chair.rating, 0)
  const frameYears = Math.max(...chairs.map((chair) => chair.warranty.frameYears))

  return [
    { label: 'Chairs in the collection', value: formatNumber(chairs.length) },
    {
      label: `Average rating from ${formatNumber(reviews)} reviews`,
      value: `${formatNumber(ratingTotal / chairs.length, RATING_DIGITS)} / 5`,
    },
    { label: 'Longest frame warranty', value: pluralize(frameYears, 'year', 'years') },
  ]
}
