<template>
  <SectionShell
    id="contact"
    :index="index"
    :tone="tone"
    rule="thick"
    intro-size="lg"
    :title="t('section.contact')"
    :eyebrow="t('sectionHeader.contact.eyebrow')"
    :intro="t('sectionHeader.contact.intro')"
  >
    <ContactLinks />
  </SectionShell>
</template>

<script setup lang="ts">
import type { SectionTone } from '~/composables/useResumeSections'

withDefaults(defineProps<{
  index?: string
  tone?: SectionTone
}>(), {
  tone: 'surface',
})

const { t } = useI18n()
</script>
