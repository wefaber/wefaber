/**
 * Retakes the home's product screenshots with a headless Chrome, driven over
 * its DevTools protocol. A file is rewritten only when its picture really changed.
 *
 *   bun scripts/capture-shots.ts [--local] [--out <dir>] [slug...]
 *
 * Live mode (default) hits each product's public site. In `--local` mode it hits
 * the dev servers instead, for screenshots that show the real app:
 *   jobit       SHOTS_JOBIT_URL       (default http://localhost:5173/)
 *   mychecklist SHOTS_MYCHECKLIST_URL (default http://localhost:5191/auth/dev?return=/)
 *               needs the dev server with MYCHECKLIST_DEV_LOGIN=1 and a list with items
 *   learnit     SHOTS_LEARNIT_URL     (skipped without it)
 * A live capture that doesn't look like the app (login gate, error state) is
 * skipped and keeps the previous image.
 *
 * CHROME=<path> if Chrome/Edge is not `google-chrome`.
 */
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import sharp from 'sharp'
import { products } from '../src/content/products.ts'

const SLUGS = ['jobit', 'learnit', 'mychecklist']
const VIEWS = [
  { suffix: '', width: 1440, height: 900, scale: 1, mobile: false },
  { suffix: '-m', width: 375, height: 812, scale: 2, mobile: true },
]
/** Time for fonts, data and entrance animations after the load event. */
const SETTLE_MS = 6000
/** Mean difference per channel (0..255) under which two captures are the same picture. */
const SAME = 1.5

/** Pre-navigation setup so dev-only helpers and onboarding don't cover the product. */
const SETUP: Record<string, string | undefined> = {
  jobit: `try {
    const key = 'jobit.prefs.v1'
    const prefs = JSON.parse(localStorage.getItem(key) || '{}')
    prefs.onboardingSnoozedUntil = '2099-01-01T00:00:00.000Z'
    prefs.introSeenAt = '2026-01-01T00:00:00.000Z'
    localStorage.setItem(key, JSON.stringify(prefs))
  } catch {}`,
}
/** Dev-only chrome injected by the dev servers (annotate toolbar, direct-links panel). */
const HIDE_DEV = `(() => {
  const style = document.createElement('style')
  style.textContent = 'wefaber-annotate,[data-dev-links]{display:none!important}'
  document.head.appendChild(style)
})()`
/** What has to be on the page for the capture to be representative. */
const READY: Record<string, string | undefined> = {
  jobit: `document.querySelectorAll('article').length > 0 && !document.querySelector('[data-onboarding-reminder]')`,
  mychecklist: `document.querySelectorAll('[data-item-id]').length > 0`,
}

function localUrl(slug: string): string | undefined {
  if (slug === 'jobit')
    return process.env.SHOTS_JOBIT_URL ?? 'http://localhost:5173/'
  if (slug === 'mychecklist')
    return (
      process.env.SHOTS_MYCHECKLIST_URL ??
      'http://localhost:5191/auth/dev?return=/'
    )
  return process.env[`SHOTS_${slug.toUpperCase()}_URL`]
}

interface Message {
  id?: number
  method?: string
  sessionId?: string
  result?: Record<string, string>
  error?: { message: string }
}

async function launch(profile: string) {
  const chrome = Bun.spawn(
    [
      process.env.CHROME ?? 'google-chrome',
      '--headless=new',
      '--remote-debugging-port=0',
      `--user-data-dir=${profile}`,
      '--hide-scrollbars',
      'about:blank',
    ],
    { stderr: 'pipe', stdout: 'ignore' },
  )
  const decoder = new TextDecoder()
  let log = ''
  for await (const chunk of chrome.stderr) {
    log += decoder.decode(chunk)
    const url = /DevTools listening on (ws:\S+)/.exec(log)?.[1]
    if (url) return { chrome, url }
  }
  throw new Error(`Chrome did not start:\n${log}`)
}

async function connect(url: string) {
  const socket = new WebSocket(url)
  await new Promise((resolve, reject) => {
    socket.onopen = resolve
    socket.onerror = reject
  })
  const waiting = new Map<number, (m: Message) => void>()
  const events = new Map<string, () => void>()
  let id = 0
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(String(data)) as Message
    if (message.id) waiting.get(message.id)?.(message)
    else events.get(`${message.sessionId}:${message.method}`)?.()
  }
  return {
    send(method: string, params: object = {}, sessionId?: string) {
      return new Promise<Record<string, string>>((resolve, reject) => {
        waiting.set(++id, (m) =>
          m.error
            ? reject(new Error(`${method}: ${m.error.message}`))
            : resolve(m.result!),
        )
        socket.send(JSON.stringify({ id, method, params, sessionId }))
      })
    },
    once(method: string, sessionId: string) {
      return new Promise<void>((resolve) =>
        events.set(`${sessionId}:${method}`, () => resolve()),
      )
    },
  }
}

