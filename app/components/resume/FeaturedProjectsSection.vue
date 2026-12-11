<template>
  <section id="featured" class="bg-elevated">
    <UContainer class="max-w-5xl py-16 sm:py-20">
      <SectionHeader
        :eyebrow="t('sectionHeader.featured.eyebrow')"
        :title="t('section.featured')"
        :intro="t('sectionHeader.featured.intro')"
      />

      <div v-if="featuredProjects.length" class="space-y-6">
        <FeaturedProjectCard
          v-for="project in featuredProjects"
          :key="project.name"
          :project="project"
        />
      </div>
      <p v-else class="text-muted">
        {{ t('common.noData') }}
      </p>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'

const { t } = useI18n()
const resumeStore = useResumeStore()

const featuredProjects = computed(() => resumeStore.featuredProjects)
</script>
