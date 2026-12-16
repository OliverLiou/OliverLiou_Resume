<template>
  <SectionShell
    v-if="personalWorks.length"
    id="personal-creation"
    :index="index"
    rule="hair"
    :title="t('section.personalCreation')"
    :eyebrow="t('sectionHeader.personalCreation.eyebrow')"
    :intro="t('sectionHeader.personalCreation.intro')"
  >
    <div class="grid gap-x-8 gap-y-12 md:grid-cols-2">
      <article v-for="(work, i) in personalWorks" :key="work.title">
        <video
          v-if="work.videoUrl"
          :src="work.videoUrl"
          controls
          preload="none"
          class="aspect-video w-full rounded-sm border border-default bg-black"
        />
        <div class="mt-4 flex items-baseline gap-3">
          <span aria-hidden="true" class="ledger-label tabular-nums text-muted">PW-{{ padIndex(i + 1) }}</span>
          <span v-if="work.badge" class="ledger-label text-primary">{{ work.badge }}</span>
        </div>
        <h3 class="mt-2 text-lg font-semibold tracking-tight text-highlighted">
          {{ work.title }}
        </h3>
        <p class="body-copy mt-2 text-default">
          {{ work.description }}
        </p>
      </article>
    </div>
  </SectionShell>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'

defineProps<{
  index?: string
}>()

const { t } = useI18n()
const resumeStore = useResumeStore()

const personalWorks = computed(() => resumeStore.personalWorks)
</script>
