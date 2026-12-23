/**
 * @wefaber/annotate pauses CSS and Web Animations only. These canvases and loops are ours, so they
 * watch for the style it adds to <head> while paused and hold still too.
 */
export const isFrozen = () =>
  document.head.querySelector('style[data-wf-freeze]') !== null

export function watchFreeze(change: () => void) {
  const observer = new MutationObserver(change)
  observer.observe(document.head, { childList: true })
  return () => observer.disconnect()
}
