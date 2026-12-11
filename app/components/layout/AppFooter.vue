<template>
  <UFooter
    class="border-t border-white/10 bg-inverted dark:border-black/10"
    :ui="{ container: 'max-w-5xl' }"
  >
    <!-- Left: Copyright -->
    <template #left>
      <p class="text-sm text-inverted/80">
        {{ t('footer.copyright', { year: currentYear, name: profile?.name || '' }) }}
      </p>
    </template>

    <!-- Center: Built with info -->
    <div class="text-xs text-inverted/50">
      {{ t('footer.builtWith') }}
    </div>

    <!-- Right: Social Links -->
    <template #right>
      <UButton
        v-for="link in socialLinks"
        :key="link.name"
        :icon="link.icon"
        color="neutral"
        variant="ghost"
        :to="link.href"
        :target="link.href.startsWith('mailto:') ? undefined : '_blank'"
        :aria-label="link.ariaLabel"
        :ui="{ base: 'text-inverted/80 hover:bg-white/10 hover:text-inverted dark:hover:bg-black/10' }"
      />
    </template>
  </UFooter>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'

const { t } = useI18n()
const resumeStore = useResumeStore()

const profile = computed(() => resumeStore.profile)
const currentYear = new Date().getFullYear()

const socialLinks = computed(() => [
  {
    name: 'Email',
    icon: 'lucide:mail',
    href: `mailto:${profile.value?.contacts.email}`,
    ariaLabel: `Email ${profile.value?.name || 'me'}`,
  },
  {
    name: 'GitHub',
    icon: 'lucide:github',
    href: profile.value?.contacts.github || '',
    ariaLabel: 'Visit GitHub profile',
  },
  {
    name: 'LinkedIn',
    icon: 'lucide:linkedin',
    href: profile.value?.contacts.linkedin || '',
    ariaLabel: 'Visit LinkedIn profile',
  },
])
</script>
