#!/usr/bin/env node
import { rewards, duration } from './model.mjs'

const help = `Muse AI · Offline calculator
  node muse-calc.mjs invites --left=23 --redeemed=7 [--signup]
  node muse-calc.mjs duration --tokens=1 --days-to-limit=5
  node muse-calc.mjs duration --tokens=3 --weekly=620 --plan=power
  node muse-calc.mjs duration --tokens=3 --weekly=620 --allowance=450

Pass --signup only if you already received the separate 1B bonus.
Use the actual balance in billions for --tokens. Weekly usage and allowance
are in millions. Enter one of --weekly or --days-to-limit (0.001 to 7).
Plan examples: free (~100M/week, default), power (500M), maximum (3000M).
Use --allowance instead of --plan for a custom weekly quota.
Append --json for machine-readable output. No invite code is needed.`

function calculate(args) {
  const mode = args[0]?.startsWith('--') ? 'duration' : args.shift()
  if (!['duration', 'invites'].includes(mode)) throw new Error('Expected invites or duration')
  const keys = mode === 'invites' ? ['left', 'redeemed', 'signup']
    : ['tokens', 'plan', 'allowance', 'weekly', 'days-to-limit']
  const options = Object.create(null)
  for (const arg of args) {
    const match = /^--([a-z-]+)(?:=(.+))?$/.exec(arg)
    if (!match) throw new Error('Expected --option=value or a flag')
    const [, key, value] = match
    if (key !== 'json' && !keys.includes(key)) throw new Error('Unknown option for this command')
    if (key in options) throw new Error('Duplicate option')
    const flag = ['signup', 'json'].includes(key)
    if (flag !== (value === undefined)) throw new Error('Invalid value or flag syntax')
    options[key] = flag ? true : value
  }
  const r = mode === 'invites' ? rewards(options)
    : duration({ ...options, days: options['days-to-limit'] })
  if (options.json) return JSON.stringify(r, null, 2)
  if (mode === 'invites') return [
    'Total invite slots: ' + r.totalSlots,
    'Earned so far: ' + r.earnedB + 'B (' + r.referralB + 'B referrals + ' + r.signupB + 'B sign-up)',
    'Still available from referrals: ' + r.potentialB + 'B',
    'Cumulative ceiling: ' + r.ceilingB + 'B (before spending, assuming 1B per confirmed invite)'
  ].join('\n')
  const fmt = n => Number(n.toPrecision(6))
  return [
    'Weekly use: ' + fmt(r.weeklyM) + 'M against ' + fmt(r.allowanceM) + 'M allowance',
    'Weekly draw: ' + fmt(r.drainM) + 'M from ' + r.balanceB + 'B in reserve',
    r.weeks === null ? 'No draw at this pace.' : 'Estimated duration: ' + fmt(r.weeks) + ' weeks',
    'Estimate assumes steady use and weekly allowance consumed first.'
  ].join('\n')
}

const args = process.argv.slice(2)
try {
  console.log(!args.length || args[0] === '--help' ? help : calculate(args))
} catch (error) {
  console.error(error.message + '. Run with --help for examples.')
  process.exitCode = 2
}
