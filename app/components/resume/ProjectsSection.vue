<template>
  <SectionShell
    id="projects"
    :index="index"
    :title="t('section.projects')"
    :eyebrow="t('sectionHeader.projects.eyebrow')"
    :intro="t('sectionHeader.projects.intro')"
  >
    <UPageGrid
      v-if="listedProjects.length"
      class="gap-5 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3"
    >
      <ProjectSummaryCard
        v-for="project in listedProjects"
        :key="project.name"
        :project="project"
        variant="compact"
      />
    </UPageGrid>

    <p v-else class="text-muted">
      {{ t('common.noData') }}
    </p>
  </SectionShell>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'

defineProps<{
  index?: string
}>()

const { t } = useI18n()
const resumeStore = useResumeStore()

// Store order: detailed first, then newest → oldest
const listedProjects = computed(() => resumeStore.listedProjects)
</script>
