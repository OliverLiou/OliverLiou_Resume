<template>
  <ul
    v-if="visibleItems.length"
    :aria-label="label"
    class="flex flex-wrap items-center"
    :class="dense ? 'gap-1' : 'gap-1.5'"
  >
    <li v-for="item in visibleItems" :key="item">
      <UBadge
        color="neutral"
        variant="subtle"
        size="sm"
        :label="item"
        :icon="showIcons ? getTechIcon(item) : undefined"
        :ui="{
          base: badgeBaseClass,
          leadingIcon: iconClassFor(item),
        }"
      />
    </li>
    <li v-if="resolvedOverflowCount > 0">
      <UBadge
        color="neutral"
        variant="outline"
        size="sm"
        :label="`+${resolvedOverflowCount}`"
        :ui="{
          base: overflowBadgeClass,
        }"
      />
    </li>
  </ul>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  items: string[]
  /** Accessible name for the list, e.g. "技術棧" */
  label?: string
  /** Optional cap to truncate items and render a "+N" badge */
  max?: number
  /** Explicit "+N" count when caller already sliced items (e.g. primaryTechnologies) */
  overflowCount?: number
  /** Show mapped technology icons inside each UBadge (set false for metric tags) */
  showIcons?: boolean
  /** Tighter spacing & padding for compact 3-column cards so badges stay on one row */
  dense?: boolean
  /** Kept for backwards compatibility */
  tone?: 'toned' | 'muted'
}>(), {
  showIcons: true,
  dense: false,
  tone: 'toned',
})

const badgeBaseClass = computed(() =>
  props.dense
    ? 'inline-flex items-center gap-1 rounded border border-default bg-muted/75 px-1.5 py-0.5 font-mono text-xs font-medium text-toned ring-0 dark:bg-elevated'
    : 'inline-flex items-center gap-1.5 rounded border border-default bg-muted/75 px-2 py-0.5 font-mono text-xs font-medium text-toned ring-0 dark:bg-elevated',
)

const overflowBadgeClass = computed(() =>
  props.dense
    ? 'inline-flex items-center rounded border border-dashed border-default bg-transparent px-1.5 py-0.5 font-mono text-xs font-medium tabular-nums text-muted ring-0'
    : 'inline-flex items-center rounded border border-dashed border-default bg-transparent px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-muted ring-0',
)

const visibleItems = computed(() =>
  props.max && props.items.length > props.max ? props.items.slice(0, props.max) : props.items,
)

const resolvedOverflowCount = computed(() => {
  if (typeof props.overflowCount === 'number') return Math.max(0, props.overflowCount)
  if (props.max && props.items.length > props.max) return props.items.length - props.max
  return 0
})

function iconClassFor(item: string) {
  if (!props.showIcons) return 'size-3.5 shrink-0'
  const iconId = getTechIcon(item)
  if (isMonochromeTechIcon(iconId)) return 'size-3.5 shrink-0 text-muted'
  if (isBrandMonochromeTechIcon(iconId)) return 'size-3.5 shrink-0 text-highlighted'
  return 'size-3.5 shrink-0'
}
</script>
