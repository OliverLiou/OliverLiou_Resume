import { useResumeStore } from '~/stores/resume'

export interface ContactLink {
  key: 'email' | 'github' | 'linkedin'
  label: string
  href: string
  icon: string
  external: boolean
}

/** Shared contact data (Contact section + anywhere else) and the copy-email action */
export function useContactLinks() {
  const { t } = useI18n()
  const toast = useToast()
  const resumeStore = useResumeStore()

  const email = computed(() => resumeStore.profile?.contacts.email ?? '')

  const links = computed<ContactLink[]>(() => {
    const contacts = resumeStore.profile?.contacts
    if (!contacts) return []
    return [
      { key: 'email', label: 'Email', href: `mailto:${contacts.email}`, icon: 'i-lucide-mail', external: false },
      { key: 'github', label: 'GitHub', href: contacts.github, icon: 'i-lucide-github', external: true },
      { key: 'linkedin', label: 'LinkedIn', href: contacts.linkedin, icon: 'i-lucide-linkedin', external: true },
    ]
  })

  const copied = ref(false)
  let resetTimer: ReturnType<typeof setTimeout> | undefined

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email.value)
      copied.value = true
      clearTimeout(resetTimer)
      resetTimer = setTimeout(() => (copied.value = false), 2000)
      toast.add({ title: t('contact.emailCopied'), icon: 'i-lucide-check', color: 'primary', duration: 2500 })
    }
    catch {
      toast.add({ title: t('contact.copyFailed'), icon: 'i-lucide-circle-alert', color: 'error', duration: 4000 })
    }
  }

  onBeforeUnmount(() => clearTimeout(resetTimer))

  return { email, links, copied, copyEmail }
}
