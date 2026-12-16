---
layout: post
title: "追加注文率はどう測る？声かけの効果を数字で確かめる方法"
description: "おすすめの一品がどれだけ注文されたか、声かけの前後で比べる方法を解説。追加注文率の計算式、入力例、無料の比較ツールが使えます。"
date: 2026-12-14
---

# 追加注文率はどう測る？声かけの効果を数字で確かめる方法

おすすめの一品を案内するようにしたものの、本当に注文が増えたのか分からない。そんなときは、追加注文数だけでなく、対象となる主菜の注文数も記録してみましょう。

追加注文率を比較すると、来店状況が異なる日でも施策を振り返る手掛かりが得られます。この記事では、記録方法、無料計算ツールの使い方、次の営業での判断方法を紹介します。

## 追加注文率とは？

この記事では、対象の主菜注文のうち、指定した一品を追加した割合を追加注文率と定義します。

**追加注文率＝対象の一品を追加した主菜注文数÷対象主菜注文数×100**

例えば、ハンバーグ20皿のうち5皿に指定のサラダが追加された場合は25％です。主菜1皿につき追加の有無を1回だけ記録します。複数皿の追加や共有注文は、対応する主菜が特定できない場合は集計対象から外し、前後で同じルールを使います。

## 無料ツールで実施前後を比較する

<section id="add-on-check" class="tool" style="border:1px solid #ddd;border-radius:12px;padding:16px;box-sizing:border-box">
<h2>もう一品、声かけの効果計算</h2>
<p>同じ曜日・時間帯・主菜で比較してください。</p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px">
<label>実施前の主菜注文数<input id="ao-a" type="number" min="0" max="100000000" step="1" style="display:block;width:100%;box-sizing:border-box;font-size:16px;padding:8px" inputmode="numeric"></label>
<label>実施前の追加注文数<input id="ao-b" type="number" min="0" max="100000000" step="1" style="display:block;width:100%;box-sizing:border-box;font-size:16px;padding:8px" inputmode="numeric"></label>
<label>実施後の主菜注文数<input id="ao-c" type="number" min="0" max="100000000" step="1" style="display:block;width:100%;box-sizing:border-box;font-size:16px;padding:8px" inputmode="numeric"></label>
<label>実施後の追加注文数<input id="ao-d" type="number" min="0" max="100000000" step="1" style="display:block;width:100%;box-sizing:border-box;font-size:16px;padding:8px" inputmode="numeric"></label>
<label>一皿の売価（円・任意）<input id="ao-p" type="number" min="0" max="100000000" step="1" style="display:block;width:100%;box-sizing:border-box;font-size:16px;padding:8px" inputmode="numeric"></label>
<label>一皿の変動費（円・任意）<input id="ao-k" type="number" min="0" max="100000000" step="1" style="display:block;width:100%;box-sizing:border-box;font-size:16px;padding:8px" inputmode="numeric"></label>
</div>
<p>売価と変動費は同じ税込・税抜基準で入力してください。</p>
<button id="ao-run" type="button" class="button">計算する</button> <button id="ao-example" type="button">入力例</button>
<div id="ao-result" role="status" aria-live="polite" style="white-space:pre-line;margin-top:16px;overflow-wrap:anywhere"></div>
<p>金額は実施後の主菜数を基準とする試算です。因果関係や店舗全体の利益を示しません。</p>
</section>
<script>
(function(){
function calculate(raw){
const vals=raw.map(s=>s.trim()===''?null:Number(s));
const [a,b,c,d,p,k]=vals;
const ok=x=>Number.isSafeInteger(x)&&x>=0&&x<=100000000;
if(![a,b,c,d].every(ok)||a===0||c===0||b>a||d>c)return {error:'主菜数は1以上、追加数は0以上かつ主菜数以下の整数で入力してください。'};
if([p,k].some(x=>x!==null&&!ok(x)))return {error:'金額は0以上の整数で入力してください。'};
const before=b/a,after=d/c,delta=(d*a-b*c)/a;
return {before:before*100,after:after*100,points:(d*a-b*c)/(a*c)*100,sales:p===null?null:delta*p,net:p===null||k===null?null:delta*(p-k)};
}
const ids=['a','b','c','d','p','k'];
const el=id=>document.getElementById('ao-'+id);
const fmt=x=>new Intl.NumberFormat('ja-JP',{maximumFractionDigits:2}).format(x);
const signed=x=>(x>0?'+':'')+fmt(x);
function run(){
const r=calculate(ids.map(id=>el(id).value));
el('result').textContent=r.error||['実施前：'+fmt(r.before)+'％','実施後：'+fmt(r.after)+'％','差：'+signed(r.points)+'ポイント',r.sales===null?'売上差：売価を入力すると表示':'売上差：約'+signed(r.sales)+'円',r.net===null?'変動費差引後：売価と変動費を入力すると表示':'変動費差引後：約'+signed(r.net)+'円',r.points>0?'同条件で再検証し、提供負担と顧客の反応を確認しましょう。':r.points<0?'実施条件や対象商品を見直しましょう。':'横ばいです。記録期間や実施状況を確認しましょう。'].join('\n');
}
el('run').addEventListener('click',run);
el('example').addEventListener('click',()=>{ids.forEach((id,i)=>el(id).value=['20','2','20','5','300','100'][i]);run();});
})();
</script>

