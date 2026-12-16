/**
 * Scrollspy: returns the id of the section currently being read.
 * A section becomes active once its top passes 30% of the viewport height;
 * at the very bottom of the page the last section wins (short final sections).
 */
export function useActiveSection(ids: MaybeRefOrGetter<string[]>) {
  const active = ref('')
  let frame = 0

  const update = () => {
    frame = 0
    const list = toValue(ids)
    if (!list.length) return

    const threshold = window.innerHeight * 0.3
    let current = list[0]!
    for (const id of list) {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top - threshold <= 0) current = id
    }

    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    if (atBottom) current = list[list.length - 1]!

    active.value = current
  }

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }

  onMounted(() => {
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    nextTick(update)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    if (frame) cancelAnimationFrame(frame)
  })

  watch(() => toValue(ids), () => nextTick(update))

  return active
}
