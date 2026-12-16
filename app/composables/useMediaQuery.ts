/** Lightweight reactive matchMedia composable (client-side, no extra dependency) */
export function useMediaQuery(query: string, defaultValue = false) {
  const matches = ref(defaultValue)
  let mql: MediaQueryList | null = null

  const update = (e?: MediaQueryListEvent | MediaQueryList) => {
    matches.value = e ? e.matches : Boolean(mql?.matches)
  }

  onMounted(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    mql = window.matchMedia(query)
    update(mql)
    mql.addEventListener('change', update)
  })

  onBeforeUnmount(() => {
    mql?.removeEventListener('change', update)
  })

  return matches
}
