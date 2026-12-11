<template>
  <UCollapsible v-model:open="open">
    <UButton
      variant="outline"
      color="neutral"
      size="sm"
      :trailing-icon="open ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
      :label="open ? t('featured.deepDiveClose') : t('featured.deepDive')"
    />
    <template #content>
      <div class="mt-5 space-y-4">
        <p
          v-for="(item, index) in items"
          :key="index"
          class="max-w-3xl text-base leading-7 text-muted"
        >
          <strong v-if="item.label" class="text-default">{{ item.label }}：</strong>{{ item.text }}
        </p>
        <div v-if="metrics?.length" class="flex flex-wrap gap-1.5 pt-1">
          <UBadge
            v-for="metric in metrics"
            :key="metric"
            :label="metric"
            variant="subtle"
            color="neutral"
            size="md"
          />
        </div>
      </div>
    </template>
  </UCollapsible>
</template>

<script setup lang="ts">
import type { DeepDiveItem } from '~/types/resume'

const { t } = useI18n()

defineProps<{
  items: DeepDiveItem[]
  metrics?: string[]
}>()

const open = ref(false)
</script>
