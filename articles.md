---
layout: default
title: 記事一覧
description: 飲食店経営の右腕の公式ブログ記事一覧。小さな飲食店で試せる、客単価アップ・利益改善・新規集客・リピート対策をご紹介します。
permalink: /articles/
---
<section class="section"><p class="eyebrow">ARTICLES</p><h1>経営改善の記事一覧</h1><p>今日から試せる、飲食店経営のヒントをお届けします。</p>
<nav class="related-articles" aria-label="悩み別のおすすめ記事">
  <h2>悩みから記事を探す</h2>
  <p>先に数字を確かめたい方は、<a href="{{ '/tools/average-check/' | relative_url }}">客単価が100円上がった場合の売上を試算する</a>、または<a href="{{ '/tools/sales-target/' | relative_url }}">売上目標に必要な来店数を計算する</a>をご利用ください。</p>
  <ul>
    <li><a href="{{ '/articles/average-spend-100-yen/' | relative_url }}">売上を伸ばす：客単価を100円上げる具体策</a></li>
    <li><a href="{{ '/articles/doc-1BT1pIo-vO0oN2xf9ufd1jOpmDdg1nA-Hi6EKkzGYAlY/' | relative_url }}">利益を残す：メニューごとの粗利益を見直す</a></li>
    <li><a href="{{ '/articles/doc-1B_W3XCWhDxkxKOKo0QxfnTGPHOUBznfJJD84OcusrT8/' | relative_url }}">集客を改善する：雨の日に来店を増やす工夫</a></li>
    <li><a href="{{ '/articles/doc-1aOpg6BpBdjhfhbhACaGR03PVndwqMYmkSgf5mJB-MYY/' | relative_url }}">再来店を増やす：リピート率の測り方と活かし方</a></li>
  </ul>
</nav>
{% if site.posts.size > 0 %}<div class="cards">{% for post in site.posts %}<a class="card" href="{{ post.url | relative_url }}"><span>{{ post.date | date: '%Y.%m.%d' }}</span><h2>{{ post.title | escape }}</h2><p>{{ post.description | escape }}</p></a>{% endfor %}</div>{% else %}<p class="muted">現在、公開済みの記事はありません。記事は確認・承認後に追加します。</p>{% endif %}</section>
