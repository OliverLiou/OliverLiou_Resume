<template>
  <ul class="space-y-2.5">
    <li
      v-for="highlight in highlights"
      :key="highlight.label"
      class="flex gap-2.5"
    >
      <UIcon name="i-lucide-check" class="mt-1 size-5 shrink-0 text-primary" />
      <p class="text-base leading-7 text-default">
        <strong>{{ highlight.label }}：</strong>{{ highlight.description }}
      </p>
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { featureItem } from '~/types/resume'

defineProps<{
  highlights: featureItem[]
}>()
</script>
