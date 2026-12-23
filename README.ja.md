# Muse AI 招待特典・トークン計算機

[English](README.md) · 日本語 · [简体中文](README.zh-CN.md)

紹介であと何トークン獲得できるか、現在の残高が何週間もつかを別々に計算します。招待コードの入力やログインは不要です。入力値は外部に送信されません。

![招待枠が残り23回の場合と追加残高の試算例](images/calculator-ja.png)

## ブラウザで使う

[リリース](https://github.com/museaiinvite/muse-ai-token-guide/releases)から `muse-calculator.html` を保存して開きます。日本語、英語、簡体字中国語に対応しています。ソースから作成する場合は Node.js 22 以降で次のコマンドを実行してください。

```sh
node build.mjs > muse-calculator.html
```

## 招待特典の計算

Muse の **Invite** で残り回数と、すでにコードを使用した人数を確認してください。他の人のコードを登録時に使って 1B を受け取った場合だけ、チェックを入れるか `--signup` を指定します。

```sh
node muse-calc.mjs invites --left=23 --redeemed=7 --signup
```

| 内訳 | 例 |
| --- | ---: |
| 招待枠 | 残り23回 ＋ 使用済み7回 ＝ 30回 |
| 獲得済み | 7B ＋ 登録特典 1B ＝ 8B |
| これから獲得できる分 | 23B |
| 累計で獲得できる上限 | 31B |

1回成立するごとに 1B（10億）と仮定しています。31B は招待枠30回と登録特典がそろった例です。「残り3回」という表示だけでは、最初から3回だったのか、30回のうち27回を使ったのかは判断できません。

## 追加残高の試算

**Settings → General → Usage** の **Additional tokens** に表示される現在の残高を B 単位で入力します。週間使用量と週間枠の単位は M（100万）です。

```sh
node muse-calc.mjs duration --tokens=1 --days-to-limit=5
node muse-calc.mjs duration --tokens=3 --plan=power --weekly=620
node muse-calc.mjs duration --tokens=3 --allowance=450 --weekly=620 --json
```

週間枠を先に使うと仮定します。例として 100M を5日で使うなら、週あたりの使用量は約 140M。追加残高から引かれるのは週 40M なので、1B は約25週間もちます。週間枠内なら残高は減らず、JSON の weeks は null になります。

週間枠の例は無料が約 100M、Power が 500M、Maximum が 3,000M です。実際の表示と異なる場合は「カスタム」を選びます。使用量や制度の変更により結果は変わります。

## 参考資料（英語）

- [招待の確認方法と登録後48時間の条件](docs/invite-code-guide.md)
- [3回・20回・30回という数字の意味](docs/invite-limits.md)
- [プランと計算方法](docs/token-pricing.md)
- [公開投稿786件の調査方法と限界](docs/research-methodology.md)

2026年12月22日の集計では、異なる174件のコードについて、直近の投稿に書かれた残り回数は合計3,798回でした。自己申告の集計から実際の利用率は分かりません。個別コードや投稿者情報は含めていません。

テストは `node --test` で実行できます。報告時に招待コードや個人情報を記載しないでください。

提供元の [Muse AI Invite](https://museaiinvite.com/?utm_source=github) は独立した有料招待サービスです。Meta および Muse との提携関係はありません。計算機は無料で、購入や招待処理は行いません。[MIT ライセンス](LICENSE)
