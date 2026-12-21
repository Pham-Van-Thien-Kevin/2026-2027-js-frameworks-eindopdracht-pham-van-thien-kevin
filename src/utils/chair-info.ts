import type { Chair } from '@/types/chair'
import type { InfoItem } from '@/types/ui'
import { formatPrice, pluralize } from '@/utils/format'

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
    assemblyRequired ? 'Delivered flat-packed, light assembly required.' : 'Delivered fully assembled.',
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
