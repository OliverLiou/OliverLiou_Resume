<template>
  <UCard
    variant="outline"
    :ui="{
      header: 'border-b-0 p-6 pb-0 sm:p-8 sm:pb-0',
      body: 'p-6 pt-5 sm:p-8 sm:pt-6',
      footer: 'p-6 pt-5 sm:p-8 sm:pt-6',
    }"
  >
    <!-- Header: name, feature, tech stack -->
    <template #header>
      <h3 class="text-xl font-bold tracking-tight text-default sm:text-2xl">
        {{ project.name }}
      </h3>
      <p v-if="project.tagline" class="mt-1.5 text-base leading-7 text-muted">
        {{ project.tagline }}
      </p>
      <div v-if="project.technologies?.length" class="mt-4 flex flex-wrap gap-1.5">
        <UBadge
          v-for="tech in project.technologies"
          :key="tech"
          :label="tech"
          variant="subtle"
          color="neutral"
          size="sm"
        />
      </div>
    </template>

    <!-- Background (short) -->
    <p v-if="project.background" class="max-w-3xl text-base leading-7 text-default">
      {{ project.background }}
    </p>

    <!-- Key metrics -->
    <div
      v-if="project.metrics?.length"
      class="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4"
    >
      <div v-for="metric in project.metrics" :key="metric.label">
        <div class="text-2xl font-bold text-primary">
          {{ metric.value }}
        </div>
        <div class="mt-1 text-xs leading-5 text-muted">
          {{ metric.label }}
        </div>
      </div>
    </div>

    <!-- Core highlights (one line each) -->
    <ProjectHighlights
      v-if="project.highlights?.length"
      :highlights="project.highlights"
      class="mt-7"
    />

    <!-- Footer: deep dive + follow-up -->
    <template #footer>
      <div class="space-y-4">
        <ProjectDeepDive
          v-if="project.deepDive?.length"
          :items="project.deepDive"
          :metrics="project.deepDiveMetrics"
        />
        <p
          v-if="project.followUp"
          class="flex flex-wrap items-baseline gap-x-2 text-sm leading-6 text-muted"
        >
          <span>{{ project.followUp.text }}</span>
          <UButton
            :to="project.followUp.linkTo"
            variant="link"
            size="sm"
            class="px-0"
            trailing-icon="i-lucide-arrow-down"
            :label="project.followUp.linkText"
          />
        </p>
      </div>
    </template>
  </UCard>
</template>

<script setup lang="ts">
import type { Project } from '~/types/resume'

defineProps<{
  project: Project
}>()
</script>
