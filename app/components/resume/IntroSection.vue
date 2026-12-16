<template>
  <SectionShell
    id="about"
    :index="index"
    :title="t('section.about')"
    rail-as="p"
    labelledby="about-name"
  >
    <template #rail>
      <UAvatar
        :src="profile?.avatar"
        :alt="profile?.name"
        class="mt-8 hidden lg:inline-flex"
        :ui="{ root: 'size-36 rounded-sm ring-1 ring-default', image: 'rounded-sm' }"
      />
    </template>

    <div class="flex items-center gap-4">
      <UAvatar
        :src="profile?.avatar"
        :alt="profile?.name"
        class="lg:hidden"
        :ui="{ root: 'size-16 rounded-sm ring-1 ring-default', image: 'rounded-sm' }"
      />
      <p class="ledger-label text-primary">
        {{ profile?.role }}
      </p>
    </div>

    <h1
      id="about-name"
      class="mt-5 text-[clamp(2.5rem,5vw,3.5rem)] font-semibold leading-[1.1] tracking-tight text-highlighted"
    >
      {{ profile?.name }}
    </h1>
    <p class="mt-5 max-w-2xl text-pretty text-[1.375rem] font-medium leading-snug text-toned">
      {{ profile?.headline }}
    </p>

    <!-- Concise bullet summary with semantic icons (falls back to description paragraph if omitted) -->
    <ul
      v-if="normalizedSummaryPoints.length"
      class="mt-5 max-w-2xl space-y-3"
    >
      <li
        v-for="(point, i) in normalizedSummaryPoints"
        :key="i"
        class="flex items-start gap-3"
      >
        <span
          aria-hidden="true"
          class="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded border border-primary/15 bg-accent-soft text-primary"
        >
          <UIcon :name="point.icon" class="size-3.5" />
        </span>
        <p class="text-[0.96875rem] leading-7 text-default">
          {{ point.text }}
        </p>
      </li>
    </ul>
    <p v-else class="body-copy mt-5 max-w-2xl text-pretty text-default">
      {{ profile?.description }}
    </p>

    <!-- Key numbers (annual-report KPI row inside ContentPanel) -->
    <ContentPanel
      v-if="profile?.stats?.length"
      padding="md"
      class="mt-10"
    >
      <MetricGrid
        :items="profile.stats"
        variant="kpi"
      />
    </ContentPanel>

    <!-- CTAs -->
    <div v-if="primaryLink || secondaryLink" class="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
      <UButton
        v-if="primaryLink"
        v-bind="primaryLink"
        size="lg"
        :ui="{ base: 'px-5' }"
      />
      <UButton
        v-if="secondaryLink"
        :label="secondaryLink.label"
        :to="secondaryLink.to"
        color="neutral"
        variant="link"
        size="lg"
        trailing-icon="i-lucide-arrow-right"
        :ui="{ base: 'px-0 text-highlighted hover:text-primary', trailingIcon: 'size-4' }"
      />
    </div>
  </SectionShell>
</template>

<script setup lang="ts">
import type { ButtonProps } from '@nuxt/ui'
import { useResumeStore } from '~/stores/resume'

defineProps<{
  index?: string
}>()

const { t } = useI18n()
const resumeStore = useResumeStore()

const profile = computed(() => resumeStore.profile)

const primaryLink = computed<ButtonProps | undefined>(() => profile.value?.links?.[0])
const secondaryLink = computed<ButtonProps | undefined>(() => profile.value?.links?.[1])

const normalizedSummaryPoints = computed(() =>
  (profile.value?.summaryPoints ?? []).map(point =>
    typeof point === 'string'
      ? { text: point, icon: 'lucide:circle-check' }
      : { text: point.text, icon: point.icon || 'lucide:circle-check' },
  ),
)
</script>
