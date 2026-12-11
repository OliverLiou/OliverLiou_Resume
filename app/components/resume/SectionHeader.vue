<template>
  <div class="mb-10">
    <p
      v-if="eyebrow"
      class="text-xs font-semibold tracking-[0.2em] uppercase"
      :class="inverted ? 'text-inverted/60' : 'text-primary'"
    >
      {{ eyebrow }}
    </p>
    <h2
      class="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
      :class="inverted ? 'text-inverted' : 'text-default'"
    >
      {{ title }}
    </h2>
    <p
      v-if="intro"
      class="mt-2 max-w-2xl text-base leading-7"
      :class="inverted ? 'text-inverted/70' : 'text-muted'"
    >
      {{ intro }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  intro?: string
  inverted?: boolean
}>()
</script>
