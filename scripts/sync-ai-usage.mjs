#!/usr/bin/env node
/**
 * Manual sync: aggregate local AI CLI usage exports into a sanitized, numbers-only JSON.
 *
 *   npm run sync:ai-usage
 *   npm run sync:ai-usage -- --dir <exports folder> --out <output file>
 *
 * Reads only the whitelisted fields (timestamp, session_id, turn_no, model, source_kind,
 * transcript_path, delta_tokens.total, exported_at). Paths are tested and dropped at once,
 * session ids live only in memory for de-duplication and distinct counts, and the output
 * holds month keys plus integer totals only.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const TIME_ZONE = 'Asia/Taipei'

/** Tool order is the chart stacking order (bottom → top) */
const TOOLS = [
  {
    key: 'copilot',
    folders: ['github-copilot'],
    accept: record => record.source_kind === 'copilot-cli',
  },
  {
    key: 'antigravity',
    folders: ['google-antigrivaty', 'google-antigravity'],
    accept: record => /[/\\]\.gemini[/\\]antigravity-cli[/\\]brain(?:[/\\]|$)/.test(String(record.transcript_path ?? '')),
  },
  {
    key: 'claudeCode',
    folders: ['claude-code'],
    accept: record => !(record.model === '<synthetic>' && tokensOf(record) === 0),
  },
]

const { values: args } = parseArgs({
  options: {
    dir: { type: 'string', default: join(ROOT, 'track-ai-usage') },
    out: { type: 'string', default: join(ROOT, 'app', 'data', 'ai-usage.json') },
  },
})

function tokensOf(record) {
  const total = Number(record?.delta_tokens?.total ?? 0)
  return Number.isFinite(total) && total > 0 ? Math.round(total) : 0
}

const dateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** ISO timestamp (Z or offset) → 'YYYY-MM-DD' in Asia/Taipei */
function toLocalDate(timestamp) {
  const date = new Date(timestamp)
  if (Number.isNaN(date.getTime())) return null
  return dateFormatter.format(date)
}

function listJsonFiles(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) return listJsonFiles(full)
    return name.toLowerCase().endsWith('.json') ? [full] : []
  })
}

