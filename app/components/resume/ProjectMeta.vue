<template>
  <UBadge
    v-if="period"
    color="neutral"
    variant="subtle"
    size="sm"
    :ui="{
      base: 'inline-flex items-center gap-1.5 rounded border border-default bg-muted/75 px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-toned ring-0 dark:bg-elevated',
    }"
  >
    <UIcon
      name="lucide:calendar-range"
      aria-hidden="true"
      class="size-3.5 shrink-0 text-muted"
    />
    <span class="sr-only">{{ t('project.period') }}{{ t('punct.colon') }}</span>
    <span>{{ formatPeriod(period) }}</span>
    <span
      v-if="isOngoing"
      aria-hidden="true"
      class="ms-0.5 inline-block size-1.5 shrink-0 rounded-full bg-emerald-600 ring-2 ring-emerald-600/20 dark:bg-emerald-400 dark:ring-emerald-400/25"
    />
  </UBadge>
</template>

<script setup lang="ts">
import type { Period } from '~/types/resume'

const props = withDefaults(defineProps<{
  period?: Period
  /** Override active/ongoing indicator (auto-detected from period.end by default) */
  status?: 'auto' | 'active' | 'ended'
}>(), {
  status: 'auto',
})

const { t } = useI18n()

const isOngoing = computed(() => {
  if (props.status === 'active') return true
  if (props.status === 'ended') return false
  const end = props.period?.end?.trim() ?? ''
  return end === '至今' || /present|now|current|ongoing/i.test(end)
})
</script>
