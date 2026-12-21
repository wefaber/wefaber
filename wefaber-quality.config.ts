// `src/hive` is the hive engine ported verbatim from the Hive lab (herramientas/hive v0.3.0):
// the WebGL2 shader, the lattice/animation math, the SVG monogram builder and the real 80-day
// activity data. Its palette is brand-token data the shader reads as numbers, and its module
// shape mirrors the lab's public surface; the files stay byte-compatible with the lab so the
// strips, intro and monogram render exactly like the approved "En wefaber.net" mockup.
export default {
  exclude: ['src/hive'],
}
