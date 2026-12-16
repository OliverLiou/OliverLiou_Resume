<template>
  <div>
    <!-- Minimalist monospace email copy bar (Plan A) -->
    <div
      v-if="email"
      class="flex w-full max-w-xl items-center justify-between gap-4 rounded-xl border border-default bg-surface px-5 py-3.5 shadow-[0_1px_2px_rgba(20,23,28,0.05)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.05)]"
    >
      <ULink
        :to="`mailto:${email}`"
        class="min-w-0 break-all font-mono text-base font-medium text-highlighted underline-offset-4 transition-colors hover:text-primary hover:underline sm:text-lg"
      >
        {{ email }}
      </ULink>
      <UTooltip :text="copied ? t('contact.emailCopied') : t('contact.copyEmail')">
        <UButton
          :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
          color="neutral"
          variant="ghost"
          size="md"
          :aria-label="t('contact.copyEmail')"
          class="shrink-0"
          :ui="{
            base: [
              'rounded-lg hover:bg-elevated',
              copied ? 'text-primary' : 'text-muted hover:text-highlighted',
            ],
            leadingIcon: 'size-4',
          }"
          @click="copyEmail"
        />
      </UTooltip>
    </div>

    <!-- Standalone external profile buttons (outside the copy bar) -->
    <ul v-if="externalLinks.length" class="mt-5 flex flex-wrap items-center gap-3">
      <li v-for="link in externalLinks" :key="link.key">
        <UButton
          :to="link.href"
          target="_blank"
          color="neutral"
          variant="outline"
          size="md"
          :icon="link.icon"
          trailing-icon="i-lucide-arrow-up-right"
          class="group"
          :ui="{
            base: [
              'rounded-lg border border-default bg-surface px-4 py-2 text-sm font-medium text-toned ring-0',
              'shadow-[0_1px_2px_rgba(20,23,28,0.05)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.05)]',
              'hover:border-primary/50 hover:bg-surface hover:text-primary',
            ],
            leadingIcon: 'size-4',
            trailingIcon: 'size-3.5 text-dimmed transition-colors group-hover:text-primary',
          }"
        >
          <span>{{ link.label }}</span>
          <span class="sr-only">{{ t('punct.parenOpen') }}{{ t('a11y.externalLink') }}{{ t('punct.parenClose') }}</span>
        </UButton>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const { email, links, copied, copyEmail } = useContactLinks()

const externalLinks = computed(() => links.value.filter(link => link.external))
</script>
