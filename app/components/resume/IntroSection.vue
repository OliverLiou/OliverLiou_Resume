<template>
  <section id="about" class="py-20 sm:py-24">
    <div class="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
      <!-- Left: positioning, numbers, traits, CTAs -->
      <div>
        <p class="text-lg font-semibold text-primary">
          {{ profile?.role }}
        </p>
        <h1 class="mt-2 text-4xl font-bold text-default sm:text-5xl">
          {{ profile?.name }}
        </h1>
        <p class="mt-4 text-xl text-muted">
          {{ profile?.headline }}
        </p>
        <p class="mt-3 max-w-xl text-base text-muted">
          {{ profile?.description }}
        </p>

        <!-- Key numbers -->
        <div v-if="profile?.stats?.length" class="mt-8 flex gap-8 sm:gap-12">
          <div v-for="stat in profile.stats" :key="stat.label" class="text-center sm:text-left">
            <div class="text-3xl font-bold text-default">
              {{ stat.value }}
            </div>
            <div class="mt-1 text-sm text-muted">
              {{ stat.label }}
            </div>
          </div>
        </div>

        <!-- Traits -->
        <div v-if="profile?.features?.length" class="mt-8 grid gap-4 sm:grid-cols-3">
          <div v-for="feature in profile.features" :key="feature.title" class="flex flex-col gap-1">
            <div class="flex items-center gap-2 font-semibold text-default">
              <UIcon v-if="feature.icon" :name="feature.icon" class="size-4 text-primary" />
              {{ feature.title }}
            </div>
            <p class="text-sm text-muted">
              {{ feature.description }}
            </p>
          </div>
        </div>

        <!-- CTAs -->
        <div v-if="profile?.links?.length" class="mt-8 flex flex-wrap gap-3">
          <UButton v-for="link in profile.links" :key="link.label" v-bind="link" />
        </div>

        <!-- Education (one line) -->
        <p v-if="education" class="mt-10 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
          <UIcon name="lucide:graduation-cap" class="size-4" />
          <span>{{ education.school }} {{ education.degree }}（{{ education.period.start }}–{{ education.period.end }}）</span>
          <UButton
            v-if="education.thesis?.link"
            :to="education.thesis.link"
            target="_blank"
            variant="link"
            size="xs"
            :label="`《${education.thesis.title}》`"
          />
        </p>
      </div>

      <!-- Right: avatar -->
      <div class="flex justify-center lg:justify-end">
        <UAvatar
          :src="profile?.avatar"
          class="size-40 ring ring-default ring-offset-3 ring-offset-bg sm:size-48"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'

const resumeStore = useResumeStore()

const profile = computed(() => resumeStore.profile)
const education = computed(() => resumeStore.education?.[0])
</script>
