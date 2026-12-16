import { useResumeStore } from '~/stores/resume'

export interface ResumeSection {
  id: string
  /** i18n key suffix used by nav.* / section.* */
  key: string
  /** Display index, e.g. '01' */
  index: string
}

/** Single source of truth for page section order (nav, rail index numbers, scrollspy) */
export function useResumeSections() {
  const resumeStore = useResumeStore()

  return computed<ResumeSection[]>(() => {
    const sections = [
      { id: 'about', key: 'about' },
      { id: 'featured', key: 'featured' },
      { id: 'projects', key: 'projects' },
      ...(resumeStore.aiWorkflow ? [{ id: 'ai-workflow', key: 'aiWorkflow' }] : []),
      { id: 'experience', key: 'experience' },
      ...(resumeStore.personalWorks.length ? [{ id: 'personal-creation', key: 'personalCreation' }] : []),
      { id: 'contact', key: 'contact' },
    ]
    return sections.map((section, i) => ({ ...section, index: padIndex(i + 1) }))
  })
}
