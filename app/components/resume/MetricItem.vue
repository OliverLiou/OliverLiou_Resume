<template>
  <div
    class="flex"
    :class="[
      variant === 'kpi'
        ? 'flex-row-reverse items-baseline justify-end gap-4 py-3.5 first:pt-0 last:pb-0 sm:flex-col-reverse sm:items-start sm:justify-start sm:gap-2 sm:px-6 sm:py-0.5 sm:first:ps-0 sm:last:pe-0'
        : variant === 'card'
          ? 'flex-col-reverse justify-end gap-1 px-3 py-3'
          : 'flex-col-reverse justify-end gap-1.5 px-4 py-5',
      emphasis && 'bg-accent-soft',
    ]"
  >
    <dt
      class="text-muted"
      :class="variant === 'card' ? 'text-xs leading-4' : 'text-[0.8125rem] leading-5'"
    >
      {{ label }}
    </dt>
    <dd
      class="font-semibold tabular-nums lining-nums leading-tight tracking-tight [word-break:keep-all]"
      :class="[
        variant === 'kpi'
          ? 'w-24 shrink-0 text-2xl sm:w-auto sm:text-[2.25rem]'
          : variant === 'card'
            ? 'font-mono text-base sm:text-lg'
            : 'text-xl sm:text-2xl xl:text-[1.5rem]',
        emphasis ? 'text-primary' : 'text-highlighted',
      ]"
    >
      {{ value }}
    </dd>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  value: string
  label: string
  variant: 'kpi' | 'feature' | 'card'
  emphasis?: boolean
}>()
</script>
