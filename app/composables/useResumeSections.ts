import { useResumeStore } from '~/stores/resume'

export type SectionTone = 'default' | 'band' | 'surface'

export interface ResumeSection {
  id: string
  /** i18n key suffix used by nav.* / section.* */
  key: string
  /** Display index, e.g. '01' */
  index: string
  /** Background band, alternated by display order so optional sections never break the rhythm */
  tone: SectionTone
}

/** Single source of truth for page section order (nav, rail index numbers, scrollspy, tone bands) */
export function useResumeSections() {
  const resumeStore = useResumeStore()

  return computed<ResumeSection[]>(() => {
    const sections = [
      { id: 'about', key: 'about' },
      { id: 'projects', key: 'projects' },
      ...(resumeStore.aiWorkflow ? [{ id: 'ai-workflow', key: 'aiWorkflow' }] : []),
      ...(resumeStore.sideProjects.length ? [{ id: 'side-projects', key: 'sideProjects' }] : []),
      { id: 'experience', key: 'experience' },
      { id: 'contact', key: 'contact' },
    ]
    return sections.map((section, i) => ({
      ...section,
      index: padIndex(i + 1),
      // Contact always closes the page on the raised surface; the rest alternate paper / band
      tone: section.id === 'contact' ? 'surface' : i % 2 === 1 ? 'band' : 'default',
    }))
  })
}
