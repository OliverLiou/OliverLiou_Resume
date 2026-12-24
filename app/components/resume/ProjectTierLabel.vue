<template>
  <h3 class="ledger-label text-muted">
    {{ label }}<span class="text-dimmed tabular-nums"> · {{ padIndex(count) }}</span>
  </h3>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  count: number
}>()
</script>
