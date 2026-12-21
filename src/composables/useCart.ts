import { computed, ref, watch } from 'vue'
import type { CartItem, NewCartItem } from '@/types/cart'

const STORAGE_KEY = 'apex-chairs-cart'
const KEY_SEPARATOR = '|'

function loadItems(): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function createKey(item: NewCartItem): string {
  return [item.chairId, ...item.configuration].join(KEY_SEPARATOR)
}

const items = ref<CartItem[]>(loadItems())
const isOpen = ref(false)

watch(
  items,
  (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  },
  { deep: true },
)

export function useCart() {
  const count = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
  )

  function addItem(newItem: NewCartItem) {
    const key = createKey(newItem)
    const existing = items.value.find((item) => item.key === key)

    if (existing) {
      existing.quantity += 1
      return
    }
    items.value = [...items.value, { ...newItem, key, quantity: 1 }]
  }

  function removeItem(key: string) {
    items.value = items.value.filter((item) => item.key !== key)
  }

  function openCart() {
    isOpen.value = true
  }

  function closeCart() {
    isOpen.value = false
  }

  return { items, isOpen, count, subtotal, addItem, removeItem, openCart, closeCart }
}
