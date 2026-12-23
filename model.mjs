// Inputs are counts, days and millions (M) or billions (B) of Muse tokens.
// No account, network or storage access.
export const plans = Object.freeze({ free: 100, power: 500, maximum: 3000 })

function number(value, name, min, max, integer = false) {
  const numeric = typeof value === 'number'
    || (typeof value === 'string' && /^(?:\d+(?:\.\d+)?|\.\d+)$/.test(value))
  const n = numeric ? Number(value) : NaN
  if (!Number.isFinite(n) || n < min || n > max || (integer && !Number.isSafeInteger(n))) {
    throw new RangeError(name + ' must be ' + (integer ? 'a whole number' : 'a number') +
      ' between ' + min + ' and ' + max)
  }
  return n
}

// This is cumulative earning potential. It cannot tell how much has been spent.
export function rewards({ left, redeemed, signup = false }) {
  const remaining = number(left, 'left', 0, 1_000_000, true)
  const complete = number(redeemed, 'redeemed', 0, 1_000_000, true)
  if (typeof signup !== 'boolean') throw new TypeError('signup must be true or false')
  return {
    totalSlots: remaining + complete,
    signupB: Number(signup),
    referralB: complete,
    earnedB: complete + Number(signup),
    potentialB: remaining,
    ceilingB: remaining + complete + Number(signup)
  }
}

export function duration({ tokens, plan, allowance, weekly, days }) {
  if ((weekly === undefined) === (days === undefined)) {
    throw new Error('Provide exactly one of weekly or days')
  }
  if (plan !== undefined && allowance !== undefined) {
    throw new Error('Choose a plan or a custom allowance, not both')
  }
  if (plan !== undefined && !Object.hasOwn(plans, plan)) throw new Error('Unknown plan')
  const balanceB = number(tokens, 'tokens', 0, 1_000_000)
  const allowanceM = allowance === undefined ? plans[plan ?? 'free']
    : number(allowance, 'allowance', 0.001, 1_000_000_000)
  const weeklyM = weekly !== undefined ? number(weekly, 'weekly', 0, 1_000_000_000)
    : allowanceM * (7 / number(days, 'days', 0.001, 7))
  const drainM = Math.max(0, weeklyM - allowanceM)
  const weeks = balanceB === 0 ? 0 : drainM === 0 ? null : balanceB * 1000 / drainM
  return { balanceB, allowanceM, weeklyM, drainM, weeks }
}
