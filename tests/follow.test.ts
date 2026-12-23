import { expect, test } from 'bun:test'
import { follow, SCREEN_SECONDS } from '../src/components/home/math.ts'

test('one screen of scroll plays over SCREEN_SECONDS', () => {
  let shown = 0
  let frames = 0
  while (shown < 1 && frames < 600) {
    shown = follow(shown, 1, 1 / 60)
    frames++
  }
  expect(frames / 60).toBeCloseTo(SCREEN_SECONDS, 1)
})

test('a touch screen catches up sooner', () => {
  expect(follow(0, 1, 0.35, 0.35)).toBe(1)
})

test('a long jump skips to the last screen', () => {
  expect(follow(0, 8, 0)).toBe(7)
  expect(follow(8, 0, 0)).toBe(1)
})

test('a jump lands on a whole screen, never half way through a section', () => {
  expect(follow(0, 6.4, 0)).toBe(6)
  expect(follow(8, 2.6, 0)).toBe(3)
})
