#!/usr/bin/env node
/**
 * Stop gate: refuse to end the turn while an authored change was not read again as a whole.
 *
 * Reads the hook payload on stdin, walks the transcript of the turn under way, and blocks the
 * stop while a changed file is not covered by Reads taken after the change. A change inside a
 * skill widens the read to every Markdown file of that skill: a skill is one text spread over
 * files, and what a patch contradicts sits as often in a sibling file as in its own.
 *
 * A change is any tool that rewrites a file, native or MCP, plus any authored file git reports
 * modified since the turn began, which catches a write that reached the disk by another way.
 * A read is Read alone.
 *
 * Once the reads are in, a changed skill passes two more gates. The mechanical one checks
 * what code can settle: a link to a file that does not exist, material that links to another
 * file, and a term the uncommitted diff removed that still appears. The evidence one requires
 * the last reply to carry a consistency check that cites the lines it compared, because a
 * re-read proves only that the text was seen, not that it was compared.
 *
 * Fails open on every error it cannot attribute to a missing re-read: a gate that traps the
 * turn is worse than the habit it corrects. It blocks at most MAX_BLOCKS times per turn.
 */

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, realpathSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'

// Read tool defaults: reads start at line 1 and return at most 2000 lines when the
// call carries no offset/limit, so an omitted argument stands in for these.
const DEFAULT_OFFSET = 1
const DEFAULT_LIMIT = 2000

// 8192: enough of the head to spot a NUL byte in a binary or image file, which Read
// does not return as lines and this gate therefore cannot reason about.
const BINARY_SNIFF_BYTES = 8192

// Authoring only: the repo-level docs, the rules under `.agents`, and the skills under
// `skills`.
const AUTHORED_DIRS = ['README.md', 'AGENTS.md', '.agents', 'skills']

// `skills/<category>/<skill>`: the depth at which one skill's folder sits.
const SKILL_DEPTH = 3

// Folders inside a skill that hold no authored text.
const SKIPPED_DIRS = new Set(['__pycache__', 'node_modules'])

// 3000: git status on this repository answers in well under a second; past this the gate
// gives up on the fallback rather than hold the stop.
const GIT_TIMEOUT_MS = 3000

// 3: one block per gate (reads, mechanical checks, evidence). Past it the stop goes through,
// so a gate the turn cannot satisfy never traps it.
const MAX_BLOCKS = 3

// The section the last reply must carry after a skill changed, and the checks it must cover.
// Each check line cites at least one `file.md:line` it compared, even when it found nothing.
const EVIDENCE_HEADING = 'Consistency check'
const EVIDENCE_CHECKS = ['Duplicated rule', 'Contradiction', 'Undefined term', 'Unfillable form']
const CITATION = /\S+\.md:\d+/

// A Markdown link target, and an index entry in a router SKILL.md:
// `- **<branch>** — <condition> → [file](references/file.md) · <payload>`.
const LINK = /\]\(([^)\s]+)\)/g
const INDEX_ENTRY = /^- \*\*[^*]+\*\* — .*\]\((references\/[^)\s]+\.md)\)/

