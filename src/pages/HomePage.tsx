import { Hero } from '../components/sections/Hero'
import { Products } from '../components/sections/Products'
import { PagesTeaser } from '../components/sections/PagesTeaser'
import { Contact } from '../components/sections/Contact'

export function HomePage() {
  return (
    <>
      <Hero />
      <Products />
      <PagesTeaser />
      <Contact />
    </>
  )
}
