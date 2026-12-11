<template>
  <div>
    <IntroSection />
    <FeaturedProjectsSection />
    <ProjectsSection />
    <ExperienceSection />
    <PersonalCreationSection v-if="hasPersonalWorks" />
    <ContactSection />
  </div>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'

// SEO Meta
useHead({
  title: '劉亦剛 - 資深工程師',
  meta: [
    {
      name: 'description',
      content: '累積 9+ 年企業系統開發經驗，主要專注於全端開發、系統整合與業務流程數位化。',
    },
  ],
})

const resumeStore = useResumeStore()
const hasPersonalWorks = computed(() => resumeStore.personalWorks.length > 0)
</script>
