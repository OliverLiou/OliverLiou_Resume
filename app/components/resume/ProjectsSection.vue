<template>
  <SectionShell
    id="projects"
    :index="index"
    :tone="tone"
    :title="t('section.projects')"
    :eyebrow="t('sectionHeader.projects.eyebrow')"
    :intro="t('sectionHeader.projects.intro')"
  >
    <!-- Tier 1: core cases (keeps the legacy #featured anchor) -->
    <div v-if="featuredProjects.length" id="featured">
      <ProjectTierLabel :label="t('project.tierCore')" :count="featuredProjects.length" />
      <ul role="list" class="mt-5 grid gap-6 md:grid-cols-2">
        <li v-for="(project, i) in featuredProjects" :key="project.name">
          <ProjectSummaryCard
            :project="project"
            variant="featured"
            :code="`FP-${padIndex(i + 1)}`"
          />
        </li>
      </ul>
    </div>

    <!-- Tier 2: extended systems (row cards on tablets, 3 columns on desktop) -->
    <div
      v-if="listedProjects.length"
      :class="featuredProjects.length && 'mt-12 border-t border-default pt-8'"
    >
      <ProjectTierLabel :label="t('project.tierExtended')" :count="listedProjects.length" />
      <ul role="list" class="mt-5 grid gap-5 lg:grid-cols-3">
        <li v-for="project in listedProjects" :key="project.name">
          <ProjectSummaryCard :project="project" variant="compact" />
        </li>
      </ul>
    </div>

    <p v-if="!featuredProjects.length && !listedProjects.length" class="text-muted">
      {{ t('common.noData') }}
    </p>
  </SectionShell>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'
import type { SectionTone } from '~/composables/useResumeSections'

defineProps<{
  index?: string
  tone?: SectionTone
}>()

const { t } = useI18n()
const resumeStore = useResumeStore()

const featuredProjects = computed(() => resumeStore.featuredProjects)
// Store order: detailed first, then newest → oldest
const listedProjects = computed(() => resumeStore.listedProjects)
</script>
