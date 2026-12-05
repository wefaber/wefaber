import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { useRouter } from './router-context'

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  /** Internal href: a route, optionally with an anchor ('/#contact'). Use a plain <a> for external URLs. */
  to: string
}

/**
 * Client-side link. Modifier clicks, middle clicks and target="_blank" fall
 * through to the browser, so "open in new tab" keeps working.
 */
export function Link({ to, onClick, target, ...rest }: LinkProps) {
  const { navigate } = useRouter()

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (target && target !== '_self')
    ) {
      return
    }
    event.preventDefault()
    navigate(to)
  }

  return <a {...rest} href={to} target={target} onClick={handleClick} />
}
