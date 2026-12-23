# Muse AI 邀请奖励与余额计算器

[English](README.md) · [日本語](README.ja.md) · 简体中文

填入剩余次数和成功邀请人数，估算还能获得多少奖励。再用实际余额和每周用量，估算额外额度能用多久。两项独立计算，全程离线，无需邀请码或账号授权。

## 怎么用

从[发布页](https://github.com/museaiinvite/muse-ai-token-guide/releases)下载 `muse-calculator.html`，保存后直接打开。也可以在项目目录用 Node.js 22 或更高版本生成单文件网页，或运行命令行工具，无需安装依赖。

```sh
node build.mjs > muse-calculator.html
node muse-calc.mjs invites --left=23 --redeemed=7 --signup
node muse-calc.mjs duration --tokens=1 --days-to-limit=5
```

### 还能获得多少邀请奖励？

打开 Muse 的 **Invite**，查看剩余次数和已经成功兑换的人数。如果自己在注册后兑换了别人的码，并且已经收到 1B 注册奖励，再勾选对应选项或加上 `--signup`。

按每次成功邀请奖励 1B 计算，剩余 23 次、已完成 7 次、已领注册奖励的账号，累计已得 8B，最多还能获得 23B，累计上限为 31B。已经花掉的额度也包含在累计所得中。只看到剩余 3 次，无法判断原始上限是 3 次还是已经使用了 27 次的 30 次账号。

### 可用余额还能用多久？

打开 **Settings → General → Usage**，把 **Additional tokens** 的当前剩余量按 B（十亿）填入。周额度和每周用量按 M（百万）填入。1B 等于 1,000M。

假设每周额度 100M，5 天用完，按相同速度折算每周消耗 140M。若优先使用周额度，每周需从余额扣除 40M，1B 大约可用 25 周。用量不超过周额度时，正余额预计不会减少，JSON 返回的 weeks 为 null。

```sh
node muse-calc.mjs duration --tokens=3 --plan=power --weekly=620
node muse-calc.mjs duration --tokens=3 --allowance=450 --weekly=620 --json
```

每周额度预设为免费版约 100M、Power 500M、Maximum 3,000M。请优先使用自己账号的实际数字。可输入每周用量，或输入耗尽完整周额度的天数。上述结果依赖消耗顺序和稳定用量假设。

## 资料

[兑换窗口](docs/invite-code-guide.md) · [邀请限制](docs/invite-limits.md) · [套餐和估算方法](docs/token-pricing.md) · [匿名研究](docs/research-methodology.md)

2026 年 12 月 22 日的历史样本中，786 条有效公开帖包含 174 个不同的邀请码。每个码取最后一次报告的剩余次数，合计 3,798 次。样本来自自报，无法据此推算兑换成功率。公开数据不包含个人标识或原始邀请码。

运行 `node --test` 执行测试。反馈时请勿提供账号、订单或邀请码。

维护者 [Muse AI Invite](https://museaiinvite.com/?utm_source=github) 经营独立付费邀请服务，与 Meta 和 Muse 无隶属关系。计算工具免费使用，不执行购买、兑换或发送邀请操作。[MIT 许可](LICENSE)
