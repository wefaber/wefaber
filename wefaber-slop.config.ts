// The load intro (Hive lab, "En wefaber.net") opens a radial hole in its ink cover by writing
// `radial-gradient(circle, transparent … #000 …)` to mask-image. That gradient is an alpha
// mask, not a glow painted behind the content, so the blob tell does not apply.
export default {
  mute: {
    'color/blob':
      'The radial-gradient in HiveIntro.tsx is a mask-image edge that dissolves the ink cover; it paints no glow.',
  },
}
