// Resume Data Types
// Date: 2025-11-13
// Feature: 001-resume-website

import type { ButtonProps, TreeItem } from "@nuxt/ui"

// Profile
export interface Profile {
  name: string
  title: string
  role: string
  headline: string
  description: string,
  links: ButtonProps[],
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
  features: featureItem[]
  featured?: boolean
  detailed?: boolean
  tagline?: string
  background?: string
  metrics?: ProjectMetric[]
  highlights?: featureItem[]
  deepDive?: DeepDiveItem[]
  deepDiveMetrics?: string[]
  followUp?: ProjectFollowUp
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

// Store State
export interface ResumeState {
  profile: Profile | null
  experiences: Experience[]
  skills: Skills | null
  projects: Project[]
  education: Education[]
  ai: AiApplicationData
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
