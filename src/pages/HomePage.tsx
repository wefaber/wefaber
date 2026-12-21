import { Hero } from '../components/sections/Hero'
import { Products } from '../components/sections/Products'
import { MoreProducts } from '../components/sections/MoreProducts'
import { Tools } from '../components/sections/Tools'
import { Statement } from '../components/sections/Statement'
import { Values } from '../components/sections/Values'
import { TechSection } from '../components/sections/TechSection'

/**
 * Home page: a stack of screens (layout-v4.md). The hero alone on the first; then one section
 * per idea, each exactly one screen tall with one h2 and the page's Hive band.
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <Products />
      <MoreProducts />
      <Tools />
      <Statement />
      <Values withBand showLink />
      <TechSection />
    </>
  )
}
