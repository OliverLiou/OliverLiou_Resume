<template>
  <component
    :is="as"
    class="rounded-xl border bg-surface shadow-[0_1px_2px_rgba(20,23,28,0.05)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.05)]"
    :class="[
      active ? 'border-primary/35 dark:border-primary/60' : 'border-default',
      paddingClass,
    ]"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  as?: string
  padding?: 'sm' | 'md' | 'lg'
  active?: boolean
}>(), {
  as: 'div',
  padding: 'md',
  active: false,
})

const paddingClass = computed(() => ({
  sm: 'p-4 sm:p-5',
  md: 'p-5 sm:p-6',
  lg: 'p-5 sm:p-7',
}[props.padding]))
</script>
