<template>
  <ol
    :aria-label="ariaLabel"
    class="flex flex-col gap-2 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-stretch lg:gap-2.5"
  >
    <template v-for="(step, i) in steps" :key="step.code">
      <!-- Connector before every step except the first (decorative, not part of the list semantics) -->
      <li
        v-if="i > 0"
        aria-hidden="true"
        class="flex h-6 items-center justify-center lg:h-auto"
        :class="isReturnLink(i) ? 'text-primary' : 'text-dimmed'"
      >
        <UIcon
          :name="isReturnLink(i) ? 'i-lucide-arrow-left-right' : 'i-lucide-arrow-right'"
          class="hidden size-4 lg:block"
        />
        <UIcon
          :name="isReturnLink(i) ? 'i-lucide-arrow-up-down' : 'i-lucide-arrow-down'"
          class="size-4 lg:hidden"
        />
      </li>

      <li
        class="rounded-lg border p-4"
        :class="step.highlight ? 'border-primary bg-accent-soft' : 'border-default bg-surface'"
      >
        <span
          class="ledger-label tabular-nums"
          :class="step.highlight ? 'text-primary' : 'text-dimmed'"
        >
          {{ step.code }}
        </span>
        <p
          class="mt-1.5 text-sm font-semibold tracking-tight"
          :class="step.highlight ? 'text-primary' : 'text-highlighted'"
        >
          {{ step.title }}
        </p>
        <p class="mt-1 text-xs leading-relaxed text-muted">
          {{ step.description }}
        </p>
        <p v-if="returnNote && isReturnLink(i)" class="sr-only">
          {{ returnNote }}
        </p>
      </li>
    </template>
  </ol>
</template>

<script setup lang="ts">
import type { AiWorkflowStep } from '~/types/resume'

const props = withDefaults(defineProps<{
  steps: AiWorkflowStep[]
  ariaLabel?: string
  /** Screen-reader note on the step that can loop back */
  returnNote?: string
  /** 1-based index of the connector drawn as two-way (default: between step 01 and 02) */
  returnAt?: number
}>(), {
  returnAt: 1,
})

/** Connector i sits between step i-1 and step i */
function isReturnLink(i: number) {
  return i === props.returnAt
}
</script>
