---
layout: post
title: "客単価の計算方法｜売上と来店人数から1人あたりの金額を出す"
description: "日報の売上と延べ来店人数で客単価を計算できます。会計件数で割った数字との違い、週の平均を出すときの注意点を具体例で解説します。"
date: 2026-12-21 08:00:00 +0900
tags: [売上改善, 客単価, 計算ツール]
---

客単価は、**同じ期間の売上 ÷ 延べ来店人数**です。たとえば、店内売上が12万円で40人が来店した日は、1人あたり3,000円です。

計算に使うのはレシートの枚数ではなく、実際に来店した人数です。レジで売上と会計件数しか見ていないと混同しやすいので、まず自店の数字を入れて確かめてみてください。

<section id="actual-spend-calculator" aria-labelledby="actual-spend-heading" style="display:grid;gap:12px;max-width:34rem;padding:16px;border:1px solid #b9b0a5;border-radius:12px;margin:1.5em 0">
<h2 id="actual-spend-heading" style="margin:0">今の客単価を計算する</h2>
<p style="margin:0">同じ期間の売上と来店人数を入力してください。</p>
<label for="asc-sales">売上（円）</label>
<input id="asc-sales" type="text" inputmode="numeric" maxlength="24" placeholder="例：120,000" style="width:100%;min-width:0;box-sizing:border-box;padding:10px;font-size:16px">
<label for="asc-guests">延べ来店人数（人）</label>
<input id="asc-guests" type="text" inputmode="numeric" maxlength="24" placeholder="例：40" style="width:100%;min-width:0;box-sizing:border-box;padding:10px;font-size:16px">
<button id="asc-go" type="button" hidden style="padding:10px;min-height:44px;font-size:16px">計算する</button>
<output id="asc-result" role="status" aria-live="polite" style="display:block;font-size:1.1em;font-weight:bold;overflow-wrap:anywhere"></output>
<noscript>計算欄を使うにはJavaScriptを有効にするか、「売上 ÷ 来店人数」で計算してください。</noscript>
</section>
<script>
(function () {
  "use strict";
  function whole(value) {
    var s = value.normalize("NFKC").trim();
    if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(s)) return null;
    var n = Number(s.replace(/,/g, ""));
    return Number.isSafeInteger(n) ? n : null;
  }
  function average(sales, guests) {
    var a = whole(sales), b = whole(guests);
    return a === null || b === null || b < 1 ? null : a / b;
  }
  var sales = document.getElementById("asc-sales"), guests = document.getElementById("asc-guests");
  var go = document.getElementById("asc-go"), output = document.getElementById("asc-result");
  if (!sales || !guests || !go || !output) return;
  var format = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 2 });
  go.hidden = false;
  go.addEventListener("click", function () {
    var value = average(sales.value, guests.value);
    output.textContent = value === null
      ? "売上は0円以上、来店人数は1人以上の整数を入力してください。"
      : "1人あたり " + (Number.isInteger(value) ? "" : "約") + format.format(value) + "円";
  });
  [sales, guests].forEach(function (field) {
    field.addEventListener("input", function () { output.textContent = ""; });
    field.addEventListener("keydown", function (e) { if (e.key === "Enter") go.click(); });
  });
}());
</script>

## 売上と人数は、同じ期間・同じ範囲で集める

1. **期間を決める。** 昨日1日でも、先週1週間でも構いません。売上と来店人数は同じ期間の数字を使います。
2. **店内売上と、店内の延べ来店人数を集める。** 店内のお客さんで客単価を出すなら、持ち帰りや配達の売上は混ぜません。
3. **売上を人数で割る。** 2人組がまとめて会計した場合、人数は2人です。常連さんが別の日にも来たら、来店のたびに数えます。

人数をまだ記録していない場合は、[来店客数の数え方と記録方法]({{ '/articles/doc-11ps69jGfS1UjQfv9Hcsdw1eEDCvMfQZ3HRuBxtdubGc/' | relative_url }})から始めてください。

## レシートの枚数で割ると、何が変わる？

たとえば、4人組の会計が12,000円で、1人客の会計が2,000円だった場合です。

- **客単価：** 14,000円 ÷ 5人 ＝ 2,800円
- **会計1件あたりの金額：** 14,000円 ÷ 2件 ＝ 7,000円

どちらも同じ売上を使っていますが、答えている問いが違います。お客さん1人が平均でいくら使ったかを知りたいときは、人数で割ります。

## 週の客単価は、日ごとの客単価を平均しない

火曜は12,000円・4人で3,000円、土曜は36,000円・18人で2,000円だったとします。この2日間全体の客単価は、3,000円と2,000円の平均ではありません。**売上合計48,000円 ÷ 22人で、約2,182円**です。

バーで来店数が少ない日は、ボトルの注文など1組の会計だけで平均が大きく動きます。日報に「売上」と「人数」を残し、週の合計で見れば、一晩の数字だけで判断せずに済みます。

## 計算したあと、何を見る？

売上が落ちていても客単価がほぼ同じなら、まず来店人数が減っていないか見ます。来店人数はほぼ同じで客単価が落ちているなら、追加の一杯やおつまみの注文が減っていないかを見ます。客単価をこれから上げたい方は、[客単価を100円上げる具体策]({{ '/articles/average-spend-100-yen/' | relative_url }})を参考にしてください。

## 記録するときの注意点

- □ 売上と来店人数の期間は同じか

- □ 店内・持ち帰り・配達を混ぜていないか

- □ 毎回同じ税込・税抜の基準で記録しているか

- □ 会計件数ではなく、実際の来店人数を使ったか

来店人数が0人の日は客単価を計算できません。売上や客単価から逆算した人数は推計で、実際に来店した人数ではありません。

参考：[Airレジ オーダー「飲食店の客単価とは？」](https://airregi.jp/order/column/003/)
