<template>
  <SectionShell
    v-if="sideProjects.length"
    id="side-projects"
    :index="index"
    :tone="tone"
    :title="t('section.sideProjects')"
    :eyebrow="t('sectionHeader.sideProjects.eyebrow')"
    :intro="t('sectionHeader.sideProjects.intro')"
  >
    <ul role="list" class="grid items-stretch gap-5 md:grid-cols-2">
      <li v-for="(project, i) in sideProjects" :key="project.id">
        <SideProjectCard :project="project" :code="`SP-${padIndex(i + 1)}`" />
      </li>
    </ul>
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

const sideProjects = computed(() => resumeStore.sideProjects)
</script>
