<template>
  <div>
    <!-- Subsection header -->
    <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <h3 class="text-lg font-semibold tracking-tight text-highlighted">
        {{ t('aiWorkflow.usage.title') }}
      </h3>
      <span class="ledger-label text-muted">
        {{ t('aiWorkflow.usage.scope') }}
      </span>
    </div>
    <p class="body-copy mt-1.5 max-w-2xl text-muted">
      {{ t('aiWorkflow.usage.intro', { months: monthsCount }) }}
    </p>

    <!-- View switcher + inline legend -->
    <div class="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-default">
      <UTabs
        v-model="activeTab"
        :items="tabItems"
        variant="link"
        color="primary"
        size="sm"
        :content="false"
        :aria-label="t('aiWorkflow.usage.ariaTabs')"
        :ui="{
          root: 'max-w-full w-auto',
          list: 'w-auto gap-4 sm:gap-6 border-b-0 p-0',
          trigger: 'px-0 py-2.5 text-[0.8125rem] sm:text-sm font-medium rounded-none whitespace-nowrap',
          indicator: 'h-0.5 rounded-none',
        }"
      />

      <ul class="flex flex-wrap items-center gap-x-4 gap-y-1 pb-2.5 font-mono text-xs text-toned">
        <li
          v-for="cat in categories"
          :key="cat.key"
          class="flex items-center gap-1.5"
        >
          <span
            aria-hidden="true"
            class="size-2 shrink-0 rounded-[2px]"
            :style="{ backgroundColor: cat.color }"
          />
          <span>{{ cat.label }}</span>
        </li>
      </ul>
    </div>

    <!-- Chart plot (horizontally scrollable on narrow viewports or when >18 months) -->
    <div ref="scrollContainerRef" class="mt-5 overflow-x-auto pb-1">
      <div class="min-w-0">
        <UChart
          :key="activeTab"
          type="bar"
          stacked
          :data="chartData"
          index="month"
          :categories="categories"
          :height="248"
          :width="chartWidth"
          :legend="false"
          :grid="true"
          :y-label="yAxisLabel"
          :format="formatAxisValue"
          :aria-label="chartAriaLabel"
          :ui="{
            root: 'font-mono text-xs',
            tooltip: 'rounded-lg border border-default bg-surface px-3 py-2 shadow-sm dark:shadow-[0_4px_12px_rgba(0,0,0,0.32)]',
            tooltipTitle: 'mb-1.5 border-b border-muted pb-1 font-mono text-xs font-semibold text-highlighted',
          }"
        >
          <template #tooltip="{ title, rows }">
            <div class="min-w-44 font-mono text-xs">
              <p class="mb-1.5 flex items-center justify-between gap-3 border-b border-muted pb-1 font-semibold text-highlighted">
                <span class="tabular-nums">{{ tooltipMonthTitle(title) }}</span>
                <span
                  v-if="isPartialLabel(title)"
                  class="text-[0.6875rem] font-normal text-primary"
                >
                  {{ t('aiWorkflow.usage.tooltip.partialTag') }}
                </span>
              </p>

              <div class="space-y-1">
                <div
                  v-for="row in visibleTooltipRows(rows)"
                  :key="row.label"
                  class="flex items-center gap-2 text-toned"
                >
                  <span
                    class="size-2 shrink-0 rounded-[2px]"
                    :style="{ backgroundColor: row.color }"
                  />
                  <span class="truncate">{{ row.label }}</span>
                  <span class="ms-auto ps-3 font-medium text-highlighted tabular-nums">
                    {{ row.value }}
                  </span>
                </div>
              </div>

              <div
                v-if="lookupMonth(title)"
                class="mt-1.5 space-y-0.5 border-t border-muted pt-1.5 text-muted"
              >
                <div class="flex items-center justify-between gap-3">
                  <span>
                    {{ activeTab === 'activity' ? t('aiWorkflow.usage.tooltip.totalSessions') : t('aiWorkflow.usage.tooltip.totalTokens') }}
                  </span>
                  <span class="font-semibold text-highlighted tabular-nums">
                    {{ formatTooltipTotal(lookupMonth(title)!) }}
                  </span>
                </div>
                <div
                  v-if="activeTab === 'activity'"
                  class="flex items-center justify-between gap-3"
                >
                  <span>{{ t('aiWorkflow.usage.tooltip.activeDays') }}</span>
                  <span class="font-medium text-toned tabular-nums">
                    {{ t('aiWorkflow.usage.tooltip.daysUnit', { count: lookupMonth(title)!.activeDays }) }}
                  </span>
                </div>
              </div>
            </div>
          </template>
        </UChart>
      </div>
    </div>

    <!-- Concise scope footnote -->
    <p class="mt-3 text-xs leading-relaxed text-muted">
      {{ t('aiWorkflow.usage.footnote', { start: tokenStart }) }}
    </p>
  </div>
</template>

<script setup lang="ts">
import rawDataset from '~/data/ai-usage.json'
import type { AiUsageDataset, AiUsageMonthlyRecord, AiUsageToolKey } from '~/types/resume'

type ChartView = 'activity' | 'tokens'

