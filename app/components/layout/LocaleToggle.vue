<template>
  <div
    role="group"
    :aria-label="t('a11y.switchLanguage')"
    class="flex items-center font-mono"
  >
    <template v-for="(item, i) in options" :key="item.code">
      <span v-if="i > 0" aria-hidden="true" class="select-none text-dimmed">/</span>
      <UButton
        :label="item.short"
        :aria-label="item.name"
        :aria-pressed="item.active"
        :lang="item.lang"
        color="neutral"
        variant="ghost"
        :size="size"
        :ui="{
          base: [
            'font-mono tracking-wide hover:bg-transparent',
            item.active ? 'text-highlighted font-semibold' : 'text-muted hover:text-highlighted font-medium',
          ],
        }"
        @click="setLocale(item.code)"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import type { ButtonProps } from '@nuxt/ui'

withDefaults(defineProps<{
  size?: ButtonProps['size']
}>(), {
  size: 'sm',
})

const { t, locale, locales, setLocale } = useI18n()

const SHORT: Record<string, { short: string, lang: string }> = {
  'zh-tw': { short: '中', lang: 'zh-TW' },
  en: { short: 'EN', lang: 'en' },
}

const options = computed(() =>
  locales.value.map(loc => ({
    code: loc.code,
    name: loc.name ?? loc.code,
    short: SHORT[loc.code]?.short ?? loc.code.toUpperCase(),
    lang: SHORT[loc.code]?.lang ?? loc.code,
    active: locale.value === loc.code,
  })),
)
</script>
