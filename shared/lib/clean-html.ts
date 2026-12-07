/**
 * Runtime port of the clean-html build integration: every page here is server-rendered, so a
 * build:done hook never sees the HTML. Per response it
 *  1. removes HTML comments outside <style>, <pre>, and <textarea>;
 *  2. minifies classic inline scripts (GTM, gtag, the motion flag), cached by their source;
 *  3. lowers module scripts to fetchpriority="low" and modulepreloads their shared chunks at low
 *     priority. Module scripts are already deferred, but Lighthouse treats every high-priority
 *     script that finishes before FCP as render-blocking.
 * JSON-LD, inline module scripts, and other script types are left untouched.
 */
import { stat, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

type Minify = (filename: string, code: string) => Promise<{ code: string; errors: unknown[] }>

const MARKUP_PATTERN =
  /(<style\b[\s\S]*?<\/style>|<pre\b[\s\S]*?<\/pre>|<textarea\b[\s\S]*?<\/textarea>)|(<script\b([^>]*)>([\s\S]*?)<\/script>)|<!--(?!\[if|<!\[endif)[\s\S]*?-->/g
const MODULE_SCRIPT_PATTERN = /<script type="module" src="(\/[^"]+\.js)"><\/script>/g
const STATIC_IMPORT_PATTERN = /(?:\bfrom|\bimport)\s*["'](\.\/[^"']+\.js)["']/g

const minifiedScripts = new Map<string, string>()
const chunkImports = new Map<string, string[]>()
let minifier: Promise<Minify | null> | undefined
let clientDirectory: Promise<string | null> | undefined

/** rolldown ships with Vite; without it scripts are simply left as written. */
function loadMinifier(): Promise<Minify | null> {
  minifier ??= import('rolldown/utils').then(
    (module) => module.minify as Minify,
    () => null,
  )

  return minifier
}

async function isDirectory(candidate: string): Promise<boolean> {
  try {
    return (await stat(candidate)).isDirectory()
  } catch {
    return false
  }
}

/** The bundled server lives somewhere under dist/server, so the client build is found by walking up. */
function findClientDirectory(): Promise<string | null> {
  clientDirectory ??= (async () => {
    let directory = path.dirname(fileURLToPath(import.meta.url))

    for (let depth = 0; depth < 5; depth += 1) {
      const candidate = path.join(directory, 'client')

      if (await isDirectory(path.join(candidate, '_astro'))) return candidate

      directory = path.dirname(directory)
    }

    const fallback = path.resolve('dist/client')

    return (await isDirectory(path.join(fallback, '_astro'))) ? fallback : null
  })()

  return clientDirectory
}

async function collectImports(
  root: string,
  source: string,
  seen: Set<string>,
): Promise<Set<string>> {
  let direct = chunkImports.get(source)

  if (!direct) {
    direct = []

    try {
      const code = await readFile(path.join(root, source), 'utf8')

      for (const match of code.matchAll(STATIC_IMPORT_PATTERN)) {
        direct.push(path.posix.join(path.posix.dirname(source), match[1]))
      }
    } catch {
      direct = []
    }

    chunkImports.set(source, direct)
  }

  for (const dependency of direct) {
    if (seen.has(dependency)) continue

    seen.add(dependency)
    await collectImports(root, dependency, seen)
  }

  return seen
}

async function minifyScript(whole: string, attributes: string, body: string): Promise<string> {
  const type = /\btype\s*=\s*["']?([^"'\s>]+)/.exec(attributes)?.[1]
  const isClassic = !type || type === 'text/javascript'

  if (/\bsrc\s*=/.test(attributes) || !isClassic || !body.trim()) return whole

  const cached = minifiedScripts.get(body)

  if (cached !== undefined) return `<script${attributes}>${cached}</script>`

  const minify = await loadMinifier()

  if (!minify) return whole

  try {
    const result = await minify('inline.js', body)

    if (result.errors.length > 0) return whole

    const code = result.code.trim()
    minifiedScripts.set(body, code)

    return `<script${attributes}>${code}</script>`
  } catch {
    return whole
  }
}

async function lowerModulePriority(html: string): Promise<string> {
  const sources: string[] = []
  let output = html.replace(MODULE_SCRIPT_PATTERN, (_, source: string) => {
    sources.push(source)

    return `<script type="module" fetchpriority="low" src="${source}"></script>`
  })

  const root = sources.length > 0 ? await findClientDirectory() : null

  if (!root) return output

  const chunks = new Set<string>()

  for (const source of sources) await collectImports(root, source, chunks)
  for (const source of sources) chunks.delete(source)

  const links = [...chunks]
    .map((href) => `<link rel="modulepreload" fetchpriority="low" href="${href}">`)
    .join('')

  if (links) output = output.replace('</head>', `${links}</head>`)

  return output
}

export async function cleanHtml(html: string): Promise<string> {
  const parts: Array<Promise<string> | string> = []
  let cursor = 0

  for (const match of html.matchAll(MARKUP_PATTERN)) {
    const [whole, preserved, script, attributes, body] = match
    const index = match.index ?? 0

    parts.push(html.slice(cursor, index))
    cursor = index + whole.length

    if (preserved) parts.push(whole)
    else if (script) parts.push(minifyScript(whole, attributes ?? '', body ?? ''))
  }

  parts.push(html.slice(cursor))

  return lowerModulePriority((await Promise.all(parts)).join(''))
}
