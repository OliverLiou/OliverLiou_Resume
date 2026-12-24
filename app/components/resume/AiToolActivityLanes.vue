<template>
  <div>
    <div ref="scrollRef" class="overflow-x-auto pb-1">
      <table class="w-full min-w-max border-separate border-spacing-x-1 border-spacing-y-1.5 font-mono text-xs">
        <caption class="sr-only">
          {{ t('aiWorkflow.usage.lanes.caption') }}
        </caption>

        <thead>
          <tr class="text-dimmed">
            <th
              scope="col"
              class="sticky left-0 z-10 w-36 min-w-36 bg-surface pe-2 text-start text-[11px] font-medium sm:w-44 sm:min-w-44"
            >
              {{ t('aiWorkflow.usage.lanes.toolHeader') }}
            </th>
            <th
              v-for="(row, i) in months"
              :key="row.month"
              scope="col"
              class="min-w-10 px-0.5 text-center text-[11px] font-medium tabular-nums"
              :class="isYearStart(row.month, i) && 'border-l-2 border-accented'"
            >
              {{ formatMonth(row.month) }}
            </th>
            <th scope="col" class="min-w-12 ps-2 text-end text-[11px] font-medium">
              {{ t('aiWorkflow.usage.lanes.totalHeader') }}
            </th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="tool in tools" :key="tool">
            <th
              scope="row"
              class="sticky left-0 z-10 w-36 min-w-36 bg-surface pe-2 text-start font-medium text-toned sm:w-44 sm:min-w-44"
            >
              <span class="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  class="size-2 shrink-0 rounded-[2px]"
                  :style="{ backgroundColor: AI_TOOL_COLORS[tool] }"
                />
                <span class="leading-tight">{{ t(`aiWorkflow.usage.tools.${tool}`) }}</span>
              </span>
            </th>
            <td
              v-for="(row, i) in months"
              :key="row.month"
              class="px-0.5"
              :class="isYearStart(row.month, i) && 'border-l-2 border-accented'"
            >
              <span
                class="mx-auto grid h-8 min-w-9 place-items-center rounded-[3px] text-[11px] font-medium tabular-nums"
                :class="cellClass(row.byTool[tool].activeDays)"
                :style="cellStyle(tool, row.byTool[tool].activeDays)"
              >
                <template v-if="row.byTool[tool].activeDays">{{ row.byTool[tool].activeDays }}</template>
                <template v-else>
                  <span aria-hidden="true">·</span>
                  <span class="sr-only">0</span>
                </template>
              </span>
            </td>
            <td class="ps-2 text-end font-semibold text-highlighted tabular-nums">
              {{ toolTotal(tool) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Intensity legend (values are also printed in every cell) -->
    <div class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] text-muted">
      <span>{{ t('aiWorkflow.usage.lanes.legendLabel') }}</span>
      <ul class="flex items-center gap-1" aria-hidden="true">
        <li
          v-for="level in legendLevels"
          :key="level.label"
          class="flex items-center gap-1"
        >
          <span
            class="grid h-4 w-6 place-items-center rounded-[2px]"
            :class="cellClass(level.sample)"
            :style="cellStyle('copilot', level.sample)"
          />
          <span class="me-1.5 tabular-nums">{{ level.label }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AiUsageMonthlyItem, AiUsageToolKey } from '~/types/resume'

const props = defineProps<{
  months: AiUsageMonthlyItem[]
  tools: AiUsageToolKey[]
  formatMonth: (month: string) => string
}>()

const { t } = useI18n()
const scrollRef = ref<HTMLElement | null>(null)

/** Active days → intensity level 0–4 (0 / 1–3 / 4–7 / 8–14 / 15+) */
function levelOf(days: number) {
  if (days <= 0) return 0
  if (days <= 3) return 1
  if (days <= 7) return 2
  if (days <= 14) return 3
  return 4
}

const LEVEL_MIX = [0, 24, 40, 60, 100]

const legendLevels = [
  { label: '0', sample: 0 },
  { label: '1–3', sample: 1 },
  { label: '4–7', sample: 4 },
  { label: '8–14', sample: 8 },
  { label: '15+', sample: 15 },
]

function cellStyle(tool: AiUsageToolKey, days: number) {
  const level = levelOf(days)
  if (!level) return undefined
  return { backgroundColor: `color-mix(in srgb, ${AI_TOOL_COLORS[tool]} ${LEVEL_MIX[level]}%, transparent)` }
}

function cellClass(days: number) {
  const level = levelOf(days)
  if (!level) return 'border border-dashed border-accented text-dimmed'
  return level === 4 ? 'text-inverted' : 'text-highlighted'
}

/** A January column after the first one gets a year divider */
function isYearStart(month: string, i: number) {
  return i > 0 && month.endsWith('-01')
}

function toolTotal(tool: AiUsageToolKey) {
  return props.months.reduce((sum, row) => sum + row.byTool[tool].activeDays, 0)
}

function scrollToLatest() {
  nextTick(() => {
    const el = scrollRef.value
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = el.scrollWidth - el.clientWidth
  })
}

onMounted(scrollToLatest)
watch(() => props.months.length, scrollToLatest)
</script>
