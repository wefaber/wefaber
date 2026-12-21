import { useEffect } from 'react'
import { useLanguage } from '../../i18n/language-context'

/**
 * The studio's statement, mounted as the page's dealt moment (word-highlight, from the skill's
 * moments kit): one paragraph that turns from half ink to ink word by word as it crosses the
 * middle of the screen, one strong word to the accent. Reduced motion and no script show the
 * whole statement in ink.
 */
export function Statement() {
  const { t } = useLanguage()
  const s = t.statement

  // The kit mounts [data-moment] sections when moments.js evaluates. system.js loads it for the
  // first page; a fresh instance (unique query) mounts the section again after client-side
  // navigation back to the home page. mount() is idempotent per element.
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'module'
    script.src = `/assets/moments/moments.js?m=${Date.now()}`
    document.body.appendChild(script)
  }, [])

  return (
    <section
      className="section statement"
      id="measure"
      data-moment="word-highlight"
      aria-label={s.label}
    >
      <div className="wrap">
        <p className="t-label">{s.label}</p>
        <p className="mo-wh__text">
          {s.before}
          <strong>{s.strong}</strong>
          {s.after}
        </p>
      </div>
    </section>
  )
}
