<template>
  <header class="sticky top-0 z-10 border-b border-default bg-default/80 backdrop-blur-sm">
    <div class="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <!-- Left: Logo + Title -->
      <a href="#about" class="flex shrink-0 items-center gap-3">
        <img :src="logo" alt="Oliver Liou logo" class="size-10 rounded-[10px] object-cover">
        <span class="leading-tight">
          <span class="block text-base font-bold text-default">Oliver Liou</span>
          <span class="block text-xs text-muted">Senior Full-Stack Engineer</span>
        </span>
      </a>

      <!-- Right: Navigation + Settings (desktop) -->
      <div class="hidden items-center gap-1 md:flex">
        <UNavigationMenu
          :items="navigationItems"
          :ui="{ link: 'px-3 py-2 text-sm' }"
        />
        <USeparator orientation="vertical" class="mx-1 h-4" />
        <UDropdownMenu :items="settingsMenuItems">
          <UButton
            icon="i-lucide-settings"
            color="neutral"
            variant="ghost"
            aria-label="Settings"
          />
          <template #theme-item="{ item }">
            <UIcon :name="item.icon" class="size-4" />
            <span class="flex-1">{{ item.label }}</span>
            <UColorModeSwitch />
          </template>
        </UDropdownMenu>
      </div>

      <!-- Right: Navigation + Settings (mobile) -->
      <div class="flex items-center gap-1 md:hidden">
        <UDropdownMenu :items="settingsMenuItems">
          <UButton
            icon="i-lucide-settings"
            color="neutral"
            variant="ghost"
            aria-label="Settings"
          />
          <template #theme-item="{ item }">
            <UIcon :name="item.icon" class="size-4" />
            <span class="flex-1">{{ item.label }}</span>
            <UColorModeSwitch />
          </template>
        </UDropdownMenu>
        <UDropdownMenu :items="mobileNavItems">
          <UButton
            icon="i-lucide-menu"
            color="neutral"
            variant="ghost"
            aria-label="Menu"
          />
        </UDropdownMenu>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '#ui/types'
import { useResumeStore } from '~/stores/resume'
import logo from '/assets/images/logo-oliver.svg'

const { t, locale, setLocale, locales } = useI18n()
const resumeStore = useResumeStore()

const hasPersonalWorks = computed(() => resumeStore.personalWorks.length > 0)

// Navigation items for UNavigationMenu
const navigationItems = computed<NavigationMenuItem[][]>(() => [
  [
    {
      value: 'about',
      label: t('nav.about'),
      to: '#about',
    },
    {
      value: 'featured',
      label: t('nav.featured'),
      to: '#featured',
    },
    {
      value: 'projects',
      label: t('nav.projects'),
      to: '#projects',
    },
    {
      value: 'experience',
      label: t('nav.experience'),
      to: '#experience',
    },
    ...(hasPersonalWorks.value
      ? [
          {
            value: 'personalCreation',
            label: t('nav.personalCreation'),
            to: '#personal-creation',
          },
        ]
      : []),
    {
      value: 'contact',
      label: t('nav.contact'),
      to: '#contact',
    },
  ],
])

// Mobile navigation (flat list for the dropdown menu)
const mobileNavItems = computed(() => [
  navigationItems.value[0].map(item => ({
    label: item.label,
    to: item.to,
  })),
])

// Settings menu items (language + theme)
const settingsMenuItems = computed(() => [
  [
    {
      label: t('settings.language'),
      icon: 'i-heroicons-language',
      children: locales.value.map(loc => ({
        label: loc.name,
        icon: locale.value === loc.code ? 'i-heroicons-check' : undefined,
        onSelect: () => changeLanguage(loc.code)
      }))
    }
  ],
  [
    {
      label: t('settings.theme'),
      icon: 'lucide:sun-moon',
      slot: 'theme-item'
    }
  ]
])


// Handle language change
const changeLanguage = (code: "zh-tw" | "en") => {
  setLocale(code)
}
</script>
