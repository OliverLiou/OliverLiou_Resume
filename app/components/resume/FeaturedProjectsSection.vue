<template>
  <section id="featured" class="py-16">
    <h2 class="mb-8 text-center text-3xl font-bold text-default">
      {{ t('section.featured') }}
    </h2>

    <div v-if="featuredProjects.length" class="space-y-8">
      <FeaturedProjectCard
        v-for="project in featuredProjects"
        :key="project.name"
        :project="project"
      />
    </div>
    <p v-else class="text-center text-muted">
      {{ t('common.noData') }}
    </p>
  </section>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'

const { t } = useI18n()
const resumeStore = useResumeStore()

const featuredProjects = computed(() => resumeStore.featuredProjects)
</script>
