<template>
  <section id="experience" class="py-16">
    <h2 class="mb-8 text-center text-3xl font-bold text-default">
      {{ t('section.experience') }}
    </h2>

    <div v-if="experiences && experiences.length > 0" class="flex justify-center">
      <UPageCard v-for="exp in experiences" :key="exp.company" variant="naked">
        <template #header>
          <div class="flex items-center justify-center">
            <img
              :src="exp.logo"
              :alt="`${exp.company} logo`"
              class="h-8 w-8 object-contain md:h-12 md:w-12"
            >
            <span class="ml-3 text-xl font-bold text-default">
              {{ exp.company }}
            </span>
          </div>
        </template>
        <template #description>
          <UTimeline
            size="3xl"
            reverse
            :items="setTimeLineItems(exp.positions)"
            :model-value="0"
          >
            <template #description="{ item }">
              <ul v-if="item.descriptions?.length" class="list-disc space-y-1 ps-5 text-base text-default">
                <li v-for="(description, index) in item.descriptions" :key="index">
                  {{ description }}
                </li>
              </ul>
              <div v-if="item.technologies?.length" class="mt-3 flex flex-wrap gap-1.5">
                <UBadge
                  v-for="(technology, index) in item.technologies"
                  :key="index"
                  :label="technology"
                  color="neutral"
                  variant="outline"
                />
              </div>
            </template>
          </UTimeline>
        </template>
      </UPageCard>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'
import type { TimelineItem } from '@nuxt/ui'

const { t } = useI18n()
const resumeStore = useResumeStore()

const experiences = computed(() => resumeStore.sortedExperiences)

const setTimeLineItems = (positions: TimelineItem[]) => {
  return positions.map(p => {
    return {
      date: `${p.period.start} - ${p.period.end}`,
      title: p.title,
      icon: p.icon || 'i-heroicons-briefcase',
      descriptions: p.descriptions,
      technologies: p.technologies,
    }
  })
}
</script>
