# AGENTS.md

このリポジトリで作業する人と AI エージェント（Codex・Claude Code など）向けのルールです。
FujiDlab の Git 運用規約・コミット規約・アノテーションコメント規約をこのリポジトリに適用したものです。

## プロジェクト概要

- MOHAKU のポートフォリオサイト（Next.js 16 App Router / React 19 / TypeScript / Tailwind CSS 4）
- ページの文章・ブログ・制作実績はすべて `content/` 以下の Markdown で管理する。CMS・DB・API キーは使わない
- パッケージマネージャーは **pnpm**（`pnpm-lock.yaml` を更新する。npm / yarn / bun のロックファイルを追加しない）

## コマンド

| 目的 | コマンド |
| --- | --- |
| 依存関係のインストール | `pnpm install` |
| 開発サーバー | `pnpm dev` |
| リント（Biome） | `pnpm lint` |
| 整形（Biome） | `pnpm format` |
| 型チェック | `pnpm exec tsc --noEmit` |
| 本番ビルド | `pnpm build` |

変更を出す前に `pnpm lint`・`pnpm exec tsc --noEmit`・`pnpm build` がすべて通ることを確認する。自動テストはまだない。

PR と `main` への push では GitHub Actions（`.github/workflows/ci.yml`）が `pnpm install --frozen-lockfile`・lint・型チェック・ビルドを実行する。Renovate の自動マージはこの CI が成功した PR に限られる。依存関係を変えたら `pnpm-lock.yaml` も必ずコミットする。

## ディレクトリと責務

| 場所 | 内容 |
| --- | --- |
| `content/pages/` | トップ・About・Contact の文言（frontmatter + 本文） |
| `content/blog/` | ブログ記事。ファイル名 = URL（`/blog/<slug>`） |
| `content/works/` | 制作実績。ファイル名 = URL（`/works/<slug>`） |
| `src/app/` | ルーティング（ページ） |
| `src/features/<機能>/api/` | `content/` の読み込み・絞り込み |
| `src/features/<機能>/components/` | 機能ごとの表示コンポーネント |
| `src/components/` | 共通 UI・レイアウト・Markdown 表示 |
| `src/libs/` | Markdown 変換（`markdown.ts`）、ファイル読み込み（`content.ts`）、サイト設定（`site.ts`） |
| `docs/` | 設計・運用ドキュメント（書き方は `docs/content-guide.md`） |

## 実装ルール

- 文章やデータをコンポーネントに直書きしない。`content/` の Markdown か `src/libs/site.ts` に置く
- frontmatter の項目を増やしたら、`src/features/*/types.ts`・該当の `_template.md`・`docs/content-guide.md` を合わせて更新する
- ページは静的生成を基本とする（動的ルートには `generateStaticParams` と `dynamicParams = false`）。リクエスト時に `content/` を読むルートを足すときは `next.config.ts` の `outputFileTracingIncludes` に追加する
- スタイルは Tailwind のクラスで書く。Markdown 本文の見た目は `src/app/globals.css` の `.markdown` にまとめる
- ライト / ダーク両方とスマホ幅で表示を確認する
- `_` で始まる Markdown はテンプレートで、サイトには表示されない。消さない
- 既存の記事・実績の本文は、依頼がない限り書き換えない

## Git 運用

GitHub Flow を基本とし、短命ブランチ・高頻度統合を心がける。

- `main` は常にリリース可能な状態に保つ。`main` から作業ブランチを切り、PR 経由で統合する
- ブランチ名は `<type>/<kebab-case>`（例: `feat/blog-rss`、`fix/tag-encoding`、`docs/content-guide`）。ツールが自動生成する名前はその仕様に従う
- 1 PR = 1 目的。無関係な変更を混ぜない
- マージは Squash Merge。PR タイトルが最終コミットの件名になる
- 共有ブランチへの強制 push、既存履歴の書き換えはしない。障害時は Revert PR で戻す

### コミット・PR タイトル（Conventional Commits 1.0.0）

```text
<type>(<scope>)!: <description>
```

- type: `feat` `fix` `docs` `style` `refactor` `perf` `test` `build` `ci` `chore` `revert`
- scope の例: `blog` `works` `pages` `markdown` `layout` `deps`
- 記事や実績の追加・更新は `docs(blog): ...` / `docs(works): ...` とする
- 件名は 72 文字程度まで。英語推奨だが日本語も可
- 破壊的変更は `!` か `BREAKING CHANGE:` フッターで明示し、移行方法を書く

```text
feat(blog): add RSS feed
fix(markdown): keep line breaks in mermaid blocks
docs(blog): add post about MVP tech stack
build(deps): update next to 16.2
```

### PR 本文

変更の目的・変更内容・検証結果（実行したコマンド）・影響範囲・関連 Issue（`Closes #123`）を書く。見た目の変更にはスクリーンショットを付ける。

## アノテーションコメント

コメントは処理の言い換えではなく、理由・制約・設計判断・未解決事項を書く。タグは大文字、コロンの後に半角スペース。

| タグ | 用途 | Issue |
| --- | --- | --- |
| `TODO:` | 将来の実装・改善 | 原則必要 |
| `FIXME:` | 既知の不具合 | 原則必要 |
| `NOTE:` | 設計意図・前提条件 | 任意 |
| `HACK:` | 暫定対応（解消条件も書く） | 原則必要 |
| `WARNING:` | 変更時の重要な注意 | 必要に応じて |
| `PERF:` | 性能改善の余地・制約 | 改善タスクなら必要 |
| `SECURITY:` | セキュリティ上の注意 | 非公開で管理 |
| `DEPRECATED:` | 廃止予定・代替手段 | 廃止タスクがあれば |

```ts
// TODO(#12): 記事一覧に RSS を追加する。
// NOTE: 検索ページだけはリクエスト時に content/ を読む。
```

Issue がないときは `TAG: 説明` とする。**存在しない Issue 番号を書かない。**

## AI エージェントへの追加ルール

- 作業前に、対象リポジトリ・remote・ブランチ・未コミットの変更を確認する
- 指示されたブランチ以外に push しない。依頼がない限り PR を作らない・マージしない・本番デプロイしない
- API キー・トークン・`.env*` をコミットしない
- 依存関係を追加・削除したら、理由を PR 本文に書く
- 実行した検証と、できなかったこと（とその理由）を報告する
