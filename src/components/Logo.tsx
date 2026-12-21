import { site } from '../config/site'
import { MONOGRAM_SRC } from './hive/monogram'

/**
 * Brand mark paired with the name in the display face. The mark is the orb monogram from the
 * Hive lab; the image carries an empty alt because the wordmark beside it already names the
 * link. Giving both the same text would announce "WeFaber" twice.
 */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src={MONOGRAM_SRC}
        alt=""
        width={site.logoImageSize}
        height={site.logoImageSize}
        decoding="async"
        className="shrink-0"
        style={{
          width: site.logoImageSize,
          height: site.logoImageSize,
          borderRadius: '29%',
        }}
      />
      <span className="font-display text-[0.95rem] font-[900] tracking-[-0.01em] uppercase">
        {site.name}
      </span>
    </span>
  )
}
