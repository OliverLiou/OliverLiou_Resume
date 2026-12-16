<template>
  <UFooter
    :ui="{
      root: 'border-t border-default bg-default',
      container: 'px-5 py-6 sm:px-8 lg:py-6',
      left: 'text-sm text-muted',
      center: 'hidden',
      right: 'lg:flex-none',
    }"
  >
    <template #left>
      <p class="tabular-nums">
        {{ t('footer.copyright', { year: currentYear, name: profile?.name || '' }) }}
      </p>
    </template>

    <template #right>
      <p class="text-xs text-muted">
        {{ t('footer.builtWith') }}
      </p>
    </template>
  </UFooter>
</template>

<script setup lang="ts">
import { useResumeStore } from '~/stores/resume'

const { t } = useI18n()
const resumeStore = useResumeStore()

const profile = computed(() => resumeStore.profile)
const currentYear = new Date().getFullYear()
</script>
