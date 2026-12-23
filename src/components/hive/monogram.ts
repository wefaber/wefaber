import { HIVE_MONOS, VARIANTS, hiveMonoSvg } from '../../hive'

const mono = HIVE_MONOS.find((m) => m.id === 'hive6-circle')
const primary = VARIANTS[0]

/**
 * Orb monogram (hive6-circle, bosque on lime-600), rendered as an inline SVG data URI. It is
 * the mark that covers the nav and footer logo square in the "En wefaber.net" lab mockup.
 */
export const MONOGRAM_SRC = mono
  ? `data:image/svg+xml;utf8,${encodeURIComponent(hiveMonoSvg(mono.hive, mono.shape, primary))}`
  : ''
