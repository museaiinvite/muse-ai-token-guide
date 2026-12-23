# A snapshot of publicly reported invite capacity

**Observation date:** December 22, 2026. **Unit of analysis:** one distinct invite code in a GitHub issue search sample. The maintainers of this project also run a commercial invitation service.

## Selection

The original study downloaded 978 GitHub issue search results using the terms “muse” and “uses left”. Of those, 786 contained both a readable six-character code and a reported remaining count. The other 192 results were excluded. Grouping by code produced 174 distinct codes.

For the open-slot total, the study used the latest reported count for each code, so repeating a post did not multiply the slots. The sum was **3,798**. About **59%** of the distinct codes had at least 25 remaining uses at the last observation.

For the date comparison, the study instead used the **first** post observed for each code.

| First seen in sample | Codes | Reporting 3 or fewer slots on first observation |
| --- | ---: | ---: |
| Before December 16, 2026 | 40 | 0 |
| December 16, 2026 or later | 134 | 24 |

## What can be checked

[Aggregate JSON](../data/invite-statistics.json) records the published counts. The tests check their internal consistency. This is a transcription of the original analysis. The raw posts, user identifiers, individual codes and exact query history are excluded. Independent re-counting of that historical snapshot is therefore limited.

## Limits

The sample favors people who shared their counters publicly. It omits silent users and reports without usable counts. Counts are self-reported and can be stale. One code does not necessarily identify one person. The first post date cannot establish a registration date. Open slots alone cannot measure redemption probability, demand, the effect of reposting or a change in platform policy.

[Interpret the counters](invite-limits.md) · [Back to overview](../README.md)
