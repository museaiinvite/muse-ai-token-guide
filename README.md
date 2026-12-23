# Muse AI Token Guide & Calculator

English · [日本語](README.ja.md) · [简体中文](README.zh-CN.md)

How many invite rewards can you still earn? How long will your current balance last? Estimate both offline with two counters and a weekly usage figure. No account access, invite codes, telemetry or package installation.

![Offline calculator showing 23 remaining invites, 7 confirmed, a separate sign-up credit and a 25-week estimate](images/calculator-en.png)

## Try it

**Browser** · Download the standalone `muse-calculator.html` from [Releases](https://github.com/museaiinvite/muse-ai-token-guide/releases) and open it locally, or build it from this directory with Node.js 22 or newer. The resulting file works offline in English, Japanese and Simplified Chinese.

```sh
node build.mjs > muse-calculator.html
```

**Command line** · Run these examples from the project directory with Node.js 22 or newer.

```sh
node muse-calc.mjs invites --left=23 --redeemed=7 --signup
node muse-calc.mjs duration --tokens=1 --days-to-limit=5
```

The examples are independent. The first calculates **cumulative rewards**. The second uses **unspent tokens** from the Usage screen.

### How many tokens can I earn?

Open **Invite** in Muse. Enter the number of uses left and the number of confirmed redemptions. Include `--signup` only if you received the separate sign-up reward.

| Calculation | Example | Result |
| --- | --- | ---: |
| Total invite slots | 23 left + 7 redeemed | 30 |
| Earned before spending | 7 referrals + 1 sign-up reward | 8B |
| Still possible | 23 remaining × 1B | 23B |
| Cumulative ceiling | 8B + 23B | 31B |

This assumes 1B per confirmed invite. **31B is conditional.** With three total slots and no sign-up credit, the same calculation gives 3B. Use your actual counters, even if they differ from a published guide.

### How long will my balance last?

Find **Additional tokens** under **Settings → General → Usage**. Enter that balance in billions (B). Weekly figures use millions (M). At an assumed 100M weekly allowance, hitting the limit in five days implies 140M of use per week. The 40M excess draws down 1B in **about 25 weeks**, assuming stable use and the weekly quota is spent first.

```sh
# Use your measured weekly usage and a plan preset
node muse-calc.mjs duration --tokens=3 --plan=power --weekly=620

# Override the quota and return JSON
node muse-calc.mjs duration --tokens=3 --allowance=450 --weekly=620 --json
```

Use either `--weekly` or `--days-to-limit` (0.001–7). Presets in M per week are `free` (default, approximately 100), `power` (500) and `maximum` (3,000). A custom `--allowance` replaces the preset. When consumption stays within quota, a positive balance has no estimated depletion date (`weeks: null`). These are scenarios, not forecasts of future policy.

## Guides and research

- [Find your counters and understand the 48-hour window](docs/invite-code-guide.md)
- [Why some guides mention 3, 20 or 30 uses](docs/invite-limits.md)
- [Compare weekly plans, usage assumptions and one-time purchases](docs/token-pricing.md)
- [What 786 public posts can tell us about unused slots](docs/research-methodology.md) · [Aggregate data](data/invite-statistics.json)

The December 22, 2026 snapshot covers **174 distinct codes**. Their latest posts reported **3,798 open slots** in total. These self-reports cannot establish a redemption rate. No individual codes or account details are included.

## Contribute

Run `node --test` and `node muse-calc.mjs --help`. The browser and CLI share [one calculation model](model.mjs). For changes to estimates, include a worked example and explain its assumptions. For policy changes, link a public source and give the observation date. Keep account details, codes, receipts and credentials out of issues and pull requests.

[Changelog](CHANGELOG.md) · [MIT license](LICENSE)

Maintained by [Muse AI Invite](https://museaiinvite.com/?utm_source=github), an independent paid invitation service. We have no affiliation with Meta or Muse. The tools do not buy, redeem or send invitations.
