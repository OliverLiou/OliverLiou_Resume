<template>
  <UHeader
    v-model:open="menuOpen"
    mode="slideover"
    to="#about"
    :toggle="{ 'aria-label': menuOpen ? t('a11y.closeMenu') : t('a11y.openMenu') }"
    :menu="{ side: 'right' }"
    :ui="{
      root: 'bg-default/85',
      container: 'px-5 sm:px-8',
      left: 'min-w-0',
      title: 'min-w-0 items-center gap-3',
      center: 'hidden lg:flex lg:self-stretch',
      right: 'lg:flex-none',
      body: 'px-5 py-6',
    }"
  >
    <template #title>
      <img :src="logo" alt="" class="size-8 shrink-0 rounded-sm">
      <span class="min-w-0 leading-tight">
        <span class="block truncate text-[0.9375rem] font-semibold text-highlighted">Oliver Liou</span>
        <span class="block truncate text-xs font-normal text-muted">{{ t('header.subtitle') }}</span>
      </span>
    </template>

    <!-- Desktop navigation (scrollspy) -->
    <UNavigationMenu
      :items="navItems"
      highlight
      highlight-color="primary"
      :aria-label="t('a11y.mainNav')"
      class="h-full"
      :ui="{
        list: 'h-full',
        item: 'h-full',
        link: [
          'h-full px-2 xl:px-2.5 py-0 text-sm font-medium whitespace-nowrap text-muted hover:text-highlighted before:hidden',
          'data-active:text-highlighted',
          'after:bottom-0 after:inset-x-2 xl:after:inset-x-2.5 after:h-0.5 after:rounded-none',
        ],
      }"
    />

    <template #right>
      <div class="hidden items-center gap-1 lg:flex">
        <LocaleToggle />
        <USeparator orientation="vertical" class="mx-1 h-4" />
        <UColorModeButton :aria-label="t('a11y.toggleTheme')" />
      </div>
    </template>

    <!-- Mobile / tablet slideover -->
    <template #body>
      <UNavigationMenu
        :items="mobileNavItems"
        orientation="vertical"
        :aria-label="t('a11y.mainNav')"
        :ui="{
          link: [
            'py-3 px-3 text-lg font-medium text-toned before:rounded-sm',
            'data-active:text-highlighted data-active:before:bg-accent-soft',
          ],
        }"
      >
        <template #item-leading="{ item }">
          <span aria-hidden="true" class="w-6 shrink-0 font-mono text-xs text-muted tabular-nums">{{ item.index }}</span>
        </template>
      </UNavigationMenu>

      <USeparator class="my-6" />

      <dl class="space-y-4 px-3">
        <div class="flex items-center justify-between gap-4">
          <dt class="ledger-label text-muted">{{ t('settings.language') }}</dt>
          <dd><LocaleToggle size="md" /></dd>
        </div>
        <div class="flex items-center justify-between gap-4">
          <dt class="ledger-label text-muted">{{ t('settings.theme') }}</dt>
          <dd><UColorModeSwitch :aria-label="t('a11y.toggleTheme')" /></dd>
        </div>
      </dl>
    </template>
  </UHeader>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import logo from '/assets/images/logo-oliver.svg'

const { t } = useI18n()
const sections = useResumeSections()
const menuOpen = ref(false)

const sectionIds = computed(() => sections.value.map(s => s.id))
const activeSection = useActiveSection(sectionIds)

const navItems = computed<NavigationMenuItem[]>(() =>
  sections.value.map(section => ({
    label: t(`nav.${section.key}`),
    to: `#${section.id}`,
    index: section.index,
    active: activeSection.value === section.id,
  })),
)

// The slideover's body scroll lock interrupts the router's hash scroll,
// so remember the chosen section and scroll once the lock has been released.
let pendingSection = ''

const mobileNavItems = computed<NavigationMenuItem[]>(() =>
  navItems.value.map(item => ({
    ...item,
    onSelect: () => {
      pendingSection = String(item.to).slice(1)
      menuOpen.value = false
    },
  })),
)

function scrollWhenUnlocked(id: string, attempt = 0) {
  const locked = document.body.style.overflow === 'hidden'
  if (locked && attempt < 90) {
    requestAnimationFrame(() => scrollWhenUnlocked(id, attempt + 1))
    return
  }
  document.getElementById(id)?.scrollIntoView()
}

watch(menuOpen, (open) => {
  if (open || !pendingSection) return
  const id = pendingSection
  pendingSection = ''
  requestAnimationFrame(() => scrollWhenUnlocked(id))
})
</script>
