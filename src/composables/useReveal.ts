import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

const REVEAL_THRESHOLD = 0.15
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export function useReveal(target: Readonly<Ref<HTMLElement | null>>) {
  const isRevealed = ref(false)
  let observer: IntersectionObserver | null = null

  function reveal() {
    isRevealed.value = true
    observer?.disconnect()
  }

  onMounted(() => {
    const element = target.value
    if (!element || window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      reveal()
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal()
        }
      },
      { threshold: REVEAL_THRESHOLD },
    )
    observer.observe(element)
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { isRevealed }
}
