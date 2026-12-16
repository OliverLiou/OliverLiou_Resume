<template>
  <div>
    <IntroSection :index="indexOf('about')" />
    <FeaturedProjectsSection :index="indexOf('featured')" />
    <ProjectsSection :index="indexOf('projects')" />
    <AiWorkflowSection v-if="hasAiWorkflow" :index="indexOf('ai-workflow')" />
    <ExperienceSection :index="indexOf('experience')" />
    <PersonalCreationSection v-if="hasPersonalWorks" :index="indexOf('personal-creation')" />
    <ContactSection :index="indexOf('contact')" />
    <ProjectDetailDrawer />
  </div>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'

const { t } = useI18n()
const resumeStore = useResumeStore()
const sections = useResumeSections()

const hasAiWorkflow = computed(() => Boolean(resumeStore.aiWorkflow))
const hasPersonalWorks = computed(() => resumeStore.personalWorks.length > 0)
const indexOf = (id: string) => sections.value.find(s => s.id === id)?.index ?? ''

// SEO meta follows the active locale
useHead({
  title: () => t('seo.title'),
  meta: [
    { name: 'description', content: () => t('seo.description') },
  ],
})
</script>
