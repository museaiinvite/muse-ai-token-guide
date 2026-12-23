const words = {
  en: ['Muse token calculator','Enter counts only. No invite code, sign-in or network required.',
    'Invite rewards','Uses left','Already redeemed','I received the separate 1B sign-up bonus',
    'Cumulative ceiling','Invite slots','Earned before spending','Still possible',
    'Assumes 1B per confirmed referral. For your current balance, check Usage.',
    'How long will my balance last?','Balance (B)','Plan','Free · ~100M','Power · 500M','Maximum · 3B','Custom',
    'Weekly quota (M)','Estimate using','Weekly usage (M)','Days to hit limit','Estimated duration',
    'Weekly quota','Weekly usage','Draw from balance','weeks','No draw',
    'Assumes a steady pace and weekly quota used first. Replace estimates with your account numbers.',
    'Enter valid counts (whole numbers ≥ 0).','Check your amounts. Use 0.001–7 days or nonnegative weekly usage.',
    'Reset examples','1B = 1,000M tokens. Independent estimates by Muse AI Invite.'],
  ja: ['Muse トークン計算機','数値だけで計算できます。招待コードの入力、ログイン、通信は不要です。',
    '招待特典','残り回数','使用済み回数','登録時に別途 1B を受け取った',
    '累計で獲得できる上限','招待枠の合計','獲得済み（消費前）','今後獲得できる分',
    '招待成立ごとに 1B と仮定。現在の残高は Usage で確認してください。',
    '残高は何週間もつ？','追加残高（B）','プラン','無料 · 約100M','Power · 500M','Maximum · 3B','カスタム',
    '週間上限（M）','計算方法','週間使用量（M）','上限までの日数','推定期間',
    '週間上限','週間使用量','残高からの週次消費','週間','消費なし',
    '毎週の使用量が同じで、週間枠から先に消費すると仮定。実際の上限に合わせて変更できます。',
    '0 以上の整数を入力してください。','上限までの日数は 0.001〜7、週間使用量は 0 以上にしてください。',
    '例に戻す','1B = 10億、1M = 100万。Muse AI Invite による独自試算。'],
  zh: ['Muse 邀请奖励与余额估算','只填数字即可。无需输入邀请码、登录或联网。',
    '邀请奖励','剩余邀请次数','已成功邀请人数','已单独领取注册奖励 1B',
    '累计最高可得','邀请总次数','累计已得（扣除使用量前）','还可获得',
    '按每次成功邀请奖励 1B 估算。当前可用余额请看 Usage。',
    '余额还能用多久？','额外余额（B）','套餐','免费 · 约 100M','Power · 500M','Maximum · 3B','自定义',
    '每周额度（M）','估算方式','每周用量（M）','用完周额度的天数','预计可用时间',
    '每周额度','每周用量','每周消耗额外余额','周','无需动用余额',
    '假设每周用量稳定且优先消耗周额度。可按账号实际额度调整。',
    '次数请填非负整数。','请检查数值。天数范围是 0.001 到 7，每周用量不能为负。',
    '恢复示例','1B 为 10 亿，1M 为 100 万。由 Muse AI Invite 独立估算。']
}

const get = id => document.getElementById(id)
const val = id => get(id).value
const lang = get('lang')
lang.value = navigator.language.startsWith('zh') ? 'zh' : navigator.language.startsWith('ja') ? 'ja' : 'en'
const strings = () => words[lang.value]
function translate() {
  document.documentElement.lang = lang.value
  document.querySelectorAll('[data-i]').forEach(el => { el.textContent = strings()[el.dataset.i] })
}
const fmt = n => n.toLocaleString(lang.value, { maximumSignificantDigits: 6 })
function display(id, title, rows, error = false) {
  const el = get(id)
  const big = document.createElement('strong')
  big.textContent = title
  big.classList.toggle('bad', error)
  el.replaceChildren(big)
  for (const [label, value] of rows) {
    const row = document.createElement('div')
    row.className = 'metric'
    const amount = document.createElement('b')
    amount.textContent = value
    row.append(strings()[label], amount)
    el.append(row)
  }
}
function update() {
  const t = strings()
  try {
    const r = rewards({left:val('left'), redeemed:val('redeemed'), signup:get('signup').checked})
    display('reward', fmt(r.ceilingB)+'B', [[7,fmt(r.totalSlots)], [8,fmt(r.earnedB)+'B'], [9,fmt(r.potentialB)+'B']])
  } catch { display('reward', t[29], [], true) }
  const custom = val('plan') === 'custom'
  const daily = val('mode') === 'days'
  get('quota').hidden = !custom
  get('week').hidden = daily
  get('day').hidden = !daily
  try {
    const r = duration({tokens:val('balance'), ...(custom ? {allowance:val('allowance')} : {plan:val('plan')}),
      ...(daily ? {days:val('days')} : {weekly:val('weekly')})})
    display('estimate', r.weeks === null ? t[27] : fmt(r.weeks)+' '+t[26],
      [[23,fmt(r.allowanceM)+'M'], [24,fmt(r.weeklyM)+'M'], [25,fmt(r.drainM)+'M']])
  } catch { display('estimate', t[30], [], true) }
}
lang.onchange = () => { translate(); update() }
get('inputs').oninput = update
get('reset').onclick = () => { get('inputs').reset(); update() }
translate()
update()
