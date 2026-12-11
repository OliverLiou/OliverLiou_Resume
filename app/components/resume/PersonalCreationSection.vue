<template>
  <section v-if="personalWorks.length" id="personal-creation" class="bg-default">
    <UContainer class="max-w-5xl py-16 sm:py-20">
      <SectionHeader
        :eyebrow="t('sectionHeader.personalCreation.eyebrow')"
        :title="t('section.personalCreation')"
        :intro="t('sectionHeader.personalCreation.intro')"
      />

      <div class="grid gap-6 md:grid-cols-2">
        <article
          v-for="work in personalWorks"
          :key="work.title"
          class="overflow-hidden rounded-xl border border-default bg-muted"
        >
          <video
            v-if="work.videoUrl"
            :src="work.videoUrl"
            controls
            preload="metadata"
            class="aspect-video w-full bg-black"
          />
          <div class="p-6">
            <h3 class="text-xl font-bold tracking-tight text-default">
              {{ work.title }}
            </h3>
            <p class="mt-2 text-base leading-7 text-muted">
              {{ work.description }}
            </p>
          </div>
        </article>
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'

const { t } = useI18n()
const resumeStore = useResumeStore()

const personalWorks = computed(() => resumeStore.personalWorks)
</script>