function nextMonth(ym) {
  const [y, m] = ym.split('-').map(Number)
  return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`
}

function emptyStat() {
  return { tokens: 0, days: new Set(), sessions: new Set() }
}

// ---------------------------------------------------------------------------
// 1. Read & filter (in memory only)
// ---------------------------------------------------------------------------
const inputDir = resolve(args.dir)
if (!existsSync(inputDir)) {
  console.error(`[sync:ai-usage] 找不到輸入資料夾：${inputDir}`)
  process.exit(1)
}

const seen = new Set() // de-duplicates overlapping export files
const buckets = new Map() // 'YYYY-MM' → { [tool]: stat, days: Set }
const allDays = new Set()
const allSessions = new Set()
let latestExportDate = ''
let duplicates = 0
let fileCount = 0

for (const tool of TOOLS) {
  const files = tool.folders.flatMap(folder => listJsonFiles(join(inputDir, folder)))
  for (const file of files) {
    let json
    try {
      json = JSON.parse(readFileSync(file, 'utf8'))
    }
    catch {
      console.warn(`[sync:ai-usage] 略過無法解析的檔案：${file}`)
      continue
    }
    if (!Array.isArray(json?.records)) continue
    fileCount++

    const exportedDate = json.exported_at ? toLocalDate(json.exported_at) : null
    if (exportedDate && exportedDate > latestExportDate) latestExportDate = exportedDate

    for (const record of json.records) {
      if (!record?.timestamp || !record.session_id || !tool.accept(record)) continue

      const key = `${tool.key}\u0000${record.session_id}\u0000${record.turn_no}\u0000${record.timestamp}`
      if (seen.has(key)) {
        duplicates++
        continue
      }
      seen.add(key)

      const day = toLocalDate(record.timestamp)
      if (!day) continue
      const month = day.slice(0, 7)
      const sessionKey = `${tool.key}\u0000${record.session_id}`

      if (!buckets.has(month)) {
        buckets.set(month, {
          days: new Set(),
          ...Object.fromEntries(TOOLS.map(t => [t.key, emptyStat()])),
        })
      }
      const bucket = buckets.get(month)
      const stat = bucket[tool.key]
      stat.tokens += tokensOf(record)
      stat.days.add(day)
      stat.sessions.add(sessionKey)
      bucket.days.add(day)
      allDays.add(day)
      allSessions.add(sessionKey)
    }
  }
}

if (!buckets.size) {
  console.error('[sync:ai-usage] 沒有任何符合條件的紀錄，未寫出檔案。')
  process.exit(1)
}

// ---------------------------------------------------------------------------
// 2. Build continuous months & sanitized output
// ---------------------------------------------------------------------------
const knownMonths = [...buckets.keys()].sort()
const rangeStart = knownMonths[0]
const rangeEnd = knownMonths[knownMonths.length - 1]

const monthly = []
for (let month = rangeStart; month <= rangeEnd; month = nextMonth(month)) {
  const bucket = buckets.get(month)
  monthly.push({
    month,
    activeDays: bucket ? bucket.days.size : 0,
    byTool: Object.fromEntries(TOOLS.map(({ key }) => {
      const stat = bucket?.[key]
      return [key, {
        tokens: stat ? stat.tokens : 0,
        activeDays: stat ? stat.days.size : 0,
        sessions: stat ? stat.sessions.size : 0,
      }]
    })),
  })
}

const totalTokens = monthly.reduce(
  (sum, row) => sum + TOOLS.reduce((s, { key }) => s + row.byTool[key].tokens, 0),
  0,
)

const output = {
  meta: {
    rangeStart,
    rangeEnd,
    isLatestMonthPartial: latestExportDate.slice(0, 7) === rangeEnd,
    years: [...new Set(monthly.map(row => Number(row.month.slice(0, 4))))],
    tools: TOOLS.map(t => t.key),
  },
  kpi: {
    totalTokens,
    monthsCount: monthly.length,
    activeDays: allDays.size,
    uniqueSessions: allSessions.size,
  },
  monthly,
}

// Identifier sets are no longer needed
seen.clear()
allSessions.clear()
buckets.clear()

// ---------------------------------------------------------------------------
// 3. Leak guard: numbers and month keys only
// ---------------------------------------------------------------------------
const text = `${JSON.stringify(output, null, 2)}\n`
const leakPatterns = [
  /[A-Za-z]:\\/, // Windows drive path
  /\\\\/, // escaped backslash
  /\/(?:Users|home)\//i,
  /brain/i,
  /\.gemini|\.claude|\.copilot/i,
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i, // UUID
]
const leak = leakPatterns.find(pattern => pattern.test(text))
if (leak) {
  console.error(`[sync:ai-usage] 防洩漏檢查失敗（${leak}），未寫出檔案。`)
  process.exit(1)
}

const outFile = resolve(args.out)
mkdirSync(dirname(outFile), { recursive: true })
writeFileSync(outFile, text, 'utf8')

// ---------------------------------------------------------------------------
// 4. Summary for manual review
// ---------------------------------------------------------------------------
const fmt = n => n.toLocaleString('en-US')
console.log(`[sync:ai-usage] 讀取 ${fileCount} 個檔案，去除重複紀錄 ${fmt(duplicates)} 筆`)
console.table(Object.fromEntries(monthly.map(row => [
  row.month,
  {
    activeDays: row.activeDays,
    ...Object.fromEntries(TOOLS.map(({ key }) => [
      key,
      `${(row.byTool[key].tokens / 1e6).toFixed(2)}M / ${row.byTool[key].activeDays}d / ${row.byTool[key].sessions}s`,
    ])),
  },
])))
console.log(`KPI：Token ${fmt(totalTokens)}｜${monthly.length} 個月｜活躍 ${allDays.size} 天｜會話 ${output.kpi.uniqueSessions}`)
console.log(`最新月份累積中：${output.meta.isLatestMonthPartial}（最新匯出日 ${latestExportDate || '未知'}）`)
console.log(`已寫出：${outFile}`)
