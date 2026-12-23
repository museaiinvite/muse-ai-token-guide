import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { resolve, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))

test('every local guide and image link resolves inside the project', () => {
  let checked = 0
  for (const folder of [root, resolve(root, 'docs')]) {
    for (const name of readdirSync(folder).filter(f => f.endsWith('.md'))) {
      const file = resolve(folder, name)
      const source = readFileSync(file, 'utf8')
      for (const [, link] of source.matchAll(/\]\(([^)]+)\)/g)) {
        if (link.startsWith('https://')) continue
        const target = resolve(dirname(file), link)
        assert.ok(!relative(root, target).startsWith('..'))
        assert.ok(statSync(target).isFile(), link)
        checked++
      }
    }
  }
  assert.ok(checked >= 15)
})

test('documented invitation examples balance for every slot count', async () => {
  const { rewards } = await import('../model.mjs')
  for (const total of [3, 20, 30]) {
    for (let left = 0; left <= total; left++) {
      for (const signup of [false, true]) {
        const r = rewards({left, redeemed:total-left, signup})
        assert.equal(r.totalSlots, total)
        assert.equal(r.earnedB + r.potentialB, total + Number(signup))
      }
    }
  }
})
