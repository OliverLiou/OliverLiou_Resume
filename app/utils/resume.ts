import type { Period, Project } from '~/types/resume'

/** '2021-01' -> '2021.01'; plain years and words (e.g. '至今' / 'Present') are kept as is */
export function formatPeriodPoint(value: string): string {
  return value.replace(/^(\d{4})-(\d{2})$/, '$1.$2')
}

export function formatPeriod(period: Period, separator = ' – '): string {
  return `${formatPeriodPoint(period.start)}${separator}${formatPeriodPoint(period.end)}`
}

/** Stable, locale-independent anchor id for a project */
export function projectAnchor(project: Project): string {
  if (project.anchor) return project.anchor
  const source = project.nameEn || project.name
  const slug = source.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return `project-${slug || 'item'}`
}

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

export function toRoman(value: number): string {
  return ROMAN[value] ?? String(value)
}

export function padIndex(value: number): string {
  return String(value).padStart(2, '0')
}
