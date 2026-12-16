<template>
  <SectionShell
    id="featured"
    :index="index"
    tone="band"
    :title="t('section.featured')"
    :eyebrow="t('sectionHeader.featured.eyebrow')"
    :intro="t('sectionHeader.featured.intro')"
  >
    <UPageGrid
      v-if="featuredProjects.length"
      class="gap-6 md:grid-cols-2 lg:grid-cols-2"
    >
      <ProjectSummaryCard
        v-for="(project, i) in featuredProjects"
        :key="project.name"
        :project="project"
        variant="featured"
        :code="`FP-${padIndex(i + 1)}`"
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

const featuredProjects = computed(() => resumeStore.featuredProjects)
</script>
