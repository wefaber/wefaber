import { Hero } from '../components/sections/Hero'
import { Products } from '../components/sections/Products'
import { PagesTeaser } from '../components/sections/PagesTeaser'
import { Contact } from '../components/sections/Contact'
import { HiveIntro } from '../components/hive/HiveIntro'
import { HiveStrip } from '../components/hive/HiveStrip'
import { DIVIDER } from '../components/hive/lattices'

/** Dividers share the page container so they line up with the content column. */
const DIVIDER_LAYOUT = 'mx-auto max-w-6xl px-5 sm:px-6'

export function HomePage() {
  return (
    <>
      <HiveIntro />
      <Hero />
      <Products />
      {/* Divider placed in the empty band between Products and the Values/Tech teaser. */}
      <HiveStrip
        lattice={DIVIDER}
        anim="row"
        seed={12}
        className={`${DIVIDER_LAYOUT} my-6 sm:mt-0.5 sm:mb-7`}
      />
      <PagesTeaser />
      {/* Divider placed in the empty band between the teaser and Contact. */}
      <HiveStrip
        lattice={DIVIDER}
        anim="row"
        seed={13}
        className={DIVIDER_LAYOUT}
      />
      <Contact />
    </>
  )
}
