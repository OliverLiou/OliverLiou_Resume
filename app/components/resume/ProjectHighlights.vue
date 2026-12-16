<template>
  <!-- Numbered: label on its own line, description below (featured chapters) -->
  <ol v-if="layout === 'numbered'" class="space-y-6">
    <li
      v-for="(highlight, i) in highlights"
      :key="highlight.label"
      class="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3"
    >
      <span aria-hidden="true" class="ledger-label pt-1.5 tabular-nums text-primary">
        {{ padIndex(i + 1) }}
      </span>
      <div>
        <p class="font-semibold text-highlighted">
          {{ highlight.label }}
        </p>
        <p class="body-copy mt-1 max-w-2xl text-default">
          {{ highlight.description }}
        </p>
      </div>
    </li>
  </ol>

  <!-- Compact list: "label: description" (project index rows) -->
  <ul v-else class="space-y-3">
    <li
      v-for="highlight in highlights"
      :key="highlight.label"
      class="grid grid-cols-[1rem_minmax(0,1fr)] gap-x-2"
    >
      <span aria-hidden="true" class="mt-[0.7em] block size-1.5 bg-primary" />
      <p class="body-copy max-w-2xl text-default">
        <strong class="font-semibold text-highlighted">{{ highlight.label }}{{ t('punct.colon') }}</strong>{{ highlight.description }}
      </p>
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { featureItem } from '~/types/resume'

withDefaults(defineProps<{
  highlights: featureItem[]
  layout?: 'numbered' | 'list'
}>(), {
  layout: 'list',
})

const { t } = useI18n()
</script>
