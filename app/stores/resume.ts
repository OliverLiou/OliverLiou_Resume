import { defineStore } from 'pinia'
import { resumeDataZh } from '~/data/resume.zh'
import { resumeDataEn } from '~/data/resume.en'

export const useResumeStore = defineStore('resume', () => {
  const { locale } = useI18n()

  const resumeData = computed(() => {
    return locale.value.startsWith('en') ? resumeDataEn : resumeDataZh
  })

  const profile = computed(() => resumeData.value.profile)
  const experiences = computed(() => resumeData.value.experiences)
  const skills = computed(() => resumeData.value.skills)
  const projects = computed(() => resumeData.value.projects)
  const education = computed(() => resumeData.value.education)
  const sideProjects = computed(() => resumeData.value.sideProjects ?? [])

  // Getters (now computed)
  const sortedExperiences = computed(() => {
    // 經歷已按時間排序（最新到最舊）
    return experiences.value
  })

  const sortedProjects = computed(() => {
    // 專案按開始時間降序排序（最新到最舊）；無期間者排最後
    return [...projects.value].sort((a, b) => {
      const aStart = (a.period?.start || '').replace('-', '')
      const bStart = (b.period?.start || '').replace('-', '')
      return bStart.localeCompare(aStart)
    })
  })

  const featuredProjects = computed(() => projects.value.filter(p => p.featured))

  // 專案一覽：detailed 優先，同層級依開始時間新到舊（sortedProjects 已依時間排序，sort 為穩定排序）
  const listedProjects = computed(() =>
    sortedProjects.value
      .filter(p => !p.featured)
      .sort((a, b) => Number(!!b.detailed) - Number(!!a.detailed)),
  )

  const sortedEducation = computed(() => {
    // 教育背景已按時間排序
    return education.value
  })

  const aiApplication = computed(() => resumeData.value.ai)
  const aiWorkflow = computed(() => resumeData.value.aiWorkflow)

  return {
    // State
    profile,
    experiences,
    skills,
    projects,
    education,
    aiApplication,
    aiWorkflow,
    sideProjects,

    // Getters
    sortedExperiences,
    sortedProjects,
    sortedEducation,
    featuredProjects,
    listedProjects
  }
})