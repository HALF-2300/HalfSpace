import assert from 'node:assert/strict'
import test from 'node:test'
import * as order from '../lib/play/cosmicOrder.ts'
import { fly, LEVELS, MAX_PULL } from '../lib/play/gravityShot.ts'
import { QUESTIONS, SOURCES } from '../data/questions.ts'
import slugs from '../data/questionSlugs.json' with { type: 'json' }

test('every daily puzzle for three years has five clearly different items, shuffled', () => {
  for (let n = 1; n <= 1100; n++) {
    const { answer, start } = order.puzzle(n)
    assert.equal(answer.length, order.SIZE, `puzzle ${n}`)
    assert.ok(answer.every((item, i) => !i || item[2] > answer[i - 1][2]))
    assert.deepEqual([...start].sort(), [0, 1, 2, 3, 4])
    assert.ok(order.marks(start).filter(Boolean).length <= 1)
  }
  assert.deepEqual(order.puzzle(42), order.puzzle(42))
})

test('daily puzzle numbers go up by one at local midnight', () => {
  assert.equal(order.puzzleNumber(new Date(2026, 11, 14, 0, 1)), 1)
  assert.equal(order.puzzleNumber(new Date(2026, 11, 14, 23, 59)), 1)
  assert.equal(order.puzzleNumber(new Date(2026, 11, 15, 0, 0)), 2)
  assert.equal(order.puzzleNumber(new Date(2027, 2, 29)) - order.puzzleNumber(new Date(2027, 2, 28)), 1)
})

test('winning, losing and streaks', () => {
  const day = (number: number, from: order.Saved, right: boolean) => ({ ...from, number, rows: [], order: right ? [0, 1, 2, 3, 4] : [1, 0, 2, 3, 4] })
  let s = order.guess(day(1, order.EMPTY, true))
  s = order.guess(day(2, s, true))
  assert.deepEqual([s.streak, s.best, s.won, s.played], [2, 2, 2, 2])
  assert.equal(order.guess(day(4, s, true)).streak, 1, 'a missed day starts again')
  let lost = day(3, s, false)
  for (let i = 0; i < order.TRIES; i++) lost = order.guess(lost) as typeof lost
  assert.deepEqual([lost.streak, lost.best, lost.played, lost.won], [0, 2, 3, 2])
  assert.deepEqual(order.readSaved(JSON.stringify(s)), s)
  for (const bad of [null, 'x', '{}', '[]', '{"order":[0,0,0,0,0],"rows":"a","streak":-1}']) assert.deepEqual(order.readSaved(bad), order.EMPTY)
  assert.match(order.shareText(7, [[true, false, true, true, true], [true, true, true, true, true]], 'en', 'u'), /Cosmic Order 7 · 2\/4\n🪐⚫🪐🪐🪐\n/)
})

test('every gravity level can be solved, and only the first by aiming straight at the goal', () => {
  LEVELS.forEach((level, index) => {
    let hits = 0
    let tries = 0
    for (let angle = 0; angle < 360; angle += 2) {
      for (let pull = 60; pull <= MAX_PULL; pull += 10) {
        tries++
        const a = (angle * Math.PI) / 180
        if (fly(level, Math.cos(a) * pull, Math.sin(a) * pull).state === 'goal') hits++
      }
    }
    const share = (100 * hits) / tries
    console.log(`  ${index + 1}. ${level.name}: ${hits} of ${tries} shots work (${share.toFixed(2)}%)`)
    assert.ok(hits >= 8, `${level.name} is too hard (${hits})`)
    const [dx, dy] = [level.goal[0] - level.start[0], level.goal[1] - level.start[1]]
    const d = Math.hypot(dx, dy)
    const straight = fly(level, (-dx / d) * MAX_PULL, (-dy / d) * MAX_PULL).state === 'goal'
    if (index) assert.equal(straight, false, `${level.name} is solved by aiming straight at full power`)
  })
})

test('questions: complete in every language, with known sources and unique addresses', () => {
  assert.deepEqual(QUESTIONS.map((q) => q.slug), slugs, 'data/questionSlugs.json is out of date')
  assert.equal(new Set(slugs).size, slugs.length)
  for (const q of QUESTIONS) {
    assert.ok(q.sources.length && q.sources.every((s) => s in SOURCES), q.slug)
    for (const lang of ['ar', 'es', 'zh'] as const) {
      assert.equal(q.en.body.length, q[lang].body.length, `${q.slug}: ${lang} differs in length`)
    }
    assert.ok(/[؀-ۿ]/.test(q.ar.q + q.ar.short) && q.ar.body.every((p) => /[؀-ۿ]/.test(p)))
    assert.ok(q.es.q !== q.en.q && q.es.body.every((p) => p.length > 20), `${q.slug}: Spanish`)
    assert.ok(/[\u4e00-\u9fff]/.test(q.zh.q + q.zh.short) && q.zh.body.every((p) => /[\u4e00-\u9fff]/.test(p)), `${q.slug}: Chinese`)
    assert.ok(q.en.short.length <= 190, `${q.slug}: short answer is ${q.en.short.length} characters`)
  }
})
