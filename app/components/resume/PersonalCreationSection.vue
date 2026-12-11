<template>
  <section v-if="personalWorks.length" id="personal-creation" class="py-16">
    <h2 class="text-center text-3xl font-bold text-default">
      {{ t('section.personalCreation') }}
    </h2>
    <p class="mt-3 text-center text-base text-muted">
      {{ t('personalCreation.subtitle') }}
    </p>

    <div class="mt-8 grid gap-6 md:grid-cols-2">
      <article
        v-for="work in personalWorks"
        :key="work.title"
        class="overflow-hidden rounded-xl border border-default bg-elevated"
      >
        <video
          v-if="work.videoUrl"
          :src="work.videoUrl"
          controls
          preload="metadata"
          class="aspect-video w-full bg-black"
        />
        <div class="p-6">
          <h3 class="text-xl font-bold text-default">
            {{ work.title }}
          </h3>
          <p class="mt-2 text-base text-muted">
            {{ work.description }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'

const { t } = useI18n()
const resumeStore = useResumeStore()

const personalWorks = computed(() => resumeStore.personalWorks)
</script>
