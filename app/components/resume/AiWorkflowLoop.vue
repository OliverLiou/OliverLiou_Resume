<template>
  <div>
    <h3 class="text-lg font-semibold tracking-tight text-highlighted">
      {{ t('aiWorkflow.loop.title') }}
    </h3>
    <p class="body-copy mt-1.5 max-w-2xl text-muted">
      {{ t('aiWorkflow.loop.intro') }}
    </p>

    <!-- 4-step workflow loop (horizontal on desktop >= 768px, vertical on mobile) -->
    <div class="mt-7">
      <UStepper
        :items="stepperItems"
        :orientation="isDesktop ? 'horizontal' : 'vertical'"
        size="md"
        disabled
        :aria-label="t('aiWorkflow.loop.ariaStepper')"
        :ui="stepperUi"
      >
        <template #indicator="{ item }">
          <span class="font-mono text-xs font-medium tracking-wider tabular-nums">
            {{ item.code }}
          </span>
        </template>
      </UStepper>

      <p class="mt-4 flex items-start gap-2 font-mono text-xs leading-relaxed text-muted">
        <span aria-hidden="true" class="shrink-0 text-primary">↩</span>
        <span>{{ workflow.loopNote }}</span>
      </p>
    </div>

    <!-- 4 engineering habits (2x2 Ledger grid, title + concise one-line subtitle) -->
    <div class="mt-9">
      <h4 class="ledger-label text-muted">
        {{ t('aiWorkflow.loop.habitsTitle') }}
      </h4>

      <UPageGrid class="mt-4 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-2">
        <UPageFeature
          v-for="habit in workflow.habits"
          :key="habit.title"
          :title="habit.title"
          :description="habit.description"
          orientation="vertical"
          :ui="{
            root: 'border-t border-default pt-4',
            wrapper: 'space-y-1',
            title: 'text-[0.9375rem] font-semibold tracking-tight text-highlighted',
            description: 'text-sm leading-relaxed text-muted mt-0',
          }"
        />
      </UPageGrid>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AiWorkflowData } from '~/types/resume'

const props = defineProps<{
  workflow: AiWorkflowData
}>()

const { t } = useI18n()
const isDesktop = useMediaQuery('(min-width: 768px)', true)

const stepperItems = computed(() =>
  props.workflow.steps.map(step => ({
    code: step.code,
    title: step.title,
    description: step.description,
    ui: step.highlight
      ? {
          trigger: '!border-primary !bg-accent-soft !text-primary',
          title: '!text-primary',
        }
      : undefined,
  })),
)

const stepperUi = computed(() => ({
  root: 'w-full',
  header: isDesktop.value ? 'flex' : 'flex flex-col gap-5',
  trigger: [
    'rounded-lg border border-default bg-surface text-highlighted font-mono font-medium',
    'group-data-[state=completed]:bg-surface group-data-[state=completed]:text-highlighted',
    'group-data-[state=active]:bg-surface group-data-[state=active]:text-highlighted',
    'disabled:opacity-100 cursor-default',
  ],
  separator: isDesktop.value
    ? 'top-[calc(50%-0.5px)] h-px rounded-none bg-(--ui-border-accented) group-data-[disabled]:opacity-100 group-data-[state=completed]:bg-(--ui-border-accented)'
    : 'start-[calc(50%-0.5px)] w-px rounded-none bg-(--ui-border-accented) group-data-[disabled]:opacity-100 group-data-[state=completed]:bg-(--ui-border-accented)',
  wrapper: isDesktop.value ? 'mt-3 px-2' : 'pt-0.5',
  title: 'text-sm font-semibold tracking-tight text-highlighted',
  description: 'mt-1 text-xs leading-relaxed text-muted',
}))
</script>
