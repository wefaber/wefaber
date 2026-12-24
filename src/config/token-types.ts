/** Token name (without its prefix) to the value written in the CSS. */
type TokenSet = Readonly<Record<string, string>>

export interface Themes {
  readonly light: TokenSet
  readonly dark: TokenSet
}

/** All of them come from src/components/home/home.css. */
export interface Tokens {
  readonly home: Themes
  /** Each product's own section, by slug: `base` behind `fg`. */
  readonly panels: Readonly<Record<string, TokenSet>>
  /** Type (`t-`), radii (`r-`), durations (`m-`) and the easing. */
  readonly ui: TokenSet
}
