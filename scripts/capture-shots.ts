/**
 * Retakes the home's product screenshots from the live sites with a headless Chrome, driven over
 * its DevTools protocol. A file is rewritten only when its picture really changed.
 *
 *   bun scripts/capture-shots.ts [out-dir]      CHROME=<path> if Chrome is not `google-chrome`
 */
import { mkdir, mkdtemp, rm } from 'node:fs/promises'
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

const out = process.argv[2] ?? 'public/home'
await mkdir(out, { recursive: true })
const profile = await mkdtemp(join(tmpdir(), 'shots-'))
const { chrome, url } = await launch(profile)
try {
  const cdp = await connect(url)
  for (const slug of SLUGS) {
    const site = products.find((p) => p.slug === slug)!.url
    // A product that is down keeps its last good picture, and the run fails.
    const { status } = await fetch(site)
    if (status !== 200) throw new Error(`${site} answered ${status}`)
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
      const loaded = cdp.once('Page.loadEventFired', sessionId!)
      await page('Page.navigate', { url: site })
      await loaded
      await Bun.sleep(SETTLE_MS)
      const { data } = await page('Page.captureScreenshot', { format: 'png' })
      const shot = await sharp(Buffer.from(data!, 'base64'))
        .webp({ quality: 82 })
        .toBuffer()
      const file = join(out, `${slug}${view.suffix}.webp`)
      const changed = await differs(shot, file)
      if (changed) await Bun.write(file, shot)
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
