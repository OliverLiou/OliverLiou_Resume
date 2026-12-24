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
      {{ t('aiWorkflow.usage.intro') }}
    </p>

    <!-- ① KPI strip: every value is derived from the dataset -->
    <MetricGrid
      :items="kpiItems"
      variant="feature"
      emphasize-first
      class="mt-6 sm:grid-cols-4"
    />

    <!-- ② View switcher + range filter + legend -->
    <div class="mt-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-default">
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
          list: 'w-auto gap-5 sm:gap-6 border-b-0 p-0',
          trigger: 'px-0 py-2.5 text-[0.8125rem] sm:text-sm font-medium rounded-none whitespace-nowrap',
          indicator: 'h-0.5 rounded-none',
        }"
      />

      <div class="flex flex-wrap items-center gap-x-4 gap-y-2 pb-2.5">
        <ul
          v-if="activeTab === 'tokens'"
          class="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-toned"
        >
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

        <USelect
          v-if="hasRangeFilter"
          v-model="range"
          :items="rangeOptions"
          size="xs"
          color="neutral"
          variant="outline"
          :aria-label="t('aiWorkflow.usage.range.ariaLabel')"
          class="w-32 font-mono"
        />
      </div>
    </div>

    <!-- ③ Tab 1: monthly token stacked bars -->
    <div
      v-if="activeTab === 'tokens'"
      ref="scrollContainerRef"
      class="mt-5 overflow-x-auto pb-1"
    >
      <UChart
        type="bar"
        stacked
        :data="chartData"
        index="month"
        :categories="categories"
        :height="248"
        :width="chartWidth"
        :thickness="barThickness"
        :legend="false"
        :grid="true"
        :y-label="t('aiWorkflow.usage.axis.tokens')"
        :format="formatAxisValue"
        :aria-label="t('aiWorkflow.usage.ariaTokenChart', { start: startLabel })"
        :ui="{
          root: 'font-mono text-xs',
          tooltip: 'rounded-lg border border-default bg-surface px-3 py-2 shadow-sm dark:shadow-[0_4px_12px_rgba(0,0,0,0.32)]',
        }"
      >
        <template #tooltip="{ title, rows }">
          <div v-if="lookupMonth(title)" class="min-w-48 font-mono text-xs">
            <p class="mb-1.5 flex items-center justify-between gap-3 border-b border-muted pb-1 font-semibold text-highlighted">
              <span class="tabular-nums">{{ lookupMonth(title)!.month }}</span>
              <span
                v-if="isPartialMonth(lookupMonth(title)!.month)"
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

            <dl class="mt-1.5 space-y-0.5 border-t border-muted pt-1.5 text-muted">
              <div class="flex items-center justify-between gap-3">
                <dt>{{ t('aiWorkflow.usage.tooltip.totalTokens') }}</dt>
                <dd class="font-semibold text-highlighted tabular-nums">
                  {{ formatMillions(monthTokens(lookupMonth(title)!)) }}
                </dd>
              </div>
              <div class="flex items-center justify-between gap-3">
                <dt>{{ t('aiWorkflow.usage.tooltip.totalSessions') }}</dt>
                <dd class="font-medium text-toned tabular-nums">
                  {{ t('aiWorkflow.usage.tooltip.sessionsUnit', { count: monthSessions(lookupMonth(title)!) }) }}
                </dd>
              </div>
              <div class="flex items-center justify-between gap-3">
                <dt>{{ t('aiWorkflow.usage.tooltip.activeDays') }}</dt>
                <dd class="font-medium text-toned tabular-nums">
                  {{ t('aiWorkflow.usage.tooltip.daysUnit', { count: lookupMonth(title)!.activeDays }) }}
                </dd>
              </div>
            </dl>
          </div>
        </template>
      </UChart>
    </div>

    <!-- ③ Tab 2: active-day lanes -->
    <AiToolActivityLanes
      v-else
      class="mt-5"
      :months="visibleMonths"
      :tools="tools"
      :format-month="formatShortMonth"
    />

    <!-- ④ Scope footnote -->
    <p class="mt-4 text-xs leading-relaxed text-muted">
      {{ t('aiWorkflow.usage.footnote') }}
    </p>
  </div>
