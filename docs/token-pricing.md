# Weekly allowance, pricing and estimated duration

The calculator models both weekly usage and the additional balance in **Muse meter units**. Raw language-model token logs can differ from the meter. One billion (B) equals 1,000 million (M).

## Example plan settings

| Preset | Monthly price in USD | Weekly allowance used here |
| --- | ---: | ---: |
| Free | 0 | 100M, approximate |
| Power | 20 | 500M |
| Maximum | 100 | 3,000M |
| Custom | — | Enter your own weekly quota |

The paid presets follow [Meta's plan guide](https://www.meta.com/help/subscriptions/1021145227643680/). Prices, availability and allowances may vary. Free is a scenario based on [launch coverage](https://gizmodo.com/metas-muse-let-me-waste-a-mind-boggling-amount-of-free-compute-on-nothing-in-particular-2000808945). Check the figures in your account and override the preset when needed. See also [Meta's guide to one-time purchases](https://www.meta.com/help/subscriptions/28153473374286914/).

## Worked examples

Suppose the weekly quota is 100M, the additional balance is 1B and the weekly quota is consumed first. At a steady pace, only the weekly excess draws from the balance.

| Weekly use | Draw from balance | Estimated duration |
| ---: | ---: | ---: |
| 77M | 0 | No draw at this pace |
| 140M | 40M | 25 weeks |
| 500M | 400M | 2.5 weeks |
| 3,000M | 2,900M | About 0.34 weeks |

These rows all use the **same 100M quota**. Switching to a 500M allowance with 500M of weekly use reduces the estimated draw to zero.

- If you know weekly usage, enter it directly. Otherwise, if you exhausted one full weekly allowance in D days, estimated weekly use is `allowance × 7 / D`. Use elapsed days from the start of a fresh week. A partially used week can distort the estimate.
- Weekly draw in millions is `max(0, weekly use − weekly allowance)`.
- Duration in weeks is `balance in billions × 1,000 / weekly draw`. An empty balance returns zero. A positive balance with zero draw returns null in JSON.

A [developer's five-day usage log](https://qiita.com/satouyoshiaki/items/4b0b174a9e370f1ead53) illustrates the days-to-limit input. It is one account's experience. Deducting the weekly allowance first is a modeling assumption. Bursty use, changes to quotas, accounting rules and resets can all change the result. A long projection does not promise future availability.

## What 31B means

A 30-slot example can reach 30B from referrals and another 1B from an eligible sign-up redemption. A 3-slot example reaches 4B under the same assumptions. Neither figure describes a package sold by Meta.

The publisher also operates an independent paid invitation service. The [service pricing page](https://museaiinvite.com/muse-ai-token-pricing?utm_source=github) lists fees for sending invitations. The provider cannot determine how Muse credits a particular account. The calculator works without that service.

[Back to calculator](../README.md)
