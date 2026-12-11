<template>
  <article class="rounded-xl border border-default bg-elevated p-6 sm:p-8">
    <!-- 1. Name + feature -->
    <h3 class="text-2xl font-bold text-default">
      {{ project.name }}
    </h3>
    <p v-if="project.tagline" class="mt-2 text-base text-muted">
      {{ project.tagline }}
    </p>

    <!-- 2. Background -->
    <p v-if="project.background" class="mt-4 text-base text-default">
      {{ project.background }}
    </p>

    <!-- 3. Tech stack -->
    <div v-if="project.technologies?.length" class="mt-4 flex flex-wrap gap-1.5">
      <UBadge
        v-for="tech in project.technologies"
        :key="tech"
        :label="tech"
        variant="outline"
        color="neutral"
        size="md"
      />
    </div>

    <!-- 4. Key metrics -->
    <div v-if="project.metrics?.length" class="mt-6">
      <h4 class="text-sm font-semibold text-muted">
        {{ t('featured.metrics') }}
      </h4>
      <div class="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
        <div
          v-for="metric in project.metrics"
          :key="metric.label"
          class="rounded-lg bg-muted px-4 py-3"
        >
          <div class="text-2xl font-bold text-primary">
            {{ metric.value }}
          </div>
          <div class="mt-1 text-xs text-muted">
            {{ metric.label }}
          </div>
        </div>
      </div>
    </div>

    <!-- 5. Core highlights -->
    <div v-if="project.highlights?.length" class="mt-6">
      <h4 class="text-sm font-semibold text-muted">
        {{ t('featured.highlights') }}
      </h4>
      <ul class="mt-3 space-y-3">
        <li v-for="highlight in project.highlights" :key="highlight.label" class="flex gap-2">
          <UIcon name="i-lucide-check" class="mt-0.5 size-5 shrink-0 text-primary" />
          <p class="text-base text-default">
            <strong>{{ highlight.label }}：</strong>{{ highlight.description }}
          </p>
        </li>
      </ul>
    </div>

    <!-- 6. Deep dive (collapsed by default, explicit click) -->
    <UCollapsible
      v-if="(project.deepDive?.length || project.deepDiveMetrics?.length)"
      v-model:open="deepDiveOpen"
      class="mt-6"
    >
      <UButton
        variant="outline"
        color="neutral"
        :trailing-icon="deepDiveOpen ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
        :label="deepDiveOpen ? t('featured.deepDiveClose') : t('featured.deepDive')"
      />
      <template #content>
        <div class="mt-4 space-y-3 rounded-lg bg-muted p-4">
          <ul v-if="project.deepDive?.length" class="list-disc space-y-2 ps-5 text-base text-default">
            <li v-for="(line, index) in project.deepDive" :key="index">
              {{ line }}
            </li>
          </ul>
          <div v-if="project.deepDiveMetrics?.length" class="flex flex-wrap gap-1.5">
            <UBadge
              v-for="metric in project.deepDiveMetrics"
              :key="metric"
              :label="metric"
              variant="subtle"
              color="neutral"
              size="md"
            />
          </div>
        </div>
      </template>
    </UCollapsible>

    <!-- 7. Follow-up (quotation system only) -->
    <div v-if="project.followUp" class="mt-6 rounded-lg border border-default bg-muted p-4">
      <h4 class="text-sm font-semibold text-muted">
        {{ t('featured.followUp') }}
      </h4>
      <p class="mt-2 text-base text-default">
        {{ project.followUp.text }}
      </p>
      <UButton
        :to="project.followUp.linkTo"
        variant="link"
        class="mt-1 px-0"
        trailing-icon="i-lucide-arrow-down"
        :label="project.followUp.linkText"
      />
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Project } from '~/types/resume'

const { t } = useI18n()

const props = defineProps<{
  project: Project
}>()

const deepDiveOpen = ref(false)
</script>