</template>

<script setup lang="ts">
import type { AiUsageMonthlyItem } from '~/types/resume'

type ChartView = 'tokens' | 'lanes'

interface TooltipRowItem {
  label: string
  value: string
  color: string
}

const { t } = useI18n()
const {
  dataset,
  tools,
  hasRangeFilter,
  range,
  rangeOptions,
  visibleMonths,
  isPartialMonth,
  formatShortMonth,
  monthTokens,
  monthSessions,
} = useAiUsage()

const isWideEnough = useMediaQuery('(min-width: 640px)', true)
const activeTab = ref<ChartView>('tokens')
const scrollContainerRef = ref<HTMLElement | null>(null)

const tabItems = computed(() => [
  { label: t('aiWorkflow.usage.tabs.tokens'), value: 'tokens' },
  { label: t('aiWorkflow.usage.tabs.lanes'), value: 'lanes' },
])

const startLabel = computed(() => dataset.meta.rangeStart.replace('-', '/'))

function formatMillions(tokens: number) {
  const value = tokens / 1_000_000
  return `${value.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}M`
}

const kpiItems = computed(() => [
  { value: formatMillions(dataset.kpi.totalTokens), label: t('aiWorkflow.usage.kpi.totalTokens') },
  { value: t('aiWorkflow.usage.kpi.monthsValue', { count: dataset.kpi.monthsCount }), label: t('aiWorkflow.usage.kpi.monthsCount') },
  { value: t('aiWorkflow.usage.kpi.daysValue', { count: dataset.kpi.activeDays }), label: t('aiWorkflow.usage.kpi.activeDays') },
  { value: dataset.kpi.uniqueSessions.toLocaleString('en-US'), label: t('aiWorkflow.usage.kpi.uniqueSessions') },
])

const categories = computed(() =>
  tools.map(key => ({
    key,
    label: t(`aiWorkflow.usage.tools.${key}`),
    color: AI_TOOL_COLORS[key],
  })),
)

const monthMap = computed(() => {
  const map = new Map<string, AiUsageMonthlyItem>()
  for (const row of visibleMonths.value) map.set(formatShortMonth(row.month), row)
  return map
})

const chartData = computed(() =>
  visibleMonths.value.map(row => ({
    month: formatShortMonth(row.month),
    ...Object.fromEntries(tools.map(key => [key, Number((row.byTool[key].tokens / 1_000_000).toFixed(2))])),
  })),
)

// Few months: wider bars; many months or phones: fixed column width + horizontal scroll
const barThickness = computed(() => (chartData.value.length <= 8 ? 36 : 24))
const chartWidth = computed(() => {
  const count = chartData.value.length
  if (count > 12) return count * 44
  if (!isWideEnough.value && count > 8) return Math.max(count * 40, 520)
  return undefined
})

function formatAxisValue(value: number) {
  if (value === 0) return '0'
  return value >= 10 ? `${Math.round(value)}M` : `${Number(value.toFixed(1))}M`
}

function lookupMonth(label?: string) {
  return label ? monthMap.value.get(label) : undefined
}

function visibleTooltipRows(rows: TooltipRowItem[]) {
  const nonZero = rows.filter(r => !/^0(?:\.0+)?M?$/.test(r.value))
  return nonZero.length ? nonZero : rows
}

function scrollToLatestMonth() {
  nextTick(() => {
    requestAnimationFrame(() => {
      const el = scrollContainerRef.value
      if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = el.scrollWidth - el.clientWidth
    })
  })
}

onMounted(scrollToLatestMonth)
watch([activeTab, isWideEnough, range], scrollToLatestMonth)
</script>
