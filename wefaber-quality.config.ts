import type { QualityConfig } from '@wefaber/quality'

const config: QualityConfig = {
  exclude: [
    // The Hive lab engine, ported verbatim from herramientas/hive (its own colours and constants).
    'src/hive',
    // The taste-skill kit, copied verbatim and checked by its own gate (kit-edited).
    'public/assets',
    '.taste-skill',
    'dist',
    '.claude',
  ],
}

export default config
