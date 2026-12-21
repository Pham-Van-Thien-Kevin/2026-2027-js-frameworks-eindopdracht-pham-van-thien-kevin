import { computed, ref, watch, type Ref } from 'vue'
import { hasStock } from '@/composables/useChairs'
import type { Chair } from '@/types/chair'
import type { PriceBreakdown, PriceLine, SelectOption } from '@/types/ui'

export function useConfigurator(chair: Readonly<Ref<Chair | undefined>>) {
  const selectedColor = ref<string | null>(null)
  const selectedUpholstery = ref<string | null>(null)
  const selectedSize = ref<string | null>(null)
  const selectedExtras = ref<string[]>([])

  const colorScheme = computed(() =>
    chair.value?.colorSchemes.find((scheme) => scheme.name === selectedColor.value),
  )
  const upholstery = computed(() =>
    chair.value?.upholstery.find((option) => option.material === selectedUpholstery.value),
  )
  const size = computed(() =>
    chair.value?.sizeFit.find((option) => option.size === selectedSize.value),
  )
  const extras = computed(
    () => chair.value?.extras.filter((extra) => selectedExtras.value.includes(extra.name)) ?? [],
  )

  const upholsteryOptions = computed<SelectOption[]>(
    () =>
      chair.value?.upholstery.map((option) => ({
        value: option.material,
        label: option.material,
        priceDelta: option.priceDelta,
        disabled: !hasStock(option),
      })) ?? [],
  )

  const sizeOptions = computed<SelectOption[]>(
    () =>
      chair.value?.sizeFit.map((option) => ({
        value: option.size,
        label: option.size,
        detail: `${option.userHeightCm} cm, up to ${option.maxLoadKg} kg`,
        priceDelta: option.priceDelta,
        disabled: false,
      })) ?? [],
  )

  const breakdown = computed<PriceBreakdown | null>(() => {
    if (!chair.value) {
      return null
    }

    const lines: PriceLine[] = []
    if (upholstery.value) {
      lines.push({ label: upholstery.value.material, amount: upholstery.value.priceDelta })
    }
    if (size.value) {
      lines.push({ label: `Size ${size.value.size}`, amount: size.value.priceDelta })
    }
    for (const extra of extras.value) {
      lines.push({ label: extra.name, amount: extra.price })
    }
    const total = lines.reduce((sum, line) => sum + line.amount, chair.value.basePrice)

    return {
      currency: chair.value.currency,
      basePrice: chair.value.basePrice,
      lines,
      total,
      shippingCost: chair.value.shipping.cost,
      shippingDays: chair.value.shipping.days,
    }
  })

  const summary = computed(() => {
    const items: string[] = []
    if (colorScheme.value) {
      items.push(colorScheme.value.name)
    }
    for (const line of breakdown.value?.lines ?? []) {
      items.push(line.label)
    }
    return items
  })

  function toggleExtra(name: string) {
    const extra = chair.value?.extras.find((option) => option.name === name)
    if (!extra || !hasStock(extra)) {
      return
    }

    selectedExtras.value = selectedExtras.value.includes(name)
      ? selectedExtras.value.filter((selected) => selected !== name)
      : [...selectedExtras.value, name]
  }

  function reset() {
    const current = chair.value
    selectedColor.value = current?.colorSchemes.find(hasStock)?.name ?? null
    selectedUpholstery.value = current?.upholstery.find(hasStock)?.material ?? null
    selectedSize.value = current?.sizeFit[0]?.size ?? null
    selectedExtras.value = []
  }

  watch(() => chair.value?.id, reset, { immediate: true })

  return {
    selectedColor,
    selectedUpholstery,
    selectedSize,
    selectedExtras,
    colorScheme,
    upholsteryOptions,
    sizeOptions,
    breakdown,
    summary,
    toggleExtra,
  }
}
