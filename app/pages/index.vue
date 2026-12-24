<template>
  <div>
    <IntroSection :index="indexOf('about')" />
    <ProjectsSection :index="indexOf('projects')" :tone="toneOf('projects')" />
    <AiWorkflowSection v-if="hasAiWorkflow" :index="indexOf('ai-workflow')" :tone="toneOf('ai-workflow')" />
    <SideProjectsSection v-if="hasSideProjects" :index="indexOf('side-projects')" :tone="toneOf('side-projects')" />
    <ExperienceSection :index="indexOf('experience')" :tone="toneOf('experience')" />
    <ContactSection :index="indexOf('contact')" :tone="toneOf('contact')" />
    <ProjectDetailDrawer />
  </div>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'
import type { SectionTone } from '~/composables/useResumeSections'

const { t } = useI18n()
const resumeStore = useResumeStore()
const sections = useResumeSections()

const hasAiWorkflow = computed(() => Boolean(resumeStore.aiWorkflow))
const hasSideProjects = computed(() => resumeStore.sideProjects.length > 0)

const findSection = (id: string) => sections.value.find(s => s.id === id)
const indexOf = (id: string) => findSection(id)?.index ?? ''
const toneOf = (id: string): SectionTone => findSection(id)?.tone ?? 'default'

// SEO meta follows the active locale
useHead({
  title: () => t('seo.title'),
  meta: [
    { name: 'description', content: () => t('seo.description') },
  ],
})
</script>
