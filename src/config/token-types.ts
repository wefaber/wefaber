/** Token name (without its prefix) to the value written in the CSS. */
type TokenSet = Readonly<Record<string, string>>

export interface Themes {
  readonly light: TokenSet
  readonly dark: TokenSet
}

export interface Tokens {
  /** index.html: --p-* and --p-inv-*, used by the inner pages. */
  readonly palette: Themes
  /** src/components/home/home.css: the home page's two themes. */
  readonly home: Themes
  /** public/assets/system.css */
  readonly kit: TokenSet
  /** public/assets/motion/motion.css */
  readonly motion: TokenSet
}
