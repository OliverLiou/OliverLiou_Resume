<template>
  <UPageCard
    :id="anchorId"
    as="article"
    variant="outline"
    :aria-labelledby="headingId"
    :ui="{
      root: LEDGER_CARD_SHELL,
      container: 'flex h-full flex-col p-5 sm:p-6 gap-y-0',
      wrapper: 'flex h-full flex-col items-stretch',
      body: 'flex flex-1 flex-col',
    }"
  >
    <template #body>
      <!-- Meta row: index code + positioning badge -->
      <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span
          v-if="code"
          aria-hidden="true"
          class="ledger-label tabular-nums text-primary"
        >
          {{ code }}
        </span>
        <UBadge
          v-if="project.badge"
          :label="project.badge"
          color="neutral"
          variant="subtle"
          size="sm"
          :ui="{ base: 'rounded-sm font-mono tracking-wide ring-default' }"
        />
      </div>

      <!-- Title (+ mono subtitle) -->
      <h3
        :id="headingId"
        class="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-highlighted"
      >
        {{ project.title }}
      </h3>
      <p v-if="project.subtitle" class="mt-0.5 font-mono text-xs tracking-wide text-muted">
        {{ project.subtitle }}
      </p>

      <p class="mt-3 text-sm leading-relaxed text-toned">
        {{ project.summary }}
      </p>

      <!-- Feature bullets (one line each) -->
      <ul v-if="project.features.length" class="mt-4 space-y-2 text-sm leading-6 text-default">
        <li
          v-for="feature in project.features"
          :key="feature"
          class="flex gap-2.5"
        >
          <span aria-hidden="true" class="mt-2.5 size-1.5 shrink-0 bg-primary" />
          <span>{{ feature }}</span>
        </li>
      </ul>

      <!-- Source: N GitHub buttons joined into one group; 2+ repos get a primary bracket -->
      <div class="mt-auto pt-5">
        <div class="border-t border-default pt-4">
          <p :id="sourceLabelId" class="ledger-label text-muted">
            {{ isMultiRepo ? t('sideProjects.sourceMulti', { count: project.repos.length }) : t('sideProjects.source') }}
          </p>

          <div
            class="relative mt-2.5"
            :class="isMultiRepo && 'ps-3 before:absolute before:inset-y-1 before:start-0 before:w-0.5 before:rounded-full before:bg-primary'"
          >
            <UFieldGroup
              orientation="vertical"
              role="group"
              :aria-labelledby="sourceLabelId"
              class="w-full"
            >
              <UButton
                v-for="repo in project.repos"
                :key="repo.url"
                :to="repo.url"
                target="_blank"
                rel="noopener noreferrer"
                color="neutral"
                variant="outline"
                size="lg"
                block
                leading-icon="i-lucide-github"
                trailing-icon="i-lucide-arrow-up-right"
                :ui="{
                  base: 'group/repo min-h-12 justify-start gap-3 bg-surface px-3.5 py-2 text-start hover:bg-accent-soft/60 dark:hover:bg-elevated/60',
                  leadingIcon: 'size-4 shrink-0 text-highlighted',
                  trailingIcon: 'ms-auto size-4 shrink-0 text-dimmed transition-colors group-hover/repo:text-primary',
                }"
              >
                <span class="flex min-w-0 flex-col">
                  <span class="ledger-label truncate text-[0.6875rem] text-dimmed">
                    {{ repoCaption(repo) }}
                  </span>
                  <span class="truncate font-mono text-[0.8125rem] font-medium text-highlighted">
                    {{ repo.name }}
                  </span>
                </span>
                <span class="sr-only">{{ t('punct.parenOpen') }}{{ t('a11y.externalLink') }}{{ t('punct.parenClose') }}</span>
              </UButton>
            </UFieldGroup>
          </div>
        </div>
      </div>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { SideProject, SideProjectRepo } from '~/types/resume'

const props = defineProps<{
  project: SideProject
  /** Index badge, e.g. 'SP-01' */
  code?: string
}>()

const { t } = useI18n()

const anchorId = computed(() => `side-${props.project.id}`)
const headingId = computed(() => `${anchorId.value}-title`)
const sourceLabelId = computed(() => `${anchorId.value}-source`)
const isMultiRepo = computed(() => props.project.repos.length > 1)

function repoCaption(repo: SideProjectRepo) {
  if (!repo.role) return t('sideProjects.repoGeneric')
  const role = t(`sideProjects.role.${repo.role}`)
  return repo.stack ? `${role} · ${repo.stack}` : role
}
</script>
