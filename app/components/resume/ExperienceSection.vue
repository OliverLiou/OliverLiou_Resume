<template>
  <section id="experience" class="bg-muted">
    <UContainer class="max-w-5xl py-16 sm:py-20">
      <SectionHeader
        :eyebrow="t('sectionHeader.experience.eyebrow')"
        :title="t('section.experience')"
        :intro="t('sectionHeader.experience.intro')"
      />

      <div v-for="exp in experiences" :key="exp.company">
        <div class="flex items-center gap-3">
          <img
            :src="exp.logo"
            :alt="`${exp.company} logo`"
            class="size-10 object-contain"
          >
          <span class="text-xl font-bold tracking-tight text-default">
            {{ exp.company }}
          </span>
        </div>

        <UTimeline
          size="3xl"
          reverse
          :items="setTimeLineItems(exp.positions)"
          :model-value="0"
          class="mt-8 max-w-3xl"
        >
          <template #description="{ item }">
            <ul v-if="item.descriptions?.length" class="list-disc space-y-1 ps-5 text-base leading-7 text-default">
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
                variant="subtle"
                size="sm"
              />
            </div>
          </template>
        </UTimeline>
      </div>
    </UContainer>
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
