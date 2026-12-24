import { useEffect, useRef, useState } from 'react'
import { Backers } from '../components/Backers'
import { AboutSlide } from '../components/home/AboutSlide'
import { startMorph, type Morph } from '../components/home/engine'
import { SiteMenu } from '../components/SiteMenu'
import { HomeFooter } from '../components/home/HomeFooter'
import { ProductSlides } from '../components/home/ProductSlides'
import { ToolsSlide } from '../components/home/ToolsSlide'
import {
  sectionScreen,
  STOPS,
  tabScreen,
  toolScreen,
  TRACK,
} from '../components/home/screens'
import { useTheme } from '../components/home/theme'
import { products } from '../content/products'
import { site } from '../config/site'
import { useLanguage } from '../i18n/language-context'
import '../components/home/home.css'

const nameOf = (slug: string) => products.find((p) => p.slug === slug)!.name

/**
 * The home: one scroll-driven page. The intro morphs a network into the products panel, the
 * wordmark becomes the header, each section opens over the last one and the footer joins the panel.
 */
export function HomePage() {
  const { t, lang, toggle } = useLanguage()
  const rootRef = useRef<HTMLDivElement>(null)
  const morph = useRef<Morph>(null)
  const [theme, changeTheme] = useTheme()
  const [section, setSection] = useState(0)
  const [tab, setTab] = useState(0)
  const [tool, setTool] = useState(0)
  const [etherSize, setEtherSize] = useState(0)

  useEffect(() => {
    const engine = startMorph(rootRef.current!, {
      tab: setTab,
      tool: setTool,
      section: setSection,
      ether: setEtherSize,
    })
    morph.current = engine
    return () => engine.stop()
  }, [])

  // The canvas colour follows the theme; header and footer sizes follow the language.
  useEffect(() => {
    morph.current?.repaint()
  }, [theme, lang])

  // A section opens at its top; reading one does not carry its scroll into the next tab.
  useEffect(() => {
    rootRef.current
      ?.querySelectorAll<HTMLElement>('.mh-slide__body')
      .forEach((body) => (body.scrollTop = 0))
  }, [section, tab, tool])

  function selectTab(index: number) {
    setTab(index)
    morph.current?.goto(tabScreen(index))
  }

  function selectTool(index: number) {
    setTool(index)
    morph.current?.goto(toolScreen(index), true)
  }

  const names = [
    ...['jobit', 'learnit', 'mychecklist', 'ether'].map(nameOf),
    t.home.toolsHeading,
    site.name,
  ]
  const slogan = t.home.slogan.map((word) => <span key={word}>{word} </span>)

  return (
    <div className="mh" data-theme={theme} ref={rootRef}>
      <canvas className="mh-canvas" data-mh="canvas" aria-hidden="true" />
      <a
        className="mh-jump"
        href="#jobit"
        onClick={(e) => {
          e.preventDefault()
          morph.current?.goto(1)
        }}
      >
        {t.nav.skipToContent}
      </a>
      <h1 className="mh-mark" data-mh="mark">
        {site.name}
        <span className="mh-sr">: {t.hero.headline}</span>
      </h1>
      <h2 className="mh-slogan" data-mh="slogan">
        {slogan}
      </h2>
      <div className="mh-backers" data-mh="backers">
        <Backers />
      </div>
      <p className="mh-tagline" data-mh="tagline">
        {slogan}
      </p>
      <h2 className="mh-heading" data-mh="heading">
        {t.home.productsHeading}
      </h2>

      <nav className="mh-nav" data-mh="nav" aria-label={t.nav.label}>
        <div className="mh-strand">
          {names.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-label={name}
              aria-current={section === i}
              onClick={() => morph.current?.goto(sectionScreen(i), true)}
            />
          ))}
        </div>
        <button
          className="mh-round"
          type="button"
          onClick={changeTheme}
          aria-label={t.home.theme}
          title={t.home.theme}
        >
          ◐
        </button>
        <button
          className="mh-round"
          type="button"
          onClick={() => morph.current?.replay()}
          aria-label={t.home.replay}
          title={t.home.replay}
        >
          ↻
        </button>
        <button
          className="mh-round mh-round--lang"
          type="button"
          onClick={toggle}
          aria-label={t.nav.switchToLabel}
          title={t.nav.switchToLabel}
        >
          {t.nav.switchTo}
        </button>
        <SiteMenu
          className="mh-round"
          onGo={(screen) => morph.current?.goto(screen, true)}
        />
      </nav>

      <main id="main" tabIndex={-1}>
        <div className="mh-panel" data-mh="panel">
          <ProductSlides etherSize={etherSize} />
          <ToolsSlide tool={tool} onSelect={selectTool} />
          <AboutSlide tab={tab} onSelect={selectTab} />
          <div className="mh-seam mh-seam--wave" data-seam="wave" />
          <div className="mh-seam mh-seam--soft" data-seam="soft" />
          <div className="mh-seam mh-seam--tint" data-seam="tint" />
          <canvas className="mh-fx" aria-hidden="true" />
        </div>
      </main>
      <HomeFooter onGo={(screen) => morph.current?.goto(screen, true)} />
      <button className="mh-skip" type="button" data-mh="skip">
        {t.home.skip}
      </button>
      <div style={{ height: `calc(${TRACK} * var(--vh, 100vh))` }} />
      {STOPS.map((screen) => (
        <i
          key={screen}
          className="mh-stop"
          aria-hidden="true"
          style={{ top: `calc(${screen} * var(--vh, 100vh))` }}
        />
      ))}
    </div>
  )
}
