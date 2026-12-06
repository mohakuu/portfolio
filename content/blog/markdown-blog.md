---
title: "サイトを Markdown 管理に移行しました"
description: "microCMS をやめて、ブログ・制作実績・固定ページをすべて Markdown ファイルで管理する構成に変えました。"
date: 2026-12-05
tags: [Next.js, Markdown]
---

## なぜ Markdown にしたか

これまでは記事を microCMS で管理していましたが、次の理由で Markdown ファイルに切り替えました。

- **Git で履歴が残る**：記事の変更もコードと同じようにレビュー・差し戻しができる
- **API キーが要らない**：環境変数の設定なしでビルドできる
- **エディタで書ける**：VS Code のプレビューを見ながら書ける

## ファイルの置き場所

```text
content/
├── pages/   # トップ・About・Contact
├── blog/    # ブログ記事（ファイル名 = URL）
└── works/   # 制作実績（ファイル名 = URL）
```

## 記事の書き方

先頭の frontmatter にタイトルや日付を書き、その下に本文を書きます。

```md title="content/blog/hello.md"
---
title: "はじめての記事"
description: "一覧に表示される説明"
date: 2026-12-05
tags: [日記]
---

本文をここに書きます。
```

コードブロックは言語名を付けるとハイライトされます。`{2}` のように書くと行を強調できます。

```ts {2}
export function greet(name: string) {
  return `こんにちは、${name}さん`;
}
```

> `draft: true` を付けておくと、`pnpm dev` では表示されますが本番には出ません。
