<template>
  <section id="contact" class="bg-inverted">
    <UContainer class="max-w-5xl py-16 sm:py-20">
      <SectionHeader
        inverted
        :eyebrow="t('sectionHeader.contact.eyebrow')"
        :title="t('section.contact')"
        :intro="t('sectionHeader.contact.intro')"
      />

      <div class="flex flex-wrap gap-3">
        <UButton
          v-for="link in socialLinks"
          :key="link.name"
          :icon="link.icon"
          :to="link.href"
          :target="link.href.startsWith('mailto:') ? undefined : '_blank'"
          :aria-label="link.ariaLabel"
          :label="link.name"
          color="neutral"
          variant="outline"
          size="lg"
          :ui="{ base: 'bg-transparent text-inverted ring-white/30 hover:bg-white/10 dark:ring-black/30 dark:hover:bg-black/10' }"
        />
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'

const { t } = useI18n()
const resumeStore = useResumeStore()

const profile = computed(() => resumeStore.profile)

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
