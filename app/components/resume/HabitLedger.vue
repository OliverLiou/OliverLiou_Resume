<template>
  <section :aria-labelledby="headingId">
    <h4 :id="headingId" class="ledger-label text-muted">
      {{ title }}
    </h4>

    <ul
      role="list"
      class="mt-4 grid divide-y divide-default overflow-hidden rounded-lg border border-default bg-elevated/40 sm:grid-cols-2 sm:divide-y-0"
    >
      <li
        v-for="(habit, i) in habits"
        :key="habit.title"
        class="border-default sm:odd:border-r sm:[&:nth-child(n+3)]:border-t"
      >
        <UPageFeature
          :icon="habit.icon"
          :description="habit.description"
          orientation="horizontal"
          :ui="{
            root: 'gap-3.5 p-4 sm:p-5',
            leading: 'flex size-8 shrink-0 items-center justify-center rounded-md border border-default bg-surface',
            leadingIcon: 'size-4 text-primary',
            wrapper: 'min-w-0',
            title: 'text-[0.9375rem] font-semibold tracking-tight text-highlighted',
            description: 'mt-1 text-sm leading-relaxed text-muted',
          }"
        >
          <template #title>
            <span class="ledger-label me-2 align-[0.1em] text-dimmed tabular-nums">H-{{ padIndex(i + 1) }}</span>
            <span>{{ habit.title }}</span>
          </template>
        </UPageFeature>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import type { AiWorkflowHabit } from '~/types/resume'

defineProps<{
  title: string
  habits: AiWorkflowHabit[]
}>()

const headingId = useId()
</script>
