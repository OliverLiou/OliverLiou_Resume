<template>
  <SectionShell
    v-if="workflow"
    id="ai-workflow"
    :index="index"
    :tone="tone"
    :title="t('section.aiWorkflow')"
    :eyebrow="t('sectionHeader.aiWorkflow.eyebrow')"
    :intro="t('sectionHeader.aiWorkflow.intro')"
  >
    <div class="space-y-6">
      <!-- Panel 1: long-term usage & tool evolution (evidence) -->
      <ContentPanel padding="lg">
        <AiUsageChart />
      </ContentPanel>

      <!-- Panel 2: 4-step loop + engineering habits (method) -->
      <ContentPanel padding="lg">
        <AiWorkflowLoop :workflow="workflow" />
      </ContentPanel>
    </div>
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

const workflow = computed(() => resumeStore.aiWorkflow)
</script>
