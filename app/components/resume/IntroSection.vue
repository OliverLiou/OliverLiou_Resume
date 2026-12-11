<template>
  <section id="about" class="bg-default">
    <UContainer class="max-w-5xl py-16 sm:py-24">
      <div class="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
        <!-- Left: positioning, numbers, CTAs -->
        <div class="order-2 lg:order-1">
          <p class="text-sm font-semibold tracking-[0.2em] text-primary uppercase">
            {{ profile?.role }}
          </p>
          <h1 class="mt-3 text-5xl font-bold tracking-tight text-default sm:text-6xl">
            {{ profile?.name }}
          </h1>
          <p class="mt-4 text-xl text-muted">
            {{ profile?.headline }}
          </p>
          <p class="mt-3 max-w-xl text-base leading-7 text-muted">
            {{ profile?.description }}
          </p>

          <!-- Key numbers -->
          <div
            v-if="profile?.stats?.length"
            class="mt-10 flex divide-x divide-default"
          >
            <div
              v-for="stat in profile.stats"
              :key="stat.label"
              class="px-6 first:pl-0"
            >
              <div class="text-2xl font-bold text-default">
                {{ stat.value }}
              </div>
              <div class="mt-1 text-xs text-muted">
                {{ stat.label }}
              </div>
            </div>
          </div>

          <!-- CTAs -->
          <div v-if="profile?.links?.length" class="mt-10 flex flex-wrap gap-3">
            <UButton v-for="link in profile.links" :key="link.label" v-bind="link" />
          </div>

          <!-- Education (footnote) -->
          <p
            v-if="education"
            class="mt-12 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-default pt-6 text-sm text-muted"
          >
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
        <div class="order-1 lg:order-2">
          <UAvatar
            :src="profile?.avatar"
            class="size-24 ring ring-default ring-offset-3 ring-offset-bg sm:size-32 lg:size-40"
          />
        </div>
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'

const resumeStore = useResumeStore()

const profile = computed(() => resumeStore.profile)
const education = computed(() => resumeStore.education?.[0])
</script>