interface TooltipRowItem {
  label: string
  value: string
  color: string
  active?: boolean
}

const { t } = useI18n()
const isWideEnough = useMediaQuery('(min-width: 640px)', true)

const dataset = rawDataset as AiUsageDataset
const activeTab = ref<ChartView>('activity')
const scrollContainerRef = ref<HTMLElement | null>(null)

function scrollToLatestMonth() {
  nextTick(() => {
    requestAnimationFrame(() => {
      const el = scrollContainerRef.value
      if (el && el.scrollWidth > el.clientWidth) {
        el.scrollLeft = el.scrollWidth - el.clientWidth
      }
    })
  })
}

onMounted(scrollToLatestMonth)
watch([activeTab, isWideEnough], scrollToLatestMonth)

const monthsCount = computed(() => dataset.monthly.length)
const tokenStart = computed(() => dataset.meta.tokenTrackingStart)
const latestMonth = computed(() => dataset.meta.rangeEnd)
const isLatestPartial = computed(() => dataset.meta.isLatestMonthPartial)

const tabItems = computed(() => [
  {
    label: t('aiWorkflow.usage.tabs.activity', { months: monthsCount.value }),
    value: 'activity',
  },
  {
    label: t('aiWorkflow.usage.tabs.tokens', { start: tokenStart.value }),
    value: 'tokens',
  },
])

const toolMeta: Record<AiUsageToolKey, { color: string }> = {
  copilot: { color: 'var(--ui-chart-copilot)' },
  antigravity: { color: 'var(--ui-chart-antigravity)' },
  claudeCode: { color: 'var(--ui-chart-claude)' },
}

const categories = computed(() =>
  dataset.meta.tools.map(key => ({
    key,
    label: t(`aiWorkflow.usage.tools.${key}`),
    color: toolMeta[key].color,
  })),
)

function formatShortMonth(ym: string) {
  const [y, m] = ym.split('-')
  const suffix = isLatestPartial.value && ym === latestMonth.value ? '*' : ''
  return `${(y ?? '').slice(-2)}/${m ?? ''}${suffix}`
}

function toMillions(tokens: number | null | undefined) {
  if (!tokens) return 0
  return Number((tokens / 1_000_000).toFixed(2))
}

const monthMap = computed(() => {
  const map = new Map<string, AiUsageMonthlyRecord>()
  for (const row of dataset.monthly) {
    map.set(formatShortMonth(row.month), row)
  }
  return map
})

const chartData = computed(() => {
  if (activeTab.value === 'activity') {
    return dataset.monthly.map(row => ({
      month: formatShortMonth(row.month),
      copilot: row.byTool.copilot.sessions,
      antigravity: row.byTool.antigravity.sessions,
      claudeCode: row.byTool.claudeCode.sessions,
    }))
  }

  return dataset.monthly
    .filter(row => row.tokenMeasurable)
    .map(row => ({
      month: formatShortMonth(row.month),
      copilot: toMillions(row.byTool.copilot.tokens),
      antigravity: toMillions(row.byTool.antigravity.tokens),
      claudeCode: toMillions(row.byTool.claudeCode.tokens),
    }))
})

// Keep bars readable on narrow mobile screens or if dataset grows beyond 18 months
const chartWidth = computed(() => {
  const count = chartData.value.length
  if (count > 18) return count * 42
  if (!isWideEnough.value && count > 8) return Math.max(count * 36, 520)
  return undefined
})

const yAxisLabel = computed(() =>
  activeTab.value === 'activity'
    ? t('aiWorkflow.usage.axis.sessions')
    : t('aiWorkflow.usage.axis.tokens'),
)

const chartAriaLabel = computed(() =>
  activeTab.value === 'activity'
    ? t('aiWorkflow.usage.ariaActivityChart', { months: monthsCount.value })
    : t('aiWorkflow.usage.ariaTokenChart', { start: tokenStart.value }),
)

function formatAxisValue(value: number) {
  if (activeTab.value === 'tokens') {
    if (value === 0) return '0'
    return value >= 10 ? `${Math.round(value)}M` : `${Number(value.toFixed(1))}M`
  }
  return String(Math.round(value))
}

function lookupMonth(label?: string) {
  if (!label) return undefined
  return monthMap.value.get(label)
}

function tooltipMonthTitle(label?: string) {
  const rec = lookupMonth(label)
  return rec ? rec.month : (label ?? '')
}

function isPartialLabel(label?: string) {
  const rec = lookupMonth(label)
  return Boolean(rec && isLatestPartial.value && rec.month === latestMonth.value)
}

function visibleTooltipRows(rows: TooltipRowItem[]) {
  const nonZero = rows.filter(r => r.value !== '0' && r.value !== '0M' && r.value !== '0.0M')
  return nonZero.length ? nonZero : rows
}

function formatTooltipTotal(rec: AiUsageMonthlyRecord) {
  if (activeTab.value === 'activity') {
    return t('aiWorkflow.usage.tooltip.sessionsUnit', { count: rec.sessions })
  }
  const m = toMillions(rec.totalTokens)
  return `${m.toFixed(1)}M`
}
</script>
