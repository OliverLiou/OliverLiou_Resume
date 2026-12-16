// Resume Data Types
// Date: 2025-11-13
// Feature: 001-resume-website

import type { ButtonProps, TreeItem } from "@nuxt/ui"

// Profile
export type ProfileSummaryPoint = string | {
  text: string
  icon?: string
}

export interface Profile {
  name: string
  title: string
  role: string
  headline: string
  description: string
  /** Concise bullet highlights rendered in the hero (falls back to description when omitted) */
  summaryPoints?: ProfileSummaryPoint[]
  links: ButtonProps[]
  avatar: string
  contacts: {
    email: string
    github: string
    linkedin: string
  }
  stats: ProfileStat[]
}

export interface ProfileStat {
  value: string
  label: string
}

// Experience
export interface Period {
  start: string
  end: string
}

export interface Position {
  icon?: string
  title: string
  period: Period
  descriptions: string[]
  technologies: string[]
  achievements?: string[]
}

export interface Experience {
  company: string
  logo: string
  positions: Position[]
}

// Skills
export interface SkillItem {
  name: string
  icon?: string,
  defaultExpanded?: boolean,
  children?: SkillItem[]
}

export interface Skills {
  backend: TreeItem[]
  frontend: TreeItem[]
  others: TreeItem[]
}

export interface featureItem {
  label: string,
  description: string
}

export interface ProjectMetric {
  value: string
  label: string
}

export interface ProjectFollowUp {
  text: string
  linkText: string
  linkTo: string
}

export interface DeepDiveItem {
  label?: string
  text: string
}

// Project
export interface Project {
  name: string
  nameEn?: string
  description: string
  period?: Period
  technologies: string[]
  /** Two core framework labels highlighted on outer summary cards (remainder shown as +N) */
  primaryTechnologies?: string[]
  features: featureItem[]
  featured?: boolean
  detailed?: boolean
  tagline?: string
  /** Ultra-concise 1-line summary for first-layer project cards (falls back to tagline) */
  cardSummary?: string
  /** Single standout metric displayed on compact project cards */
  headlineMetric?: ProjectMetric
  /** Concise short labels displayed on featured project cards (falls back to highlights[].label) */
  cardHighlights?: string[]
  background?: string
  metrics?: ProjectMetric[]
  highlights?: featureItem[]
  deepDive?: DeepDiveItem[]
  deepDiveMetrics?: string[]
  followUp?: ProjectFollowUp
  /** Stable in-page anchor id (locale-independent), e.g. target of a followUp link */
  anchor?: string
}

// Personal creation (Side Project)
export interface PersonalWork {
  title: string
  description: string
  videoUrl?: string
  badge?: string
}

// Education
export interface Thesis {
  title: string
  link: string
}

export interface Education {
  school: string
  logo: string
  degree: string
  period: Period
  thesis?: Thesis
}

// AI Section
export interface AiCapabilityItem {
  title: string
  icon?: string
  items: string[]
}

export interface AiChangelogEntry {
  date: string
  title: string
  description: string
}

export interface AiSpecStep {
  key: string
  label: string
  description: string
  markdownUrl?: string
  highlights?: string[]
  image?: string
}

export interface AiKnowledgeTopic {
  name: string
  input?: string
  tools?: string
  outputLink?: string  // img src; empty = hidden
}

export interface AiApplicationData {
  capabilities: AiCapabilityItem[]
  conventionalCommitsDemo: AiChangelogEntry[]
  specDrivenSteps: AiSpecStep[]
  knowledgeTopics: AiKnowledgeTopic[]
}

// AI Workflow Section (04)
export type AiUsageToolKey = 'copilot' | 'antigravity' | 'claudeCode'

export interface AiUsageToolMonthly {
  activeDays: number
  sessions: number
  tokens: number | null
}

export interface AiUsageMonthlyRecord {
  month: string
  activeDays: number
  sessions: number
  prompts: number
  tokenMeasurable: boolean
  totalTokens: number | null
  byTool: Record<AiUsageToolKey, AiUsageToolMonthly>
}

export interface AiUsageDataset {
  meta: {
    updatedAt: string
    rangeStart: string
    rangeEnd: string
    tokenTrackingStart: string
    isLatestMonthPartial: boolean
    scope: string
    tools: AiUsageToolKey[]
  }
  summary: {
    monthsCount: number
    activeDays: number
    sessions: number
    prompts: number
    measurableTokens: number
  }
  monthly: AiUsageMonthlyRecord[]
}

export interface AiWorkflowStep {
  code: string
  title: string
  description: string
  highlight?: boolean
}

export interface AiWorkflowHabit {
  title: string
  description: string
}

export interface AiWorkflowScenario {
  label: string
  description: string
}

export interface AiWorkflowData {
  steps: AiWorkflowStep[]
  loopNote: string
  habits: AiWorkflowHabit[]
  scenarios: AiWorkflowScenario[]
}

// Store State
export interface ResumeState {
  profile: Profile | null
  experiences: Experience[]
  skills: Skills | null
  projects: Project[]
  education: Education[]
  ai: AiApplicationData
  aiWorkflow?: AiWorkflowData
  personalWorks: PersonalWork[]
}

// UI Component Types
export interface TimelineItem {
  icon?: string
  content: any
}

export interface TreeNode {
  label: string
  icon?: string
  defaultExpanded?: boolean
  children?: TreeNode[]
}
