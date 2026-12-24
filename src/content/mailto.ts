import { site } from '../config/site'

/** A mail link to the studio's one address, with the subject filled in. */
export function mailto(subject: string): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`
}
