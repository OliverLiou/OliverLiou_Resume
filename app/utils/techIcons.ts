/**
 * Maps technology labels across zh/en resume data to locally installed @iconify-json/* IDs.
 * Every ID listed here MUST also be registered in nuxt.config.ts `icon.clientBundle.icons`
 * so the static (ssr: false) build never calls api.iconify.design at runtime.
 */
const TECH_ICON_MAP: Record<string, string> = {
  // .NET / C# ecosystem
  '.NET 5': 'logos:dotnet',
  '.NET 6': 'logos:dotnet',
  '.NET 8': 'logos:dotnet',
  '.NET 5 / 6': 'logos:dotnet',
  'C#': 'logos:c-sharp',
  'WinForm': 'mdi:microsoft-windows',
  'EF Core': 'lucide:database',
  'EF Core 6': 'lucide:database',
  'EF Core 8': 'lucide:database',
  'Dapper': 'lucide:zap',
  'Dapper.Oracle': 'lucide:zap',
  'Hangfire': 'lucide:clock',

  // Frontend ecosystem
  'Nuxt 2': 'logos:nuxt-icon',
  'Nuxt 3': 'logos:nuxt-icon',
  'Vue 3': 'logos:vue',
  'TypeScript': 'logos:typescript-icon',
  'Pinia': 'logos:pinia',
  'VXE-Table': 'lucide:table-2',

  // Databases & enterprise platforms
  'SQL Server': 'devicon:microsoftsqlserver',
  'MySQL': 'logos:mysql-icon',
  'Oracle EBS': 'devicon:oracle',
  'Oracle (PLM / EBS)': 'devicon:oracle',
  'Active Directory': 'lucide:shield-check',
  'Microsoft Entra SSO': 'lucide:key-round',
  'Azure DevOps': 'devicon:azuredevops',
  'Microsoft Office': 'mdi:microsoft-office',

  // Document & hardware integration
  'NPOI': 'vscode-icons:file-type-excel',
  'jsPDF': 'vscode-icons:file-type-pdf2',
  'BarTender COM': 'lucide:printer',

  // AI CLI tools
  'GitHub Copilot CLI': 'simple-icons:githubcopilot',
  'GitHub Copilot': 'simple-icons:githubcopilot',
  'Antigravity CLI': 'vscode-icons:file-type-gemini',
  'Claude Code': 'logos:claude-icon',
}

export const DEFAULT_TECH_ICON = 'lucide:code-2'

export function getTechIcon(label: string): string {
  return TECH_ICON_MAP[label] ?? DEFAULT_TECH_ICON
}

/** Monochrome semantic icons get subtle muted coloring; brand icons preserve native colors */
export function isMonochromeTechIcon(iconId: string): boolean {
  return iconId.startsWith('lucide:') || iconId.startsWith('mdi:')
}

/** Monochrome brand marks (e.g. GitHub Copilot) use crisp ink/white contrast across light & dark modes */
export function isBrandMonochromeTechIcon(iconId: string): boolean {
  return iconId.startsWith('simple-icons:')
}
