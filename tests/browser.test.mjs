import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { fileURLToPath } from 'node:url'

const html = execFileSync(process.execPath, [fileURLToPath(new URL('../build.mjs', import.meta.url))], {encoding:'utf8'})
const script = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1]

test('browser build is self-contained and blocks outbound requests', () => {
  assert.match(html, /default-src 'none'/)
  assert.doesNotMatch(html, /\b(?:src|href|action)=|https?:\/\/|\bfetch\s*\(|XMLHttpRequest|localStorage/)
  const shared = readFileSync(new URL('../model.mjs', import.meta.url),'utf8')
  assert.ok(script.includes(shared.replace(/^export /gm,'')))
})

// A small DOM fixture checks the text bindings without any third-party packages.
for (const [language, unit, noDraw] of [['en','weeks','No draw'],['ja','週間','消費なし'],['zh','周','无需动用余额']]) {
  test('localized estimates in ' + language, () => {
    const element = () => ({
      classList: {toggle() {}}, children: [],
      append(...nodes) { this.children.push(...nodes) },
      replaceChildren(...nodes) { this.children = nodes }
    })
    const fields = Object.fromEntries([...html.matchAll(/ id="([^"]+)"/g)].map(m=>[m[1],element()]))
    const labels = [...html.matchAll(/ data-i="(\d+)"/g)].map(m=>({dataset:{i:m[1]}}))
    const document = {
      documentElement:{}, createElement:element, getElementById:id=>fields[id], querySelectorAll:()=>labels
    }
    for (const [id,value] of Object.entries({left:'23',redeemed:'7',plan:'free',mode:'weekly',weekly:'140',balance:'1'})) {
      fields[id].value = value
    }
    fields.signup.checked = true
    runInNewContext(script, {document,navigator:{language}})
    assert.ok(labels.length > 15 && labels.every(l=>l.textContent))
    assert.equal(fields.reward.children[0].textContent,'31B')
    assert.equal(fields.estimate.children[0].textContent,'25 '+unit)
    fields.weekly.value = '50'
    fields.inputs.oninput()
    assert.equal(fields.estimate.children[0].textContent,noDraw)
    fields.signup.checked = false
    fields.inputs.oninput()
    assert.equal(fields.reward.children[0].textContent,'30B')
  })
}
