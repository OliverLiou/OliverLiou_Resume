<template>
  <UPageCard
    :id="anchorId"
    as="article"
    variant="outline"
    :aria-labelledby="headingId"
    :on-click="handleOpen"
    :ui="{
      root: ['group cursor-pointer transition-colors hover:border-primary focus-within:border-primary', LEDGER_CARD_SHELL],
      container: 'flex h-full flex-col p-5 sm:p-6 gap-y-0',
      wrapper: 'flex h-full flex-col items-stretch',
      body: variant === 'compact' ? compactBodyClass : 'flex flex-1 flex-col',
    }"
  >
    <template #body>
      <!-- Top meta row -->
      <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 sm:max-lg:[grid-area:meta]">
        <span
          v-if="code"
          aria-hidden="true"
          class="ledger-label tabular-nums text-primary"
        >
          {{ code }}
        </span>
        <ProjectMeta v-if="project.period" :period="project.period" />
      </div>

      <!-- Title + optional lineage badge (block min-height keeps 3-column summaries aligned) -->
      <div
        class="mt-2.5"
        :class="variant === 'compact' && 'sm:max-lg:[grid-area:title] lg:min-h-14'"
      >
        <h3
          :id="headingId"
          class="font-semibold tracking-tight text-highlighted transition-colors group-hover:text-primary"
          :class="variant === 'featured' ? 'text-xl' : 'text-lg leading-snug'"
        >
          {{ project.name }}
        </h3>
        <p
          v-if="project.relation"
          class="mt-1 flex items-center gap-1.5 font-mono text-xs font-medium text-primary"
        >
          <UIcon name="i-lucide-git-branch" aria-hidden="true" class="size-3.5 shrink-0" />
          <span>{{ project.relation }}</span>
        </p>
      </div>

      <!-- Compact variant: single standout metric block -->
      <div
        v-if="variant === 'compact' && project.headlineMetric"
        class="mt-4 overflow-hidden rounded-lg border-t-2 border-primary bg-accent-soft/75 px-3.5 py-2.5 sm:max-lg:mt-0 sm:max-lg:self-start sm:max-lg:[grid-area:metric]"
      >
        <p class="font-mono text-base font-semibold leading-tight tracking-tight text-primary tabular-nums">
          {{ project.headlineMetric.value }}
        </p>
        <p class="mt-0.5 text-xs leading-4 text-muted">
          {{ project.headlineMetric.label }}
        </p>
      </div>

      <!-- Concise 1-line summary hook -->
      <p
        class="text-sm leading-relaxed text-toned"
        :class="variant === 'featured' ? 'mt-2' : 'mt-3.5 sm:max-lg:mt-2.5 sm:max-lg:[grid-area:summary]'"
      >
        {{ summaryText }}
      </p>

      <!-- Featured variant: 2x2 metric matrix + 3 concise highlight tags -->
      <template v-if="variant === 'featured'">
        <MetricGrid
          v-if="project.metrics?.length"
          :items="project.metrics"
          variant="card"
          emphasize-first
          class="mt-5"
        />

        <ul
          v-if="shortHighlights.length"
          class="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs leading-5 text-toned"
        >
          <li
            v-for="label in shortHighlights"
            :key="label"
            class="flex items-center gap-1.5"
          >
            <span aria-hidden="true" class="size-1.5 shrink-0 bg-primary" />
            <span>{{ label }}</span>
          </li>
        </ul>
      </template>

      <!-- Footer: 2 primary framework badges + "+N" + action trigger pinned to bottom -->
      <div class="mt-auto pt-5" :class="variant === 'compact' && 'sm:max-lg:[grid-area:footer]'">
        <div
          class="border-t border-default pt-4"
          :class="variant === 'compact' && 'sm:max-lg:flex sm:max-lg:items-center sm:max-lg:justify-between sm:max-lg:gap-4'"
        >
          <TechTagList
            v-if="cardTechnologies.length"
            :items="cardTechnologies"
            :overflow-count="extraTechCount"
            :dense="variant === 'compact'"
            :label="t('project.stack')"
          />

          <div
            class="mt-3.5 flex items-center justify-end"
            :class="variant === 'compact' && 'sm:max-lg:mt-0 sm:max-lg:shrink-0'"
          >
            <button
              type="button"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              @click.stop="handleOpen"
            >
              <span>{{ actionLabel }}</span>
              <UIcon
                name="i-lucide-arrow-right"
                aria-hidden="true"
                class="size-4 transition-transform duration-150 group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      </div>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { Project } from '~/types/resume'

const props = defineProps<{
  project: Project
  variant: 'featured' | 'compact'
  /** Optional featured index badge, e.g. 'FP-01' */
  code?: string
}>()

const { t, te } = useI18n()
const { openProject } = useProjectDrawer()

// Compact cards: vertical stack on phones & desktop columns, horizontal row card on tablets (no JS media query)
const compactBodyClass = [
  'flex flex-1 flex-col',
  'sm:max-lg:grid sm:max-lg:grid-cols-[minmax(0,1fr)_11rem] sm:max-lg:grid-rows-[auto_auto_1fr_auto] sm:max-lg:gap-x-6',
  "sm:max-lg:[grid-template-areas:'meta_metric'_'title_metric'_'summary_metric'_'footer_footer']",
].join(' ')

const anchorId = computed(() => projectAnchor(props.project))
const headingId = computed(() => `${anchorId.value}-card-title`)

const summaryText = computed(() =>
  props.project.cardSummary || props.project.tagline || props.project.description,
)

const shortHighlights = computed(() => {
  if (props.project.cardHighlights?.length) return props.project.cardHighlights
  return (props.project.highlights ?? []).slice(0, 3).map(h => h.label)
})

const cardTechnologies = computed(() => {
  if (props.project.primaryTechnologies?.length) return props.project.primaryTechnologies
  return (props.project.technologies ?? []).slice(0, 2)
})

const extraTechCount = computed(() => {
  const total = props.project.technologies?.length ?? 0
  return Math.max(0, total - cardTechnologies.value.length)
})

const actionLabel = computed(() => {
  if (props.variant === 'featured') {
    return te('featured.openDetail') ? t('featured.openDetail') : 'Read case study'
  }
  return te('project.openDetail') ? t('project.openDetail') : 'View details'
})

function handleOpen() {
  openProject(props.project)
}
</script>
