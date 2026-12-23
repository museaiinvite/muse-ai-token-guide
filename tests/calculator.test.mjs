import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { duration, rewards } from '../model.mjs'

function cli(...args) {
  const file = fileURLToPath(new URL('../muse-calc.mjs', import.meta.url))
  return spawnSync(process.execPath, [file, ...args], { encoding: 'utf8' })
}

test('sign-up reward is separate and never increases the available slots', () => {
  assert.deepEqual(rewards({ left: 23, redeemed: 7, signup: true }), {
    totalSlots: 30, signupB: 1, referralB: 7, earnedB: 8, potentialB: 23, ceilingB: 31
  })
  assert.equal(rewards({ left: 23, redeemed: 7 }).ceilingB, 30)
})

test('three uses left is ambiguous without the redeemed count', () => {
  assert.equal(rewards({ left: 3, redeemed: 27 }).totalSlots, 30)
  assert.equal(rewards({ left: 3, redeemed: 0, signup: true }).ceilingB, 4)
  assert.equal(rewards({ left: 0, redeemed: 20 }).potentialB, 0)
})

test('rejects incomplete or fractional invite counts and non-boolean bonus', () => {
  for (const left of [undefined, null, -1, 1.5, '1x', true, '', NaN, '1e5']) {
    assert.throws(() => rewards({ left, redeemed: 2 }))
  }
  assert.throws(() => rewards({ left: 2 }))
  assert.throws(() => rewards({ left: 2, redeemed: 0, signup: 'false' }))
})

test('weekly allowance comes first in the model', () => {
  assert.deepEqual(duration({ tokens: 1, days: 5 }), {
    balanceB: 1, allowanceM: 100, weeklyM: 140, drainM: 40, weeks: 25
  })
  assert.equal(duration({ tokens: 1, weekly: 140 }).weeks, 25)
  assert.equal(duration({ tokens: 3, plan: 'power', weekly: 620 }).weeks, 25)
  assert.equal(duration({ tokens: 1, plan: 'maximum', weekly: 3100 }).weeks, 10)
  assert.equal(duration({ tokens: 0.5, allowance: 450, weekly: 550 }).weeks, 5)
})

test('empty balance and no draw have distinct results', () => {
  assert.equal(duration({ tokens: 0, days: 7 }).weeks, 0)
  assert.equal(duration({ tokens: 1, days: 7 }).weeks, null)
  assert.equal(duration({ tokens: 1, weekly: 0 }).weeks, null)
  assert.ok(duration({ tokens: 1, days: 6.99 }).drainM > 0)
})

test('conflicting inputs, impossible estimates and invalid plans fail', () => {
  for (const extra of [{}, { weekly: 1, days: 3 }, { days: 8 }, { days: 0 }, { days: 'abc' },
    { weekly: -1 }, { weekly: Infinity }, { weekly: 2, plan: 'other' }, { days: 4, allowance: 0 },
    { weekly: 10, allowance: 40, plan: 'free' }, { days: 4, tokens: -1 }]) {
    assert.throws(() => duration({ tokens: 1, ...extra }))
  }
})

test('CLI accepts the original command and supports JSON', () => {
  const example = cli('--tokens=31', '--days-to-limit=5')
  assert.equal(example.status, 0)
  assert.match(example.stdout, /775 weeks/)
  const result = cli('invites', '--left=23', '--redeemed=7', '--signup', '--json')
  assert.equal(result.status, 0)
  assert.equal(JSON.parse(result.stdout).earnedB, 8)
  assert.equal(JSON.parse(cli('duration', '--tokens=1', '--weekly=100', '--json').stdout).weeks, null)
})

test('invalid CLI calls exit 2, without printing out the supplied values', () => {
  for (const args of [['--tokens=1','--days-to-limit=0'], ['--tokens=1','--weekly=abc'],
    ['--tokens=-1','--weekly=200'], ['--tokens=1','--weekly=3','--weekly=4'],
    ['invites','--left=1','--redeemed=1','--signup=false'], ['--unknown=example']]) {
    const result = cli(...args)
    assert.equal(result.status, 2)
    assert.equal(result.stdout, '')
    assert.doesNotMatch(result.stderr, /NaN|Infinity|--unknown=example/)
  }
})

test('aggregate counts reconcile without including individual records', () => {
  const data = JSON.parse(readFileSync(new URL('../data/invite-statistics.json', import.meta.url)))
  assert.ok(data.downloadedResults >= data.readablePosts && data.readablePosts >= data.distinctCodes)
  assert.equal(data.firstShared.reduce((sum, row) => sum + row.codes, 0), data.distinctCodes)
  assert.ok(data.firstShared.every(row => row.initiallyReportedAtMost3Left <= row.codes))
})
