<template>
  <div class="flex items-baseline gap-4 lg:block">
    <p aria-hidden="true" class="ledger-label tabular-nums text-muted">
      {{ index }}
    </p>
    <div class="min-w-0 lg:mt-3">
      <component
        :is="as"
        :id="headingId"
        class="text-2xl font-semibold tracking-tight text-highlighted lg:text-[1.75rem] lg:leading-tight"
      >
        {{ title }}
      </component>
      <p v-if="showEyebrow" class="ledger-label mt-2 text-primary">
        {{ eyebrow }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  index?: string
  title: string
  eyebrow?: string
  headingId?: string
  /** Heading element; the About section uses a <p> because its <h1> is the name */
  as?: 'h2' | 'p'
}>(), {
  as: 'h2',
})

// Avoid "Featured Projects / FEATURED PROJECTS" duplicates in English
const showEyebrow = computed(() =>
  !!props.eyebrow && props.eyebrow.trim().toLowerCase() !== props.title.trim().toLowerCase(),
)
</script>
