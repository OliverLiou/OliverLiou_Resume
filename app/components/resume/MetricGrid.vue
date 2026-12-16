<template>
  <dl
    v-if="items.length"
    class="grid"
    :class="gridClass"
  >
    <MetricItem
      v-for="(item, i) in items"
      :key="item.label"
      :value="item.value"
      :label="item.label"
      :variant="variant"
      :emphasis="emphasizeFirst && i === 0"
    />
  </dl>
</template>

<script setup lang="ts">
import type { ProfileStat } from '~/types/resume'

const props = withDefaults(defineProps<{
  items: ProfileStat[]
  /** kpi = Hero stats, feature = wide 2→4 grid, card = compact 2×2 for cards & drawer */
  variant?: 'kpi' | 'feature' | 'card'
  /** Visual focus on the first (year-based) metric */
  emphasizeFirst?: boolean
}>(), {
  variant: 'feature',
  emphasizeFirst: false,
})

const gridClass = computed(() => ({
  kpi: 'divide-y divide-default sm:grid-cols-3 sm:divide-x sm:divide-y-0',
  feature: 'grid-cols-2 border-t-2 border-primary xl:grid-cols-4',
  card: 'grid-cols-2 overflow-hidden rounded-lg border-t-2 border-primary',
}[props.variant]))
</script>
