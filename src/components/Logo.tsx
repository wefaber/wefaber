import { site } from '../config/site'
import { MONOGRAM_SRC } from './hive/monogram'

/**
 * Brand lockup: the orb monogram from the Hive lab beside the name in the display face. The
 * image carries an empty alt because the wordmark beside it already names the link. Giving both
 * the same text would announce "WeFaber" twice.
 */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`logo-lockup ${className}`}>
      <img
        src={MONOGRAM_SRC}
        alt=""
        width={site.logoImageSize}
        height={site.logoImageSize}
        decoding="async"
      />
      <span className="logo-lockup__name">{site.name}</span>
    </span>
  )
}
