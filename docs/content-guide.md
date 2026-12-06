# コンテンツの書き方

サイトの文章はすべて `content/` 以下の Markdown ファイルで管理しています。

## ブログ記事（`content/blog/*.md`）

`content/blog/_template.md` をコピーして、ファイル名を URL にしたい名前に変えます（英小文字・数字・ハイフン推奨）。

```md
---
title: "記事タイトル"                # 必須
description: "一覧や SNS に出る説明"
date: 2026-12-06                    # 必須。新しい順に並びます
updated: 2026-12-10                 # 任意。更新日
tags: [Next.js, 個人開発]            # 任意。タグページが自動で作られます
cover: /images/blog/sample.png      # 任意。public/ 以下の画像
draft: true                         # 任意。true の間は本番に出ません
---

ここから本文。
```

- 本文の見出しは `##`（h2）から始めてください。`#`（h1）はタイトルとして自動で表示されます。
- `##` と `###` の見出しから目次が作られます。

## 制作実績（`content/works/*.md`）

```md
---
title: "プロジェクト名"
description: "一覧に出る 1〜2 行の説明"
date: 2026-01-01
technologies: [Next.js, TypeScript]
role: "設計・開発"
cover: /images/works/project.png
url: https://example.com             # 公開サイト（ボタンが表示されます）
github: https://github.com/...       # リポジトリ（ボタンが表示されます）
featured: true                       # トップページに優先表示
draft: false
---

## 概要
```

## 固定ページ（`content/pages/*.md`）

| ファイル | 内容 |
| --- | --- |
| `home.md` | トップのキャッチコピー（`title`・`eyebrow`・`lead`）。`\n` で改行できます |
| `about.md` | `profile`（項目と値）・`skills`（カテゴリと技術）＋ 本文 |
| `contact.md` | `links`（連絡先カード）＋ 本文 |

サイト名・ナビゲーション・フッターの SNS リンクは `src/libs/site.ts` で変更します。

## 使える Markdown 記法

| 記法 | 例 |
| --- | --- |
| 表 | `\| A \| B \|` |
| チェックリスト | `- [ ] やること` |
| コード | ` ```ts ` 〜 ` ``` ` |
| コードのファイル名 | ` ```ts title="src/app.ts" ` |
| 行の強調 | ` ```ts {2,4-5} ` |
| 行番号 | ` ```ts showLineNumbers ` |
| 図 | ` ```mermaid ` 〜 ` ``` ` |
| 画像 | `![説明](/images/blog/xxx.png)` |

外部リンク（`https://...`）は自動で新しいタブで開きます。
