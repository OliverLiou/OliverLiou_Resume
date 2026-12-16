<template>
  <SectionShell
    id="contact"
    :index="index"
    tone="band"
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
defineProps<{
  index?: string
}>()

const { t } = useI18n()
</script>
