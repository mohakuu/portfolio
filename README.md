# Portfolio

MOHAKU のポートフォリオサイトです。Next.js（App Router）で作っており、**ページの内容はすべて `content/` 以下の Markdown ファイルで管理**しています。CMS や API キーは使いません。

## 技術スタック

- **フレームワーク**: [Next.js 16](https://nextjs.org/)（App Router・静的生成）
- **言語**: TypeScript / React 19
- **スタイル**: [Tailwind CSS 4](https://tailwindcss.com/) + `@tailwindcss/typography`
- **Markdown**: gray-matter（frontmatter）/ unified・remark・rehype
  - GitHub Flavored Markdown（表・チェックリストなど）
  - [Shiki](https://shiki.style/)（rehype-pretty-code）によるコードハイライト（ライト / ダーク対応）
  - [Mermaid](https://mermaid.js.org/) の図
  - 見出しのアンカーリンクと目次
- **リント・整形**: [Biome](https://biomejs.dev/)
- **パッケージマネージャー**: pnpm

## はじめに

```bash
pnpm install
pnpm dev
```

[http://localhost:3000](http://localhost:3000) を開くと確認できます。Markdown を保存すると自動で反映されます。

| コマンド | 内容 |
| --- | --- |
| `pnpm dev` | 開発サーバーを起動（下書き記事も表示） |
| `pnpm build` | 本番ビルド |
| `pnpm start` | 本番サーバーを起動（`pnpm build` の後） |
| `pnpm lint` | Biome でチェック |
| `pnpm format` | Biome で整形 |

PR と `main` への push では、GitHub Actions（`.github/workflows/ci.yml`）がインストール（`--frozen-lockfile`）・lint・型チェック・ビルドを自動で実行します。

### 環境変数（任意）

| 変数 | 内容 |
| --- | --- |
| `BASE_URL` | 公開先の URL（OGP・canonical・sitemap に使用）。例: `https://example.com` |

## コンテンツの管理

```
content/
├── pages/
│   ├── home.md      # トップページのキャッチコピー
│   ├── about.md     # About（プロフィール・スキルは frontmatter、本文は Markdown）
│   └── contact.md   # Contact（連絡先カードは frontmatter）
├── blog/            # ブログ記事  → /blog/<ファイル名>
│   └── _template.md
└── works/           # 制作実績    → /works/<ファイル名>
    └── _template.md
```

- **ファイル名がそのまま URL** になります（例: `content/blog/hello.md` → `/blog/hello`）。
- `_` で始まるファイルは表示されません。新しく書くときは `_template.md` をコピーしてください。
- `draft: true` の記事・実績は `pnpm dev` では表示され、本番ビルドには出ません。
- 画像は `public/images/blog/` や `public/images/works/` に置き、frontmatter の `cover: /images/blog/xxx.png` で指定します。省略するとグラデーションのサムネイルになります。

詳しい書き方は [docs/content-guide.md](docs/content-guide.md) を見てください。

開発ルール（ブランチ・コミット・コメントの規約）は [AGENTS.md](AGENTS.md) にまとめています。

## ディレクトリ構成

```
src/
├── app/                      # ルーティング
│   ├── page.tsx              # トップ
│   ├── about/  contact/      # 固定ページ（content/pages/*.md）
│   ├── works/  works/[slug]/ # 制作実績
│   ├── blog/
│   │   ├── page.tsx  p/[current]/   # 一覧・ページ送り
│   │   ├── [slug]/                  # 記事
│   │   ├── tags/[tag]/              # タグ別一覧
│   │   └── search/                  # 検索
│   ├── not-found.tsx
│   └── sitemap.ts
├── components/
│   ├── common/               # 共通 UI（カード画像・タグ・ページ送りなど）
│   ├── layout/               # Header / Footer
│   └── markdown/             # Markdown 本文・目次・Mermaid
├── features/
│   ├── blog/                 # 記事の読み込み（api/）と表示（components/）
│   └── works/                # 制作実績の読み込みと表示
└── libs/
    ├── content.ts            # content/ の Markdown 読み込み
    ├── markdown.ts           # Markdown → HTML 変換
    ├── pages.ts              # 固定ページの読み込み
    ├── site.ts               # サイト名・ナビ・SNS リンク
    ├── constants.ts
    └── utils.ts
```

## デプロイ

Vercel などにそのままデプロイできます。ブログ・実績・固定ページはビルド時に静的生成されます（検索ページのみリクエスト時に生成）。
