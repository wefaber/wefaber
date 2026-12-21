import { useLanguage } from '../i18n/language-context'
import { PageHero } from '../components/PageHero'
import { Mission } from '../components/sections/Mission'
import { TheName } from '../components/sections/TheName'
import { Values } from '../components/sections/Values'

export function ValuesPage() {
  const { t } = useLanguage()
  const page = t.pages['/values']

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        heading={page.heading}
        lede={page.lede}
      />
      <Mission />
      <TheName />
      <Values auto />
    </>
  )
}
