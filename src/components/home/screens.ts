/**
 * The home's scroll map, in screens (scrollY / innerHeight): 0 the header forms, 1..5 one section
 * each (the last one, tools, holds for one half screen per tool), then the about section with one
 * tab every half screen, then the footer. The page snaps to these stops.
 */
import { clamp } from './math'

export const SECTIONS = 6
export const TOOLS = 4
export const TABS = 5
export const STEP = 0.5
export const TOOLS_AT = SECTIONS - 1
const HOLD = (TOOLS - 1) * STEP
export const ABOUT = SECTIONS + HOLD
export const FOOT = ABOUT + (TABS - 1) * STEP + 0.3
export const TRACK = FOOT + 2

export const toolScreen = (tool: number) => TOOLS_AT + tool * STEP
export const tabScreen = (tab: number) => ABOUT + tab * STEP
export const sectionScreen = (index: number) =>
  index === SECTIONS - 1 ? ABOUT : index + 1
/** The scroll position the sections see: it stands still while the tools are stepped through. */
export const sectionScroll = (s: number) => s - clamp(s - TOOLS_AT, 0, HOLD)

const steps = (count: number, at: (i: number) => number) =>
  Array.from({ length: count }, (_, i) => at(i))

export const STOPS: readonly number[] = [
  ...steps(TOOLS_AT, (i) => i),
  ...steps(TOOLS, toolScreen),
  ...steps(TABS, tabScreen),
  FOOT + 1,
]

const HASHES: Readonly<Record<string, number>> = {
  '#products': 1,
  '#jobit': 1,
  '#learnit': 2,
  '#mychecklist': 3,
  '#ether': 4,
  '#tools': TOOLS_AT,
  '#about': tabScreen(0),
  '#values': tabScreen(1),
  '#name': tabScreen(2),
  '#investors': tabScreen(3),
  '#contact': tabScreen(4),
}

export const hashScreen = (hash: string): number | null => HASHES[hash] ?? null