async function differs(shot: Buffer, file: string) {
  if (!(await Bun.file(file).exists())) return true
  const pixels = (input: Buffer | string) =>
    sharp(input)
      .resize(160, 160, { fit: 'fill' })
      .removeAlpha()
      .raw()
      .toBuffer()
  const [a, b] = await Promise.all([pixels(shot), pixels(file)])
  const total = a.reduce((sum, v, i) => sum + Math.abs(v - b[i]!), 0)
  return total / a.length > SAME
}

const args = process.argv.slice(2)
const local = args.includes('--local')
let out = 'public/home'
const picked: string[] = []
for (let i = 0; i < args.length; i++) {
  const arg = args[i]!
  if (arg === '--local') continue
  if (arg === '--out') out = args[++i] ?? out
  else if (SLUGS.includes(arg)) picked.push(arg)
  else out = arg
}
const slugs = picked.length > 0 ? picked : SLUGS
await mkdir(out, { recursive: true })
const profile = await mkdtemp(join(tmpdir(), 'shots-'))
const { chrome, url } = await launch(profile)
try {
  const cdp = await connect(url)
  for (const slug of slugs) {
    const site = local
      ? localUrl(slug)
      : products.find((p) => p.slug === slug)!.url
    if (!site) {
      console.log(`${slug}: sin SHOTS_${slug.toUpperCase()}_URL, se saltea`)
      continue
    }
    if (!local) {
      // A product that is down keeps its last good picture, and the run fails.
      const { status } = await fetch(site)
      if (status !== 200) throw new Error(`${site} answered ${status}`)
    }
    for (const view of VIEWS) {
      const { targetId } = await cdp.send('Target.createTarget', {
        url: 'about:blank',
      })
      const { sessionId } = await cdp.send('Target.attachToTarget', {
        targetId,
        flatten: true,
      })
      const page = (method: string, params?: object) =>
        cdp.send(method, params, sessionId)
      await page('Page.enable')
      await page('Emulation.setDeviceMetricsOverride', {
        width: view.width,
        height: view.height,
        deviceScaleFactor: view.scale,
        mobile: view.mobile,
      })
      await page('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-color-scheme', value: 'dark' }],
      })
      if (SETUP[slug]) {
        await page('Page.addScriptToEvaluateOnNewDocument', {
          source: SETUP[slug]!,
        })
      }
      const loaded = cdp.once('Page.loadEventFired', sessionId!)
      await page('Page.navigate', { url: site })
      await loaded
      await Bun.sleep(SETTLE_MS)
      await page('Runtime.evaluate', { expression: HIDE_DEV })
      await Bun.sleep(200)
      const check = READY[slug]
      if (check) {
        let ready = false
        for (let attempt = 0; attempt < 20 && !ready; attempt++) {
          if (attempt > 0) await Bun.sleep(1000)
          const evaluated = await page('Runtime.evaluate', {
            expression: check,
            returnByValue: true,
          })
          const outcome = evaluated.result as unknown as { value?: unknown }
          ready = outcome?.value === true
        }
        if (!ready) {
          await cdp.send('Target.closeTarget', { targetId })
          if (local) {
            throw new Error(
              `${slug}: la captura no muestra la app (¿faltan datos?)`,
            )
          }
          console.log(
            `${slug}${view.suffix}: no parece la app (login o error), se mantiene la imagen anterior`,
          )
          continue
        }
      }
      const { data } = (await page('Page.captureScreenshot', {
        format: 'png',
      })) as { data: string }
      const shot = await sharp(Buffer.from(data, 'base64'))
        .webp({ quality: 82 })
        .toBuffer()
      const file = join(out, `${slug}${view.suffix}.webp`)
      const changed = await differs(shot, file)
      if (changed) await writeFile(file, shot)
      console.log(`${file}: ${changed ? 'updated' : 'unchanged'}`)
      await cdp.send('Target.closeTarget', { targetId })
    }
  }
} finally {
  chrome.kill()
  await chrome.exited
  // Windows holds the profile's files a moment after exit.
  await rm(profile, { recursive: true, force: true, maxRetries: 5 }).catch(
    () => {},
  )
}
