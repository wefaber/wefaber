/**
 * The site's footer: links by section and the wordmark. On the home (`onGo`) it rises joined to
 * the panel and its links scroll; on inner pages they load the home at that section.
 */
import { useEffect, useRef, type MouseEvent, type PointerEvent } from 'react'
import { site } from '../../config/site'
import { useLanguage } from '../../i18n/language-context'
import { watchFooterJoin } from './footerJoin'
import { clamp } from './math'
import { hashScreen } from './screens'

const SECTIONS = [
  ['#jobit', 'JobIt'],
  ['#learnit', 'LearnIt'],
  ['#mychecklist', 'MyChecklist'],
  ['#ether', 'Ether'],
] as const

/** Home screens. Investors and contact have their own pages, linked below. */
const ABOUT = ['#about', '#values', '#name'] as const

/** Variable weight by distance to the pointer, letter by letter. */
function useLetterWeight() {
  const water = useRef<HTMLParagraphElement>(null)
  const letters = () => [...(water.current?.children ?? [])] as HTMLElement[]
  return {
    water,
    onPointerMove: (e: PointerEvent) => {
      for (const letter of letters()) {
        const box = letter.getBoundingClientRect()
        const away = Math.abs(e.clientX - box.x - box.width / 2)
        letter.style.fontWeight = String(
          Math.round(400 + 300 * clamp(1 - away / (window.innerWidth * 0.2))),
        )
      }
    },
    onPointerLeave: () => {
      for (const letter of letters()) letter.style.fontWeight = ''
    },
  }
}

export function HomeFooter({ onGo }: { onGo?: (screen: number) => void }) {
  const { t } = useLanguage()
  const { water, onPointerMove, onPointerLeave } = useLetterWeight()

  const join = useRef<HTMLCanvasElement>(null)
  // On the home the scroll engine draws the join.
  useEffect(() => {
    if (onGo) return
    const canvas = join.current!
    return watchFooterJoin(canvas.parentElement!, canvas)
  }, [onGo])

  const jump = (hash: string) => (e: MouseEvent) => {
    e.preventDefault()
    onGo!(hashScreen(hash)!)
  }
  const link = (hash: string, label: string) => (
    <a key={hash} href={onGo ? hash : `/${hash}`} onClick={onGo && jump(hash)}>
      {label}
    </a>
  )

  return (
    <footer
      className="mh-footer"
      data-mh="footer"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <canvas
        ref={join}
        className="mh-join"
        data-mh="join"
        aria-hidden="true"
      />
      <nav className="mh-footer__links" aria-label={t.footer.sitemapLabel}>
        <div>
          <h2>{t.home.footerGroups[0]}</h2>
          {SECTIONS.map(([hash, label]) => link(hash, label))}
          {link('#tools', t.home.toolsHeading)}
        </div>
        <div>
          <h2>{t.home.footerGroups[1]}</h2>
          {ABOUT.map((hash, i) => link(hash, t.home.tabs[i]!))}
          <a href="/investors/">{t.pages['/investors'].eyebrow}</a>
          <a href="/contacto/">{t.pages['/contacto'].eyebrow}</a>
          <a href="/press/">{t.pages['/press'].eyebrow}</a>
        </div>
        <div>
          <h2>{t.home.footerGroups[2]}</h2>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a
            href={site.social.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href={site.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="/tech/">{t.home.tech}</a>
          <a href="/design/">{t.pages['/design'].eyebrow}</a>
          <a href="/changelog/">{t.pages['/changelog'].eyebrow}</a>
          <span>
            © {new Date().getFullYear()} {site.legalName}
          </span>
        </div>
      </nav>
      <div className="mh-footer__water" aria-hidden="true">
        <p ref={water}>
          {[...site.name].map((letter, i) => (
            <span key={i}>{letter}</span>
          ))}
        </p>
      </div>
    </footer>
  )
}
