<template>
  <SectionShell
    id="experience"
    :index="index"
    :rule="hasAiWorkflow ? 'none' : 'hair'"
    :title="t('section.experience')"
    :eyebrow="t('sectionHeader.experience.eyebrow')"
    :intro="t('sectionHeader.experience.intro')"
  >
    <div v-for="exp in companies" :key="exp.company" class="not-first:mt-16">
      <!-- Company header: logo, name, shared period badge + total tenure -->
      <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-default pb-5">
        <div class="flex min-w-0 items-center gap-3">
          <img :src="exp.logo" alt="" class="size-10 shrink-0 object-contain">
          <h3 class="text-xl font-semibold tracking-tight text-highlighted">
            {{ exp.company }}
          </h3>
        </div>
        <div class="flex flex-wrap items-center gap-2.5">
          <ProjectMeta v-if="exp.totalPeriod" :period="exp.totalPeriod" />
          <span
            v-if="exp.tenure"
            class="font-mono text-xs font-medium tabular-nums text-muted"
          >
            {{ exp.tenure }}
          </span>
        </div>
      </div>

      <!-- Positions card timeline (Plan B: left UTimeline rail + right ContentPanel card per role) -->
      <UTimeline
        :items="exp.timelineItems"
        :model-value="0"
        color="primary"
        size="lg"
        class="mt-8"
        :ui="{
          root: 'gap-0',
          item: 'gap-3 sm:gap-5',
          container: 'gap-0',
          indicator: [
            'relative z-10 rounded-lg border border-default bg-surface text-muted font-mono font-semibold ring-0',
            'shadow-[0_1px_2px_rgba(20,23,28,0.05)] dark:shadow-[0_2px_6px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.05)]',
            'group-data-[state=active]:border-primary group-data-[state=active]:bg-primary group-data-[state=active]:text-inverted',
            'group-data-[state=active]:ring-4 group-data-[state=active]:ring-accent-soft',
          ],
          separator: 'w-px rounded-none bg-(--ui-border-accented)',
          wrapper: 'mt-0 min-w-0 flex-1 pb-5 sm:pb-6 group-last:pb-0',
        }"
      >
        <template #indicator="{ item }">
          <span aria-hidden="true" class="font-mono text-xs font-semibold tracking-wider">
            {{ item.roman }}
          </span>
        </template>

        <template #wrapper="{ item }">
          <ContentPanel
            as="article"
            padding="md"
            :active="item.isActive"
            class="max-sm:p-4"
          >
            <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <h4 class="text-lg font-semibold tracking-tight text-highlighted">
                {{ item.title }}
              </h4>
              <ProjectMeta :period="item.period" />
            </div>

            <ul v-if="item.descriptions?.length" class="mt-3.5 space-y-2">
              <li
                v-for="(description, j) in item.descriptions"
                :key="j"
                class="grid grid-cols-[1rem_minmax(0,1fr)] gap-x-2"
              >
                <span aria-hidden="true" class="mt-[0.85em] block h-px w-2.5 bg-accented" />
                <p class="body-copy max-w-2xl text-default">
                  {{ description }}
                </p>
              </li>
            </ul>

            <TechTagList
              v-if="item.technologies?.length"
              :items="item.technologies"
              :label="t('project.stack')"
              class="mt-4 border-t border-muted pt-3.5"
            />
          </ContentPanel>
        </template>
      </UTimeline>
    </div>

    <!-- Education subsection (Plan A: anchored below career timeline) -->
    <div
      v-if="educationList.length"
      class="mt-14 border-t border-default pt-10"
    >
      <h3 class="ledger-label text-muted">
        {{ t('education.label') }}
      </h3>

      <div class="mt-5 space-y-4">
        <ContentPanel
          v-for="edu in educationList"
          :key="`${edu.school}-${edu.degree}`"
          as="article"
          padding="md"
        >
          <div class="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
            <div class="flex min-w-0 items-start gap-3.5">
              <span
                aria-hidden="true"
                class="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-accent-soft text-primary"
              >
                <UIcon name="lucide:graduation-cap" class="size-5" />
              </span>
              <div class="min-w-0">
                <h4 class="text-lg font-semibold leading-snug tracking-tight text-highlighted">
                  {{ edu.school }}
                </h4>
                <p class="mt-0.5 text-sm leading-6 text-toned">
                  {{ edu.degree }}
                </p>
              </div>
            </div>

            <ProjectMeta
              v-if="edu.period"
              :period="edu.period"
              status="ended"
              class="shrink-0"
            />
          </div>

          <p
            v-if="edu.thesis"
            class="mt-4 border-t border-muted pt-3.5 text-[0.9375rem] leading-7 text-muted"
          >
            <span>{{ t('education.thesis') }}{{ t('punct.colon') }}</span>
            <ULink
              v-if="edu.thesis.link"
              :to="edu.thesis.link"
              target="_blank"
              class="inline-flex items-baseline gap-1 text-default underline decoration-accented underline-offset-4 hover:text-primary hover:decoration-current"
            >
              {{ t('punct.quoteOpen') }}{{ edu.thesis.title }}{{ t('punct.quoteClose') }}
              <UIcon name="i-lucide-arrow-up-right" class="size-3.5 self-center" aria-hidden="true" />
              <span class="sr-only">{{ t('punct.parenOpen') }}{{ t('a11y.externalLink') }}{{ t('punct.parenClose') }}</span>
            </ULink>
            <span v-else class="text-default">{{ t('punct.quoteOpen') }}{{ edu.thesis.title }}{{ t('punct.quoteClose') }}</span>
          </p>
        </ContentPanel>
      </div>
    </div>
  </SectionShell>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'
import type { Period } from '~/types/resume'

defineProps<{
  index?: string
}>()

const { t } = useI18n()
const resumeStore = useResumeStore()

const hasAiWorkflow = computed(() => Boolean(resumeStore.aiWorkflow))
const educationList = computed(() => resumeStore.education ?? [])

const companies = computed(() =>
  resumeStore.sortedExperiences.map((exp) => {
    // Data is stored oldest -> newest; display newest first
    const positions = [...exp.positions].reverse()
    const first = exp.positions[0]
    const last = exp.positions[exp.positions.length - 1]
    const startYear = Number.parseInt(first?.period.start ?? '', 10)
    const years = Number.isNaN(startYear) ? 0 : new Date().getFullYear() - startYear
    const totalPeriod: Period | undefined = first && last
      ? { start: first.period.start, end: last.period.end }
      : undefined

    const timelineItems = positions.map((pos, idx) => ({
      roman: toRoman(positions.length - idx),
      isActive: idx === 0,
      title: pos.title,
      period: pos.period,
      date: formatPeriod(pos.period),
      descriptions: pos.descriptions,
      technologies: pos.technologies,
    }))

    return {
      company: exp.company,
      logo: exp.logo,
      totalPeriod,
      tenure: years > 0 ? t('experience.tenure', { years }) : '',
      timelineItems,
    }
  }),
)
</script>
