import tokens from 'virtual:tokens'
import { BrandFiles } from '../components/brand/BrandFiles'
import { BrandHero } from '../components/brand/BrandHero'
import { Colours, type Pair } from '../components/brand/DesignColours'
import {
  Buttons,
  Motion,
  Radii,
  TypeSpecimens,
} from '../components/brand/DesignSpecimens'
import { Sections } from '../components/brand/Sections'
import { useLanguage } from '../i18n/language-context'

const PAGE_PAIRS: readonly Pair[] = [
  ['ink', 'bg'],
  ['ink', 'surface'],
  ['muted', 'bg'],
  ['muted', 'surface'],
  ['accent', 'bg'],
  ['accent-ink', 'accent'],
  ['action-ink', 'action'],
]

const HOME_PAIRS: readonly Pair[] = [
  ['text', 'bg'],
  ['muted', 'bg'],
  ['on-node', 'node'],
]

function Principles() {
  const { t } = useLanguage()

  return (
    <ul className="brand-rows">
      {t.values.items.map((item) => (
        <li key={item.title}>
          <strong>{item.title}</strong>
          <p>{item.body}</p>
        </li>
      ))}
    </ul>
  )
}

export function DesignPage() {
  const { t } = useLanguage()
  const d = t.brand.design

  return (
    <>
      <BrandHero route="/design" />
      <Sections
        label={t.pages['/design'].eyebrow}
        items={[
          { id: 'principles', title: d.principles, body: <Principles /> },
          {
            id: 'color',
            title: d.color,
            body: (
              <>
                <p>{d.colorIntro}</p>
                <Colours
                  themes={tokens.palette}
                  pairs={PAGE_PAIRS}
                  caption={d.pagesCaption}
                />
              </>
            ),
          },
          {
            id: 'home-color',
            title: d.homeColor,
            body: (
              <Colours
                themes={tokens.home}
                pairs={HOME_PAIRS}
                caption={d.homeCaption}
              />
            ),
          },
          { id: 'type', title: d.type, body: <TypeSpecimens /> },
          { id: 'radii', title: d.radii, body: <Radii /> },
          { id: 'buttons', title: d.buttons, body: <Buttons /> },
          { id: 'motion', title: d.motion, body: <Motion /> },
          { id: 'brand', title: t.brand.files, body: <BrandFiles /> },
        ]}
      />
    </>
  )
}
