/** Reference-counted lock so the menu and a page transition can overlap without unlocking twice. */
let locks = 0
let previous = ''

export function lockScroll() {
  if (typeof document === 'undefined') return
  if (locks++ === 0) {
    previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
  }
}

export function unlockScroll() {
  if (typeof document === 'undefined' || locks === 0) return
  if (--locks === 0) document.documentElement.style.overflow = previous
}
