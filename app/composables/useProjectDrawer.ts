import { useResumeStore } from '~/stores/resume'
import type { Project } from '~/types/resume'

/** Shared state for the site-wide project case-study drawer (USlideover) */
export function useProjectDrawer() {
  const resumeStore = useResumeStore()
  const activeAnchor = useState<string | null>('project-drawer-anchor', () => null)

  const activeProject = computed<Project | null>(() => {
    if (!activeAnchor.value) return null
    return resumeStore.projects.find(p => projectAnchor(p) === activeAnchor.value) ?? null
  })

  const activeCode = computed<string | undefined>(() => {
    const project = activeProject.value
    if (!project || !project.featured) return undefined
    const idx = resumeStore.featuredProjects.findIndex(p => projectAnchor(p) === projectAnchor(project))
    return idx >= 0 ? `FP-${padIndex(idx + 1)}` : undefined
  })

  const isOpen = computed({
    get: () => Boolean(activeProject.value),
    set: (open: boolean) => {
      if (!open) activeAnchor.value = null
    },
  })

  function openProject(target: Project | string) {
    const anchor = typeof target === 'string'
      ? target.replace(/^#/, '')
      : projectAnchor(target)
    if (!anchor) return
    activeAnchor.value = anchor
  }

  function closeProject() {
    activeAnchor.value = null
  }

  return {
    activeAnchor,
    activeProject,
    activeCode,
    isOpen,
    openProject,
    closeProject,
  }
}
