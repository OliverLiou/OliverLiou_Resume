<template>
  <section id="contact" class="py-16">
    <h2 class="text-center text-3xl font-bold text-default">
      {{ t('section.contact') }}
    </h2>
    <p class="mt-3 text-center text-base text-muted">
      {{ t('contact.subtitle') }}
    </p>

    <div class="mt-8 flex flex-wrap justify-center gap-3">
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
        size="xl"
      />
    </div>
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
