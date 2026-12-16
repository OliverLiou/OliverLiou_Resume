<template>
  <SectionShell
    v-if="workflow"
    id="ai-workflow"
    :index="index"
    tone="band"
    :title="t('section.aiWorkflow')"
    :eyebrow="t('sectionHeader.aiWorkflow.eyebrow')"
    :intro="t('sectionHeader.aiWorkflow.intro')"
  >
    <div class="space-y-6">
      <!-- Subsection 1: Long-term usage & tool evolution -->
      <ContentPanel padding="lg">
        <AiUsageChart />
      </ContentPanel>

      <!-- Subsection 2: 4-step loop + engineering habits -->
      <ContentPanel padding="lg">
        <AiWorkflowLoop :workflow="workflow" />
      </ContentPanel>

      <!-- Subsection 3: Typical work scenarios -->
      <ContentPanel padding="lg">
        <h3 class="text-lg font-semibold tracking-tight text-highlighted">
          {{ t('aiWorkflow.scenarios.title') }}
        </h3>
        <p class="body-copy mt-1.5 max-w-2xl text-muted">
          {{ t('aiWorkflow.scenarios.intro') }}
        </p>

        <UPageList
          divide
          class="mt-6 divide-default"
        >
          <div
            v-for="scenario in workflow.scenarios"
            :key="scenario.label"
            class="py-4 first:pt-0 last:pb-0"
          >
            <LedgerRow :label="scenario.label" label-as="h4">
              <p class="body-copy max-w-2xl text-default">
                {{ scenario.description }}
              </p>
            </LedgerRow>
          </div>
        </UPageList>
      </ContentPanel>
    </div>
  </SectionShell>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'

defineProps<{
  index?: string
}>()

const { t } = useI18n()
const resumeStore = useResumeStore()

const workflow = computed(() => resumeStore.aiWorkflow)
</script>
