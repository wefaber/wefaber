import tokens from 'virtual:tokens'
import { BrandFiles } from '../components/brand/BrandFiles'
import {
  Colours,
  PanelColours,
  type Pair,
} from '../components/brand/DesignColours'
import {
  Buttons,
  Motion,
  Radii,
  TypeSpecimens,
} from '../components/brand/DesignSpecimens'
import { Sections } from '../components/brand/Sections'
import { useLanguage } from '../i18n/language-context'

const PAIRS: readonly Pair[] = [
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
              <Colours themes={tokens.home} pairs={PAIRS} />
            </>
          ),
        },
        {
          id: 'products',
          title: d.panels,
          body: <PanelColours panels={tokens.panels} />,
        },
        { id: 'type', title: d.type, body: <TypeSpecimens /> },
        { id: 'radii', title: d.radii, body: <Radii /> },
        { id: 'buttons', title: d.buttons, body: <Buttons /> },
        { id: 'motion', title: d.motion, body: <Motion /> },
        { id: 'brand', title: t.brand.files, body: <BrandFiles /> },
      ]}
    />
  )
}