## 使い方と入力例

1. 対象の主菜と追加商品を一つずつ決める。

2. 声かけを変更する前の主菜注文数と追加注文数を入力する。

3. 変更後も同じ曜日・時間帯で記録し、入力する。

4. 金額を確認したい場合は一皿の売価と変動費を入力する。

5. 追加注文率の差と、金額の試算を確認する。

以下は説明用の架空の計算例です。

| 項目 | 実施前 → 実施後 |
|---|---|
| 主菜注文数 | 20 → 20 |
| 追加注文数 | 2 → 5 |
| 追加注文率 | 10％ → 25％ |
| 差 | +15ポイント |

売価300円、変動費100円の場合、実施後の主菜20皿に実施前の割合10％を適用すると追加は2皿相当です。実際の5皿との差は3皿相当なので、売上差は900円、変動費差引後の差は600円です。

## 主菜注文数が違うときはどう比較する？

例えば実施前が10皿中2皿、実施後が30皿中6皿なら、追加注文数は3倍ですが、割合はどちらも20％です。主菜数の増加と追加注文率の変化を区別できます。

曜日による客数の違いを整理するには、[曜日別売上分析の方法](/restaurant-growth-hub/articles/doc-1rClmn3yFP8vGTpGqIjEberwJzJm7EeE18lAVKTk3JrA/)も参考になります。

## 結果を次の営業に生かす

| 結果 | 次の行動 |
|---|---|
| 上昇 | 同条件で再検証し、提供負担を確認 |
| 横ばい | 実施状況と記録期間を確認 |
| 低下 | 品切れや客層、対象商品を見直す |

例えば割合が上がっても、調理時間が長くなって他の注文が減った場合は、店舗全体への影響を確認する必要があります。対象商品の採算は[メニュー別粗利益の計算方法](/restaurant-growth-hub/articles/doc-1BT1pIo-vO0oN2xf9ufd1jOpmDdg1nA-Hi6EKkzGYAlY/)も参考にしてください。

## 営業ごとの記録チェックリスト

- □ 対象の主菜と追加商品を固定した

- □ 曜日と時間帯を記録した

- □ 主菜注文数を記録した

- □ 追加の有無を主菜単位で記録した

- □ 品切れや価格変更を記録した

- □ 声かけの実施状況を確認した

- □ 提供時間やお客様の反応も確認した

## よくある質問

### 何日間測ればよいですか？

まず同じ曜日の複数回の営業を比較しましょう。注文数が少ない場合は1件の違いでも割合が大きく動くため、記録期間を延ばしてください。

### 声かけをした人だけを数えますか？

このツールは対象主菜の注文全体を分母とします。声かけを実施できなかった注文も含め、営業全体での変化を把握します。実施率は別に記録すると振り返りに役立ちます。

## 計算例と運用上の注意点

金額の計算は、実施後の主菜数×（実施後の追加注文率－実施前の追加注文率）×一皿の売価です。割合は小数に換算し、途中で丸めません。変動費差引後は売価の代わりに売価と変動費の差を使います。

変動費には追加販売に伴う食材費や容器費などを含め、税基準を統一してください。金額は同じ単価を仮定した試算で、固定費や他商品の売上変化を含みません。前後比較だけでは声かけによる因果関係を確定できません。

## まとめ

追加注文率を記録すれば、注文数の増減だけでは見えない変化を把握できます。まずは一つの商品で記録を始め、次の営業で継続するか見直すかを判断しましょう。

自店の改善課題を整理したい方は、[公式LINEの無料売上アップAI診断](https://s.lmes.jp/landing-qr/2011246046-wwYg1mao?uLand=HYND0b)をご利用ください。