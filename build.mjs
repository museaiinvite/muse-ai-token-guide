// Write the optional self-contained browser edition to stdout.
import { readFileSync } from 'node:fs'
const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')
const model = read('model.mjs').replace(/^export /gm, '')
const label = n => '<span data-i="'+n+'"></span>'
const input = (n, id, value, mode = 'decimal') =>
  '<label>'+label(n)+'<input id="'+id+'" inputmode="'+mode+'" value="'+value+'"></label>'
const select = (n,id,items) => '<label>'+label(n)+'<select id="'+id+'">'+items.map((item,i)=>
  '<option value="'+item+'" data-i="'+(n+1+i)+'"></option>').join('')+'</select></label>'
const output = (n,id) => '<div class="result"><span class="key" data-i="'+n+'"></span><div aria-live="polite" id="'+id+'"></div></div>'
console.log(`<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'none'; base-uri 'none'">
<title>Muse AI · Invite &amp; Token Calculator</title>
<meta name="description" content="Estimate referral rewards and additional token duration offline. English, 日本語, 中文。">
<meta name="launchpad-group" content="出海 SEO">
<style>${read('web/calculator.css')}</style></head>
<body><main><header><div class="brand"><span class="icon" aria-hidden="true">∑</span>Muse AI Invite</div>
<select id="lang" aria-label="Language"><option value="en">English</option><option value="ja">日本語</option><option value="zh">中文</option></select></header>
<h1 data-i="0"></h1><p data-i="1"></p>
<form id="inputs" autocomplete="off"><section>
<article><h2 data-i="2"></h2>
<div class="row">${input(3,'left',23,'numeric')}${input(4,'redeemed',7,'numeric')}</div>
<label class="check"><input type="checkbox" id="signup" checked>${label(5)}</label>
${output(6,'reward')}<small data-i="10"></small></article>
<article><h2 data-i="11"></h2>
<div class="row">${input(12,'balance',1)}${select(13,'plan',['free','power','maximum','custom'])}</div>
<div id="quota" class="row" hidden>${input(18,'allowance',100)}</div>
<div class="row">${select(19,'mode',['weekly','days'])}<div id="week" style="flex:1;min-width:0">${input(20,'weekly',140)}</div>
<div id="day" style="flex:1;min-width:0" hidden>${input(21,'days',5)}</div></div>
${output(22,'estimate')}<small data-i="28"></small></article>
</section></form>
<footer><span data-i="32"></span><button type="button" id="reset" data-i="31"></button></footer>
</main><script type="module">${model}\n${read('web/app.js')}</script></body></html>`)