// A term is a code span or a bold label, matched with its delimiters so a plain word that
// shares its text does not count; 3 keeps out fragments such as `N` or `--`.
const TERM = /`([^`\n]+)`|\*\*([^*\n]+)\*\*/g
const MIN_TERM_CHARS = 3

const WRITE_TOOLS = new Set(['Edit', 'NotebookEdit', 'Write'])

// MCP tools that rewrite a file on disk. Named bare: the server prefix varies with how
// the plugin is installed, and only the part past the last separator is stable.
const MCP_WRITE_TOOLS = new Set([
  'create_text_file',
  'insert_after_symbol',
  'insert_before_symbol',
  'rename_symbol',
  'replace_content',
  'replace_in_files',
  'replace_symbol_body',
  'safe_delete_symbol',
])

// The keys a tool names its target with. Native tools use `file_path`, Serena uses a path
// relative to the project root, and the plural forms carry a list.
const PATH_KEYS = ['file_path', 'notebook_path', 'relative_path']
const PATH_LIST_KEYS = ['relative_paths', 'file_paths', 'paths']

type LineRange = [number, number]

interface ToolInput {
  file_path?: unknown
  offset?: unknown
  limit?: unknown
  // The path keys are reached by name, which is why the shape stays open.
  [key: string]: unknown
}

interface ContentBlock {
  type?: unknown
  name?: unknown
  input?: unknown
}

/**
 * What the turn under way did: when it began, when each file last changed, every read, and the
 * last text the assistant wrote.
 */
interface TurnHistory {
  startMs: number
  writes: Map<string, number>
  reads: Map<string, Array<{ atMs: number; range: LineRange }>>
  lastReply: { atMs: number; text: string } | null
}

function allow(): never {
  process.exit(0)
}

function block(reason: string): never {
  process.stdout.write(JSON.stringify({ decision: 'block', reason }))
  process.exit(0)
}

function projectRelative(target: string): string | null {
  const projectDir = process.env.CLAUDE_PROJECT_DIR
  if (!projectDir) return null

  // Resolved against the project, not the shell: an MCP tool names its target relative
  // to the repository root.
  const relativePath = relative(projectDir, resolve(projectDir, target))
  if (!relativePath || relativePath.startsWith('..') || isAbsolute(relativePath)) return null

  return relativePath.split(sep).join('/')
}

function isAuthored(target: string): boolean {
  const normalized = projectRelative(target)
  if (!normalized) return false

  return AUTHORED_DIRS.some(
    (directory) => normalized === directory || normalized.startsWith(`${directory}/`),
  )
}

/** The folder of the skill a path sits in, or null outside `skills/<category>/<skill>/`. */
function skillDir(target: string): string | null {
  const normalized = projectRelative(target)
  if (!normalized) return null

  const parts = normalized.split('/')
  if (parts[0] !== 'skills' || parts.length <= SKILL_DEPTH) return null

  return resolve(process.env.CLAUDE_PROJECT_DIR ?? '', ...parts.slice(0, SKILL_DEPTH))
}

/** The tool name past its server prefix: `mcp__plugin_serena_serena__read_file` is `read_file`. */
function bareToolName(name: string): string {
  return name.startsWith('mcp__') ? (name.split('__').at(-1) ?? name) : name
}

/** Every authored path a tool input names, absolute. */
function authoredPaths(input: ToolInput | undefined): string[] {
  if (!input) return []

  const candidates: unknown[] = PATH_KEYS.map((key) => input[key])
  for (const key of PATH_LIST_KEYS) {
    const value = input[key]
    if (Array.isArray(value)) candidates.push(...value)
  }

  const projectDir = process.env.CLAUDE_PROJECT_DIR ?? ''
  return candidates
    .filter((value): value is string => typeof value === 'string' && !!value && isAuthored(value))
    .map((value) => resolve(projectDir, value))
}

function coerceInt(value: unknown, fallback: number): number {
  const parsed = typeof value === 'number' ? value : Number.parseInt(String(value ?? ''), 10)
  return Number.isFinite(parsed) ? Math.trunc(parsed) : fallback
}

function resolveKey(target: string): string {
  try {
    return realpathSync(target)
  } catch {
    return resolve(target)
  }
}

/**
 * A message the user typed, told apart from the one the harness writes to carry a tool result:
 * the first is text, the second is a content array of `tool_result` blocks.
 */
function isTyped(content: unknown): boolean {
  if (typeof content === 'string') return true
  if (!Array.isArray(content)) return false
  return (content as ContentBlock[]).some((entry) => entry?.type === 'text')
}

function lineCount(data: Buffer): number {
  if (data.length === 0) return 0

  let newlines = 0
  for (const byte of data) {
    if (byte === 0x0a) newlines += 1
  }

  return data.at(-1) === 0x0a ? newlines : newlines + 1
}

/**
 * The session transcript plus the one each subagent writes. A subagent reads and edits
 * through its own transcript, so leaving those out reads as "never read" for every file
 * it just opened.
 */
function transcriptFiles(transcriptPath: string): string[] {
  const files = [transcriptPath]
  const subagentDir = join(dirname(transcriptPath), basename(transcriptPath, '.jsonl'), 'subagents')

  try {
    for (const entry of readdirSync(subagentDir)) {
      if (entry.endsWith('.jsonl')) files.push(join(subagentDir, entry))
    }
  } catch {
    // No subagent directory: the session never spawned one.
  }

  return files
}

/**
 * Events are ordered by their timestamps, which is what lets a subagent's reads count for the
 * writes of the session that spawned it, and a write git found count against the reads before it.
 *
 * A message the user typed clears the history whole. The gate answers for the turn under way,
 * and a file written and reviewed three turns ago is closed: carrying it forward would ask for
 * the whole session to be read again at every stop.
 */
function collectHistory(transcriptPath: string): TurnHistory | null {
  const history: TurnHistory = { startMs: 0, writes: new Map(), reads: new Map(), lastReply: null }
  let openedOne = false

  for (const file of transcriptFiles(transcriptPath)) {
    let transcript: string
    try {
      transcript = readFileSync(file, 'utf8')
    } catch {
      continue
    }
    openedOne = true

    for (const line of transcript.split('\n')) {
      if (!line.includes('"tool_use"') && !line.includes('"user"') && !line.includes('"assistant"')) {
        continue
      }

      let entry: {
        type?: unknown
        isMeta?: unknown
        timestamp?: unknown
        message?: { role?: unknown; content?: unknown }
      }
      try {
        entry = JSON.parse(line)
      } catch {
        continue
      }

      const atMs = Date.parse(String(entry.timestamp ?? ''))
      if (!Number.isFinite(atMs)) continue

      const content = entry.message?.content
      // Stop hook feedback and system reminders also arrive as user text: the first carries
      // `isMeta`, the second a top-level type other than `user`. Neither starts a turn.
      const typed =
        entry.type === 'user' &&
        entry.isMeta !== true &&
        entry.message?.role === 'user' &&
        isTyped(content)
      if (typed) {
        if (atMs >= history.startMs) {
          history.startMs = atMs
          history.writes.clear()
          history.reads.clear()
          history.lastReply = null
        }
        continue
      }

      if (!Array.isArray(content)) continue

      if (entry.message?.role === 'assistant') {
        const text = (content as Array<ContentBlock & { text?: unknown }>)
          .filter((entry) => entry?.type === 'text' && typeof entry.text === 'string')
          .map((entry) => entry.text as string)
          .join('\n')
        if (text && atMs >= (history.lastReply?.atMs ?? 0)) history.lastReply = { atMs, text }
      }

      for (const rawBlock of content as ContentBlock[]) {
        if (rawBlock?.type !== 'tool_use') continue

        const name = rawBlock.name
        if (typeof name !== 'string') continue

        const writes = WRITE_TOOLS.has(name) || MCP_WRITE_TOOLS.has(bareToolName(name))
        // Read alone credits a read: it is the one call that returns the file whole and
        // reports the bounds it returned.
        if (!writes && name !== 'Read') continue

        const input = rawBlock.input as ToolInput | undefined

        // One call rewrites many files: `replace_in_files` takes a list.
        for (const path of authoredPaths(input)) {
          const key = resolveKey(path)

          if (writes) {
            history.writes.set(key, Math.max(history.writes.get(key) ?? 0, atMs))
            continue
          }

          const offset = Math.max(coerceInt(input?.offset, DEFAULT_OFFSET), 1)
          const limit = coerceInt(input?.limit, DEFAULT_LIMIT)
          if (limit < 1) continue

          const reads = history.reads.get(key) ?? []
          reads.push({ atMs, range: [offset, offset + limit - 1] })
          history.reads.set(key, reads)
        }
      }
    }
  }

  return openedOne ? history : null
}

/**
 * Authored files git reports changed, with their mtime. A write that went through the shell
 * leaves no tool call in the transcript; it still leaves the file modified on disk.
 */
function gitChanges(): Array<{ key: string; mtimeMs: number }> {
  const projectDir = process.env.CLAUDE_PROJECT_DIR
  if (!projectDir) return []

  let output: string
  try {
    output = execFileSync(
      'git',
      ['-C', projectDir, 'status', '--porcelain', '--untracked-files=all', '-z'],
      { encoding: 'utf8', timeout: GIT_TIMEOUT_MS, stdio: ['ignore', 'pipe', 'ignore'] },
    )
  } catch {
    return []
  }

  const changes: Array<{ key: string; mtimeMs: number }> = []
  const entries = output.split('\0')

  for (let index = 0; index < entries.length; index += 1) {
    const entry = entries[index] ?? ''
    if (entry.length < 4) continue

    const status = entry.slice(0, 2)
    const path = entry.slice(3)
    // A rename or copy carries its source as the next entry.
    if (status.includes('R') || status.includes('C')) index += 1
    if (status.includes('D') || !isAuthored(path)) continue

    const absolute = resolve(projectDir, path)
    try {
      changes.push({ key: resolveKey(absolute), mtimeMs: statSync(absolute).mtimeMs })
    } catch {
      // Gone between the status and the stat: nothing left to read.
    }
  }

  return changes
}

/** Every Markdown file of a skill, the folder walked whole. */
function skillFiles(directory: string): string[] {
  const files: string[] = []

  try {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || SKIPPED_DIRS.has(entry.name)) continue

      const path = join(directory, entry.name)
      if (entry.isDirectory()) files.push(...skillFiles(path))
      else if (entry.name.endsWith('.md')) files.push(resolveKey(path))
    }
  } catch {
    // Unreadable folder: nothing to require from it.
  }

  return files
}

/** Lowest line not covered by any range, or null when the file is fully covered. */
function firstGap(ranges: LineRange[], total: number): number | null {
  let cursor = 1

  for (const [start, end] of ranges.toSorted((left, right) => left[0] - right[0])) {
    if (start > cursor) return cursor
    if (end >= cursor) cursor = end + 1
    if (cursor > total) return null
  }

  return cursor > total ? null : cursor
}

function needsReread(target: string, ranges: LineRange[]): boolean {
  let data: Buffer
  try {
    data = readFileSync(target)
  } catch {
    // Gone from disk: a file the run deleted or moved has nothing left to read.
    return false
  }

  if (data.subarray(0, BINARY_SNIFF_BYTES).includes(0)) return false

  const total = lineCount(data)
  if (total === 0) return false

  return firstGap(ranges, total) !== null
}

/**
 * Every file the turn must have read again, with the moment its reads must follow. A file in
 * a skill must follow the last change anywhere in that skill; any other file, its own change.
 */
function requiredReads(history: TurnHistory): Map<string, number> {
  const required = new Map<string, number>()
  const lastInSkill = new Map<string, number>()

  for (const [key, atMs] of history.writes) {
    const skill = skillDir(key)
    if (skill) lastInSkill.set(skill, Math.max(lastInSkill.get(skill) ?? 0, atMs))
    else required.set(key, atMs)
  }

  for (const [skill, atMs] of lastInSkill) {
    for (const key of skillFiles(skill)) required.set(key, Math.max(required.get(key) ?? 0, atMs))
  }

  // A file the skill walk skipped, such as a script, is still read after its own change.
  for (const [key, atMs] of history.writes) {
    if (!required.has(key)) required.set(key, atMs)
  }

  return required
}

/** Each skill the turn changed, with the moment of its last change. */
function changedSkills(history: TurnHistory): Map<string, number> {
  const skills = new Map<string, number>()
  for (const [key, atMs] of history.writes) {
    const skill = skillDir(key)
    if (skill) skills.set(skill, Math.max(skills.get(skill) ?? 0, atMs))
  }
  return skills
}

/** Lines of a Markdown file outside fenced code, with code spans blanked, numbered from 1. */
function proseLines(file: string): Array<{ number: number; text: string }> {
  let content: string
  try {
    content = readFileSync(file, 'utf8')
  } catch {
    return []
  }

  const lines: Array<{ number: number; text: string }> = []
  let fenced = false
  content.split('\n').forEach((text, index) => {
    if (/^\s*(```|~~~)/.test(text)) {
      fenced = !fenced
      return
    }
    if (!fenced) lines.push({ number: index + 1, text: text.replace(/`[^`\n]*`/g, '') })
  })
  return lines
}

function localTargets(text: string): string[] {
  return [...text.matchAll(LINK)]
    .map((match) => (match[1] ?? '').split('#')[0] ?? '')
    .filter((target) => target && !/^[a-z][a-z0-9+.-]*:/i.test(target))
}

/**
 * What code can settle about a changed skill: a link to a missing file, material that links to
 * another file, and a term the diff removed that still appears and the reply does not name.
 */
function mechanicalFindings(skill: string, reply: string): string[] {
  const findings: string[] = []
  const files = skillFiles(skill)
  const label = (file: string) => projectRelative(file) ?? file

  const procedures = new Set<string>()
  for (const { text } of proseLines(join(skill, 'SKILL.md'))) {
    const match = INDEX_ENTRY.exec(text)
    if (match?.[1]) procedures.add(resolveKey(join(skill, match[1])))
  }

  for (const file of files) {
    const material =
      dirname(file) === resolveKey(join(skill, 'references')) && !procedures.has(file)

    for (const { number, text } of proseLines(file)) {
      for (const target of localTargets(text)) {
        if (!existsSync(resolve(skill, target)) && !existsSync(resolve(dirname(file), target))) {
          findings.push(`${label(file)}:${number} links to ${target}, which does not exist`)
        } else if (material && target.endsWith('.md')) {
          findings.push(`${label(file)}:${number} is material and links to ${target}`)
        }
      }
    }
  }

  for (const term of retiredTerms(skill)) {
    if (reply.includes(term)) continue
    for (const file of files) {
      let content: string
      try {
        content = readFileSync(file, 'utf8')
      } catch {
        continue
      }
      content.split('\n').forEach((text, index) => {
        if (text.includes(term)) {
          findings.push(`${label(file)}:${index + 1} still uses "${term}", which the diff removed elsewhere`)
        }
      })
    }
  }

  return findings
}

/** Terms, delimiters included, on lines the uncommitted diff of a skill removed and in no line it added. */
function retiredTerms(skill: string): string[] {
  const projectDir = process.env.CLAUDE_PROJECT_DIR
  const relativeSkill = projectRelative(skill)
  if (!projectDir || !relativeSkill) return []

  let diff: string
  try {
    diff = execFileSync('git', ['-C', projectDir, 'diff', '-U0', 'HEAD', '--', relativeSkill], {
      encoding: 'utf8',
      timeout: GIT_TIMEOUT_MS,
      stdio: ['ignore', 'pipe', 'ignore'],
    })
  } catch {
    return []
  }

  const removed = new Set<string>()
  const added: string[] = []
  for (const line of diff.split('\n')) {
    if (line.startsWith('---') || line.startsWith('+++')) continue
    if (line.startsWith('+')) added.push(line)
    if (!line.startsWith('-')) continue
    for (const match of line.matchAll(TERM)) {
      if ((match[1] ?? match[2] ?? '').trim().length >= MIN_TERM_CHARS) removed.add(match[0])
    }
  }

  // Checked against the added text whole: a term moved inside a larger code span still counts.
  return [...removed].filter((term) => !added.some((line) => line.includes(term)))
}

/** The checks the reply leaves without a cited line, or every check when the section is missing. */
function missingEvidence(reply: string): string[] {
  const start = reply.indexOf(EVIDENCE_HEADING)
  if (start === -1) return EVIDENCE_CHECKS

  const lines = reply.slice(start).split('\n')
  return EVIDENCE_CHECKS.filter(
    (check) =>
      !lines.some((line) => line.toLowerCase().includes(check.toLowerCase()) && CITATION.test(line)),
  )
}

/** How many times this turn was already blocked, kept in a file per transcript. */
function blockState(transcript: string): { path: string; count: number; startMs: number } {
  const digest = createHash('sha1').update(transcript).digest('hex').slice(0, 16)
  const path = join(tmpdir(), `reread-gate-${digest}.json`)
  try {
    const saved = JSON.parse(readFileSync(path, 'utf8'))
    return { path, count: coerceInt(saved.count, 0), startMs: coerceInt(saved.startMs, 0) }
  } catch {
    return { path, count: 0, startMs: 0 }
  }
}

function main(): void {
  let payload: { transcript_path?: unknown; stop_hook_active?: unknown; last_assistant_message?: unknown }
  try {
    payload = JSON.parse(readFileSync(0, 'utf8'))
  } catch {
    allow()
  }

  const transcript = payload.transcript_path
  if (typeof transcript !== 'string' || !transcript) allow()

  const history = collectHistory(transcript)
  // Transcript unreadable: cannot prove a missing re-read, so do not block on it.
  if (history === null) allow()

  // Blocks counted per turn: a new typed message starts the count again.
  const state = blockState(transcript)
  const blocked = state.startMs === history.startMs ? state.count : 0
  if (blocked >= MAX_BLOCKS) allow()

  const stop = (reason: string): never => {
    try {
      writeFileSync(state.path, JSON.stringify({ startMs: history.startMs, count: blocked + 1 }))
    } catch {
      // No count kept: fall back to letting a stop that was already blocked go through.
      if (payload.stop_hook_active === true) allow()
    }
    block(reason)
  }

  for (const { key, mtimeMs } of gitChanges()) {
    if (mtimeMs <= history.startMs) continue
    history.writes.set(key, Math.max(history.writes.get(key) ?? 0, mtimeMs))
  }

  const pending = [...requiredReads(history).entries()]
    .filter(([key, sinceMs]) => {
      const ranges = (history.reads.get(key) ?? [])
        .filter((read) => read.atMs > sinceMs)
        .map((read) => read.range)
      return needsReread(key, ranges)
    })
    .map(([key]) => key)

  if (pending.length > 0) {
    stop(
      `Read in full, after your last change, every file this change touches: ${pending.join(', ')}. ` +
        'A file inside a skill counts the whole skill, because the skill is one text spread over ' +
        'files. Then check the set as one text, not each patch against its own file: a term the ' +
        'change retired that still appears; a rule now stated in more than one file; material ' +
        'that links to another file; two instructions that contradict each other; a step that ' +
        'lost the file it loaded; a term a step uses that no file defines; a form in Output ' +
        'format that no step can fill. Fix what the check finds. Then end the reply with a ' +
        `\`${EVIDENCE_HEADING}\` section, one line per check (${EVIDENCE_CHECKS.join(', ')}), ` +
        'each citing as `file.md:line` the lines it compared, also when it found nothing.',
    )
  }

  const skills = changedSkills(history)
  if (skills.size === 0) allow()

  const payloadReply =
    typeof payload.last_assistant_message === 'string' ? payload.last_assistant_message : ''
  const lastChangeMs = Math.max(...skills.values())
  const reply =
    payloadReply ||
    (history.lastReply && history.lastReply.atMs > lastChangeMs ? history.lastReply.text : '')

  const findings = [...skills.keys()].flatMap((skill) => mechanicalFindings(skill, reply))
  if (findings.length > 0) {
    stop(
      `Fix what the mechanical check found: ${findings.join('; ')}. A term kept on purpose ` +
        `passes once the \`${EVIDENCE_HEADING}\` section names it.`,
    )
  }

  const missing = missingEvidence(reply)
  if (missing.length > 0) {
    stop(
      `End the reply with a \`${EVIDENCE_HEADING}\` section that covers ${missing.join(', ')}: ` +
        'one line per check, each citing as `file.md:line` the lines it compared across the ' +
        'skill, also when it found nothing. A re-read proves the text was seen, not compared.',
    )
  }

  allow()
}

main()
