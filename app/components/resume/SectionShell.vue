<template>
  <section
    :id="id"
    :aria-labelledby="labelledby ?? headingId"
    :class="toneClass"
  >
    <UContainer class="px-5 sm:px-8">
      <div
        class="grid gap-x-12 gap-y-8 py-16 sm:py-20 lg:grid-cols-12 lg:py-24"
        :class="ruleClass"
      >
        <!-- Ledger rail: section index + title (sticky on desktop) -->
        <div class="lg:sticky lg:top-[calc(var(--ui-header-height)+2.5rem)] lg:col-span-3 lg:self-start">
          <LedgerRail
            :index="index"
            :title="title"
            :eyebrow="eyebrow"
            :heading-id="railAs === 'h2' ? headingId : undefined"
            :as="railAs"
          />
          <slot name="rail" />
        </div>

        <!-- Content column -->
        <div class="min-w-0 lg:col-span-9">
          <p
            v-if="intro"
            class="mb-12 max-w-2xl text-pretty"
            :class="introSize === 'lg' ? 'text-xl leading-relaxed text-default' : 'body-copy text-muted'"
          >
            {{ intro }}
          </p>
          <slot />
        </div>
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  id: string
  index?: string
  title: string
  eyebrow?: string
  intro?: string
  introSize?: 'md' | 'lg'
  /** default = paper, band = muted band, surface = raised closing surface */
  tone?: 'default' | 'band' | 'surface'
  /** Top rule at container width: hairline separator or 2px closing rule */
  rule?: 'none' | 'hair' | 'thick'
  railAs?: 'h2' | 'p'
  /** Override aria-labelledby (e.g. About section points at its <h1>) */
  labelledby?: string
}>(), {
  introSize: 'md',
  tone: 'default',
  rule: 'none',
  railAs: 'h2',
})

const headingId = computed(() => `${props.id}-title`)

const toneClass = computed(() => ({
  default: 'bg-default',
  band: 'bg-muted',
  surface: 'bg-surface',
}[props.tone]))

const ruleClass = computed(() => ({
  none: '',
  hair: 'border-t border-default',
  thick: 'border-t-2 border-inverted',
}[props.rule]))
</script>
