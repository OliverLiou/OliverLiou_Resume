<template>
  <section id="projects" class="bg-default">
    <UContainer class="max-w-5xl py-16 sm:py-20">
      <SectionHeader
        :eyebrow="t('sectionHeader.projects.eyebrow')"
        :title="t('section.projects')"
        :intro="t('sectionHeader.projects.intro')"
      />

      <div v-if="listedProjects.length" class="divide-y divide-default">
        <article
          v-for="project in listedProjects"
          :id="project.name === '快速報價系統' || project.name === 'Quickly Price Quotation Program' ? 'project-quick-quote' : undefined"
          :key="project.name"
          class="py-8 first:pt-0 last:pb-0"
        >
          <!-- Name + period -->
          <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 class="text-lg font-bold tracking-tight text-default">
              {{ project.name }}
            </h3>
            <span v-if="project.period" class="text-sm text-muted">
              {{ formatPeriod(project.period) }}
            </span>
          </div>

          <!-- One-line summary -->
          <p class="mt-1.5 max-w-3xl text-base leading-7 text-muted">
            {{ project.tagline || project.description }}
          </p>

          <!-- Tech stack -->
          <div v-if="project.technologies?.length" class="mt-3 flex flex-wrap gap-1.5">
            <UBadge
              v-for="tech in project.technologies"
              :key="tech"
              :label="tech"
              variant="subtle"
              color="neutral"
              size="sm"
            />
          </div>

          <!-- Detailed project: background, one-line highlights, deep dive -->
          <template v-if="project.detailed">
            <p v-if="project.background" class="mt-4 max-w-3xl text-base leading-7 text-default">
              {{ project.background }}
            </p>
            <ProjectHighlights
              v-if="project.highlights?.length"
              :highlights="project.highlights"
              class="mt-4"
            />
            <ProjectDeepDive
              v-if="project.deepDive?.length"
              :items="project.deepDive"
              :metrics="project.deepDiveMetrics"
              class="mt-5"
            />
          </template>

          <!-- Compact project: key feature -->
          <p v-else-if="project.features?.length" class="mt-3 max-w-3xl text-base leading-7 text-default">
            <strong>{{ project.features[0].label }}：</strong>{{ project.features[0].description }}
          </p>
        </article>
      </div>

      <p v-else class="text-muted">
        {{ t('common.noData') }}
      </p>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'
import type { Period } from '~/types/resume'

const { t } = useI18n()
const resumeStore = useResumeStore()

const listedProjects = computed(() => resumeStore.listedProjects)

const formatPeriod = (period: Period) => `${period.start} ~ ${period.end}`
</script>
