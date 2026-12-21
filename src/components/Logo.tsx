import { site } from '../config/site'
import { Mono } from './Brand'

/**
 * Brand lockup: hive monogram paired with the name in the display face. The
 * image carries an empty alt because the wordmark beside it already names the
 * link; giving both the same text would announce "WeFaber" twice.
 */
export function Logo({
  size = 30,
  className = '',
}: {
  size?: number
  className?: string
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mono size={size} />
      <span className="wordmark text-ink">{site.name.toUpperCase()}</span>
    </span>
  )
}
