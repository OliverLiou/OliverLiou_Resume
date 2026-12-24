<template>
  <USlideover
    v-model:open="isOpen"
    side="right"
    :title="activeProject?.name ?? ''"
    :description="activeProject?.tagline || activeProject?.description || ''"
    :close="{
      color: 'neutral',
      variant: 'ghost',
      'aria-label': tr('project.closeDetail', 'Close project details'),
    }"
    :ui="{
      overlay: 'fixed inset-0 bg-inverted/30 dark:bg-black/55 backdrop-blur-[1px]',
      content: 'w-full sm:max-w-2xl bg-default border-s border-default divide-y divide-default sm:ring-0 sm:shadow-none dark:sm:shadow-[-8px_0_24px_rgba(0,0,0,0.35)]',
      header: 'items-start gap-4 px-6 py-5 pe-14 sm:px-8 sm:pe-14 bg-surface',
      body: 'flex-1 overflow-y-auto px-6 py-6 sm:px-8',
      footer: 'px-6 py-4 sm:px-8 bg-surface',
      close: 'top-4 end-4 text-muted hover:text-highlighted',
    }"
  >
    <template #title>
      <div v-if="activeProject" class="space-y-1.5">
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span class="ledger-label text-primary">
            {{ caseEyebrow }}
          </span>
          <ProjectMeta v-if="activeProject.period" :period="activeProject.period" />
        </div>
        <span class="block text-xl font-semibold tracking-tight text-highlighted sm:text-2xl">
          {{ activeProject.name }}
        </span>
        <span
          v-if="activeProject.relation"
          class="flex items-center gap-1.5 font-mono text-xs font-medium text-primary"
        >
          <UIcon name="i-lucide-git-branch" aria-hidden="true" class="size-3.5 shrink-0" />
          <span>{{ activeProject.relation }}</span>
        </span>
      </div>
    </template>

    <template #description>
      <span v-if="activeProject" class="mt-1.5 block text-sm leading-relaxed text-toned">
        {{ activeProject.tagline || activeProject.description }}
      </span>
    </template>

    <template #body>
      <div v-if="activeProject" ref="bodyInnerRef" class="space-y-8">
        <!-- Key results: featured 2×2 MetricGrid, or compact headline metric + results tags -->
        <MetricGrid
          v-if="activeProject.metrics?.length"
          :items="activeProject.metrics"
          variant="card"
          emphasize-first
        />
        <div
          v-else-if="activeProject.headlineMetric"
          class="overflow-hidden rounded-lg border-t-2 border-primary bg-accent-soft/75 px-4 py-3.5"
        >
          <p class="font-mono text-xl font-semibold leading-tight tracking-tight text-primary tabular-nums">
            {{ activeProject.headlineMetric.value }}
          </p>
          <p class="mt-1 text-xs leading-5 text-muted">
            {{ activeProject.headlineMetric.label }}
          </p>
        </div>

        <!-- Project background & ownership scope -->
        <section v-if="activeProject.background" class="space-y-2">
          <h3 class="ledger-label text-muted">
            {{ tr('featured.background', 'Background') }}
          </h3>
          <p class="body-copy text-default">
            {{ activeProject.background }}
          </p>
        </section>

        <!-- Core engineering highlights (or features for compact projects) -->
        <section v-if="detailHighlights.length" class="space-y-4 border-t border-default pt-6">
          <h3 class="ledger-label text-muted">
            {{ tr('featured.highlights', 'Engineering Highlights') }}
          </h3>
          <ProjectHighlights :highlights="detailHighlights" layout="numbered" />
        </section>

        <!-- Deep-dive architecture & engineering notes -->
        <section v-if="activeProject.deepDive?.length" class="space-y-4 border-t border-default pt-6">
          <h3 class="ledger-label text-muted">
            {{ tr('featured.deepDive', 'Engineering Deep Dive') }}
          </h3>
          <dl class="space-y-5">
            <div
              v-for="(item, idx) in activeProject.deepDive"
              :key="idx"
              class="space-y-1"
            >
              <dt v-if="item.label" class="text-[0.9375rem] font-semibold text-highlighted">
                {{ item.label }}
              </dt>
              <dd class="body-copy text-default">
                {{ item.text }}
              </dd>
            </div>
          </dl>
        </section>

        <!-- Supplementary metrics (no tech icons) -->
        <LedgerRow
          v-if="activeProject.deepDiveMetrics?.length"
          :label="tr('project.moreMetrics', 'Additional Results')"
          class="border-t border-default pt-5"
        >
          <TechTagList
            :items="activeProject.deepDiveMetrics"
            :label="tr('project.moreMetrics', 'Additional Results')"
            :show-icons="false"
          />
        </LedgerRow>

        <!-- Full tech stack -->
        <LedgerRow
          v-if="activeProject.technologies?.length"
          :label="tr('project.stack', 'Stack')"
          class="border-t border-default pt-5"
        >
          <TechTagList
            :items="activeProject.technologies"
            :label="tr('project.stack', 'Stack')"
          />
        </LedgerRow>
      </div>
    </template>

    <template v-if="activeProject?.followUp" #footer>
      <div class="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div class="min-w-0">
          <p class="ledger-label text-primary">
            <span aria-hidden="true">↳ </span>{{ tr('featured.followUpShort', 'Next') }}
          </p>
          <p class="mt-1 text-sm leading-relaxed text-toned">
            {{ activeProject.followUp.text }}
          </p>
        </div>
        <UButton
          color="primary"
          variant="solid"
          size="sm"
          trailing-icon="i-lucide-arrow-right"
          :label="activeProject.followUp.linkText"
          class="shrink-0 self-start sm:self-center"
          @click="handleFollowUp(activeProject.followUp.linkTo)"
        />
      </div>
    </template>
  </USlideover>
</template>

<script setup lang="ts">
const { t, te } = useI18n()
const { activeAnchor, activeProject, activeCode, isOpen, openProject } = useProjectDrawer()

const bodyInnerRef = ref<HTMLElement | null>(null)

function tr(key: string, fallback: string) {
  return te(key) ? t(key) : fallback
}

const caseEyebrow = computed(() => {
  if (activeCode.value) {
    return `${tr('featured.caseLabel', 'Featured Case')} · ${activeCode.value}`
  }
  return tr('project.caseLabel', 'Project Case')
})

const detailHighlights = computed(() => {
  const project = activeProject.value
  if (!project) return []
  if (project.highlights?.length) return project.highlights
  return project.features ?? []
})

function handleFollowUp(linkTo: string) {
  if (!linkTo) return
  openProject(linkTo)
}

// Reset scroll position when switching projects inside the drawer (e.g. Quotation -> Quick Quotation)
watch(activeAnchor, async () => {
  await nextTick()
  const scrollParent = bodyInnerRef.value?.parentElement
  if (scrollParent) scrollParent.scrollTop = 0
})
</script>
