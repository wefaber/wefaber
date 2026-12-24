import { useLayoutEffect, useRef } from 'react'

/** Puts the menu's highlight under the selected tab, so it slides there. */
export function useHighlight(tab: number, lang: string) {
  const menu = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = menu.current!
    const place = () => {
      const button = el.children[tab] as HTMLElement
      el.style.setProperty('--x', `${button.offsetLeft}px`)
      el.style.setProperty('--y', `${button.offsetTop}px`)
      el.style.setProperty('--w', `${button.offsetWidth}px`)
      el.style.setProperty('--h', `${button.offsetHeight}px`)
      el.dataset.highlight = ''
    }
    place()
    const sizes = new ResizeObserver(place)
    sizes.observe(el)
    return () => sizes.disconnect()
  }, [tab, lang])
  return menu
}
