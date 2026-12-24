<template>
  <div>
    <h3 class="text-lg font-semibold tracking-tight text-highlighted">
      {{ t('aiWorkflow.loop.title') }}
    </h3>
    <p class="body-copy mt-1.5 max-w-2xl text-muted">
      {{ t('aiWorkflow.loop.intro') }}
    </p>

    <!-- 4-step loop: 01 ⇄ 02 → 03 → 04 (horizontal from lg, vertical below; pure CSS) -->
    <WorkflowSteps
      class="mt-6"
      :steps="workflow.steps"
      :aria-label="t('aiWorkflow.loop.ariaStepper')"
      :return-note="t('aiWorkflow.loop.returnSrOnly')"
    />

    <!-- Daily engineering habits: 2×2 ledger -->
    <HabitLedger
      v-if="workflow.habits.length"
      class="mt-8 border-t border-default pt-8"
      :title="t('aiWorkflow.loop.habitsTitle')"
      :habits="workflow.habits"
    />
  </div>
</template>

<script setup lang="ts">
import type { AiWorkflowData } from '~/types/resume'

defineProps<{
  workflow: AiWorkflowData
}>()

const { t } = useI18n()
</script>
