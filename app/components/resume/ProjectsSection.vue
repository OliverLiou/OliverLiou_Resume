<template>
  <section id="projects" class="bg-elevated py-16">
    <div class="container mx-auto px-4">
      <h2 class="mb-8 text-center text-3xl font-bold text-default">
        {{ t('section.projects') }}
      </h2>

      <div v-if="listedProjects.length" class="space-y-8">
        <!-- Detailed card: second-generation quotation system -->
        <div
          v-for="project in detailedProjects"
          :id="project.name === '快速報價系統' || project.name === 'Quickly Price Quotation Program' ? 'project-quick-quote' : undefined"
          :key="project.name"
        >
          <FeaturedProjectCard :project="project" />
        </div>

        <!-- Compact cards -->
        <div class="grid gap-6 md:grid-cols-2">
          <article
            v-for="project in compactProjects"
            :key="project.name"
            class="rounded-xl border border-default bg-default p-6"
          >
            <h3 class="text-xl font-bold text-default">
              {{ project.name }}
            </h3>
            <p v-if="project.period" class="mt-1 flex items-center gap-1 text-sm text-muted">
              <UIcon name="lucide:calendar" class="size-4" />
              {{ formatPeriod(project.period) }}
            </p>
            <p class="mt-3 text-base text-default">
              {{ project.description }}
            </p>
            <div v-if="project.technologies?.length" class="mt-3 flex flex-wrap gap-1.5">
              <UBadge
                v-for="tech in project.technologies"
                :key="tech"
                :label="tech"
                variant="outline"
                color="neutral"
                size="md"
              />
            </div>
            <div v-if="project.features?.length" class="mt-4">
              <h4 class="text-sm font-semibold text-muted">
                {{ t('project.keyFeature') }}
              </h4>
              <p class="mt-1 text-base text-default">
                <strong>{{ project.features[0].label }}：</strong>{{ project.features[0].description }}
              </p>
            </div>
          </article>
        </div>
      </div>

      <p v-else class="text-center text-muted">
        {{ t('common.noData') }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'
import type { Period } from '~/types/resume'

const { t } = useI18n()
const resumeStore = useResumeStore()

const listedProjects = computed(() => resumeStore.listedProjects)
const detailedProjects = computed(() => listedProjects.value.filter(p => p.detailed))
const compactProjects = computed(() => listedProjects.value.filter(p => !p.detailed))

const formatPeriod = (period: Period) => `${period.start} ~ ${period.end}`
</script>
