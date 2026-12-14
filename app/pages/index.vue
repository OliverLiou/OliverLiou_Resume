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
  title: '劉亦剛 Oliver Liou - 資深全端軟體工程師',
  meta: [
    {
      name: 'description',
      content: '9+ 年企業核心系統開發經驗，專注於 .NET Core、Vue / Nuxt 全端架構與 Oracle EBS / PLM 跨系統整合，交付多套長期穩定運行之製造業數位化平台。',
    },
  ],
})

const resumeStore = useResumeStore()
const hasPersonalWorks = computed(() => resumeStore.personalWorks.length > 0)
</script>
