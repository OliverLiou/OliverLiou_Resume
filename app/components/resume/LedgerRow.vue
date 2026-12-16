<template>
  <div class="grid gap-x-6 gap-y-1.5 sm:grid-cols-[6.5rem_minmax(0,1fr)]">
    <component :is="labelAs" class="ledger-label pt-1 text-muted">
      {{ label }}
    </component>
    <div class="min-w-0">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  labelAs?: 'p' | 'h3' | 'h4' | 'span'
}>(), {
  labelAs: 'p',
})
</script>
