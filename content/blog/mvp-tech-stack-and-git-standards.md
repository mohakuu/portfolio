---
title: "個人開発・MVP向け低コスト技術スタックメモ"
description: "AIコーディングとクラウドの無料枠を組み合わせた低コスト構成と、FujiDlabのGit運用・コミット・アノテーションコメント規約のまとめ。"
date: 2026-12-06
tags: [個人開発, 技術スタック, Git]
---

## 1. 概要

AIコーディングと各種クラウドサービスの無料枠を組み合わせ、個人開発やスタートアップの初期コストを抑える構成。小規模なMVPを構築し、需要を検証する用途に適している。

## 2. 動画で紹介されたサービス

| サービス | 用途 | 動画内の料金 |
| --- | --- | --- |
| [Claude](https://claude.ai/) | AIコーディング | $20/月 |
| [Supabase](https://supabase.com/) | バックエンド・DB | 無料 |
| [Vercel](https://vercel.com/) | ホスティング・デプロイ | 無料 |
| [Namecheap](https://www.namecheap.com/) | ドメイン取得 | $12/年 |
| [Stripe](https://stripe.com/) | 決済 | 2.9%/取引 |
| [GitHub](https://github.com/) | ソースコード管理 | 無料 |
| [Resend](https://resend.com/) | メール配信 | 無料 |
| [Clerk](https://clerk.com/) | ユーザー認証 | 無料 |
| [Cloudflare](https://www.cloudflare.com/) | DNS管理 | 無料 |
| [PostHog](https://posthog.com/) | ユーザー行動分析 | 無料 |
| [Sentry](https://sentry.io/) | エラー監視 | 無料 |
| [Upstash](https://upstash.com/) | Redis・キャッシュ | 無料 |
| [Pinecone](https://www.pinecone.io/) | ベクトルDB | 無料 |

※ 上記は直前の動画要約に記載された料金であり、最新の公式料金を確認したものではない。

## 3. FujiDlab向け推奨構成

動画の紹介内容とは別に、既存の契約や開発環境を活用し、管理対象を減らすための構成案。

| 分類 | 採用技術・サービス | 用途 | 導入時期 |
| --- | --- | --- | --- |
| AI開発 | [ChatGPT / Codex](https://chatgpt.com/codex) | 設計・実装・テスト | 初期 |
| フレームワーク | [Next.js](https://nextjs.org/) | フロントエンド・API | 初期 |
| 言語 | TypeScript | 型安全な開発 | 初期 |
| パッケージ管理 | [Bun](https://bun.sh/) | 依存関係管理・開発 | 初期 |
| コード管理 | GitHub | バージョン管理・CI/CD | 初期 |
| ホスティング | Vercel | プレビュー・本番デプロイ | 初期 |
| DB・認証 | Supabase | PostgreSQL・Auth・Storage | 必要時 |
| ドメイン・DNS | Cloudflare | ドメイン・DNS管理 | 公開時 |
| 監視 | Sentry | エラー監視 | 公開時 |
| 分析 | PostHog | 行動分析・改善 | 必要時 |
| メール | Resend | 通知・メール配信 | 必要時 |
| 決済 | Stripe | 決済・サブスクリプション | 収益化時 |
| キャッシュ | Upstash | Redis・レート制限 | 必要時 |
| ベクトル検索 | Supabase pgvector | 類似検索・RAG | 必要時 |

## 4. 構成図

```mermaid
flowchart TD
    AI[ChatGPT / Codex] --> GH[GitHub]
    GH --> V[Next.js / Vercel]
    CF[Cloudflare DNS] --> V
    V --> SB[Supabase DB / Auth / Storage]
    V --> ST[Stripe]
    V --> RE[Resend]
    V --> PH[PostHog]
    V --> SE[Sentry]
    V --> UP[Upstash]
    SB --> PG[pgvector]
```

## 5. 動画の構成からの変更点

| 動画の構成 | 推奨構成 | 理由 |
| --- | --- | --- |
| Claude | ChatGPT / Codex | 既存契約の活用 |
| Clerk | Supabase Auth | 認証とDBの管理を集約 |
| Pinecone | Supabase pgvector | ベクトル検索を既存DBに集約 |
| Namecheap | Cloudflare Registrarも検討 | ドメインとDNS管理の一元化 |
| Upstash | 必要になってから導入 | 過剰設計と固定費の抑制 |

## 6. 導入チェックリスト

- [ ] GitHubリポジトリを作成する
- [ ] Next.js / TypeScript / Bunで開発環境を構築する
- [ ] Codexを接続し、開発ルールをAGENTS.mdに記載する
- [ ] Vercelのプレビュー環境を構築する
- [ ] 永続化・認証が必要な場合はSupabaseを導入する
- [ ] 公開前に利用規約・商用利用条件・無料枠を確認する
- [ ] 必要に応じて独自ドメイン・監視・分析を導入する
- [ ] 需要検証後に決済・メール・キャッシュなどを追加する

## 7. コスト・運用上の注意点

- 動画の月額約20ドルは参考値であり、商用運用の総費用を保証するものではない。
- Vercel Hobbyには非商用利用の制限があるため、商用サイトは適切なプランを選択する。
- 無料枠の上限、超過料金、データ転送量、API利用量を公開前に確認する。
- Stripeの決済手数料は国・決済方法などによって異なる。
- AIサービスの契約料金と、アプリから利用するAI APIの料金は別に考える。
- APIキーや秘密情報は環境変数で管理し、リポジトリにコミットしない。
- 最新料金・利用条件は各サービスの公式サイトで確認する。

## 8. 基本方針

最初からすべてのサービスを導入する必要はない。GitHub・Next.js・Vercelを中心に、必要に応じてSupabaseなどを追加し、まずはMVPで需要を検証する。機能の追加や有料プランへの移行は、利用状況と事業上の必要性に応じて判断する。

---

## 9. Git運用規約

更新日：2026-12-06

FujiDlabの新規・既存リポジトリに共通する開発標準。個人開発・小規模Webサービスを基本とし、複数バージョンの保守や既存のリリース要件がある場合は例外を認める。例外の理由はREADMEまたはADRに記録する。

### 9.1 ブランチ戦略

GitHub Flowを基本とし、Trunk-Based Developmentの短命ブランチ・高頻度統合の原則を取り入れる。

- `main` は常にリリース可能な状態を目指す。
- `main` から作業ブランチを作成し、原則としてPR経由で統合する。
- 作業ブランチは数時間〜1営業日程度を目安に小さく保つ。必要な検証を省略してまで短縮しない。
- 恒久的な `develop`、環境別ブランチは原則作成しない。環境の昇格は同一コミットまたはビルド成果物を基準とする。
- 未公開機能は必要に応じてFeature Flagsで制御する。
- マージ後は作業ブランチを削除する。保守対象のリリースブランチは例外とする。
- 既存の履歴や他者の作業を破壊しない。共有ブランチの強制pushは禁止する。

| 接頭辞 | 用途 | 例 |
| --- | --- | --- |
| `feat/` | 新機能 | `feat/user-auth` |
| `fix/` | 不具合修正 | `fix/login-timeout` |
| `refactor/` | 振る舞いを変えない改修 | `refactor/api-client` |
| `perf/` | 性能改善 | `perf/cache-query` |
| `docs/` | 文書 | `docs/git-standards` |
| `test/` | テスト | `test/auth-api` |
| `chore/` | 開発環境・保守 | `chore/setup-mise` |
| `ci/` | CI/CD | `ci/update-workflow` |
| `build/` | ビルド・依存関係 | `build/update-runtime` |
| `revert/` | 変更の取り消し | `revert/auth-change` |
| `renovate/` | Renovate管理 | 自動生成 |
| `release/` | バージョン保守 | `release/1.x`（必要時） |

手動作成のブランチ名は原則として英小文字とkebab-caseを用いる。Issue番号の付与は任意。自動生成されるブランチ名はツールの仕様を優先する。

### 9.2 Pull Requestとマージ

- 1 PR = 1目的を原則とし、無関係な変更を混在させない。
- PRタイトルはConventional Commits形式とする。
- PR本文には変更目的、変更内容、検証結果、影響範囲、関連Issueを記載する。必要に応じてロールバック方法や画面キャプチャを追加する。
- Draft PRで早期共有し、CI・レビューを完了してからマージする。
- 標準はSquash Merge。PRタイトルを最終コミットの件名に使用し、必要な本文・トレーラーを保持する。
- Rebase Merge / Merge Commitは履歴保持など明確な理由がある場合のみ使用する。
- main取り込み時に競合がある場合は作業ブランチで解消し、再検証する。
- 障害時は原則としてRevert PRを作成する。データ移行等の不可逆な変更は個別の復旧手順に従う。

### 9.3 GitHub設定

利用プラン・権限・リポジトリ公開範囲で利用可能な機能を確認して適用する。

| 項目 | 標準 |
| --- | --- |
| Default branch | main |
| Squash merging | 有効 |
| Merge commit / Rebase merge | 原則無効 |
| Squash commit title | PRタイトル |
| Auto-merge | 必要に応じ有効化 |
| Automatically delete head branches | 有効 |
| Rulesets / branch protection | mainを保護 |
| Require pull request | 有効（利用可能な場合） |
| Required status checks | 適用可能なlint / format check / typecheck / test / build |
| Require linear history | 有効 |
| Force push / branch deletion | mainで禁止 |
| Required approvals | 個人：0、複数人：原則1以上 |
| Merge Queue | 並行PRが増えた段階で検討 |

必須チェックを設定する前に、実際のCIジョブ名と起動条件を確認する。Merge Queueを使用する場合は必要なmerge_groupトリガーをCIに追加する。設定変更は権限・費用・運用への影響を確認して実施する。AIレビューは人間の承認要件を代替しない。

### 9.4 CI/CD・リリース

- PRで静的解析・テスト・ビルド・必要なセキュリティ検査を実施する。Git hooksだけに依存しない。
- GitHub Actionsは最小権限とし、外部Actionsの固定方法やシークレット管理を確認する。
- WebサービスではPreview Deploymentを活用し、本番公開と機能公開を必要に応じ分離する。
- デプロイと環境昇格はプロジェクトの承認要件に従い、対象コミット・成果物を追跡できるようにする。
- 版管理が必要な配布物はSemantic VersioningとGitタグを用いる。Release Please等の導入は必要時のみ。
- Renovateの自動マージは低リスクの更新に限定し、必須CIを通過させる。メジャー更新、認証・権限・重要基盤の更新は手動確認する。

### 9.5 並行開発とAIエージェント

- Git Worktreeで独立した作業ツリーを用意し、同一ブランチの競合編集を避ける。
- 依存する大規模変更は必要に応じStacked PRに分割する。親PRのマージ後は子PRのベースと差分を確認し、CIを再実行する。
- AIにもAGENTS.mdの規約を適用する。実行前に対象リポジトリ、remote、Git作成者、GitHub認証アカウント、未コミット変更を確認する。
- 個人用と業務用のGit設定を混同しない。既存履歴の書き換え、無断の本番デプロイ、認証情報のコミット、許可外のpushやPR作成を禁止する。

## 10. コミット規約

Conventional Commits 1.0.0を採用する。PRタイトルにも適用する。作業途中のコミットも原則準拠し、Squash Merge後のmainの履歴は必ず準拠させる。

### 10.1 書式

```text
<type>(<scope>)!: <description>

[body]

[footer]
```

- typeとdescriptionは必須。scope、!、body、footerは必要に応じて付ける。
- scopeは変更対象のモジュールを英小文字で表現する。
- 件名は簡潔に、原則72文字程度以内。英語を推奨するが、既存の日本語運用を尊重する。
- bodyでは変更理由・影響を説明する。件名の繰り返しは避ける。
- 破壊的変更は!またはBREAKING CHANGEフッターで明示する。移行方法と影響範囲も記載する。

| type | 用途 |
| --- | --- |
| feat | 新機能 |
| fix | 不具合修正 |
| docs | 文書のみ |
| style | 振る舞いを変えない書式変更 |
| refactor | 新機能・修正を伴わない構造変更 |
| perf | 性能改善 |
| test | テスト追加・修正 |
| build | ビルドシステム・依存関係 |
| ci | CI/CD設定 |
| chore | その他の保守作業 |
| revert | 既存の変更を取り消す |

```text
feat(auth): add passkey login
fix(api): handle upstream timeout
docs: standardize annotation comments
chore(dev): migrate tooling to mise
build(deps): update dependencies
ci: add lint and test checks
refactor(api)!: remove legacy endpoint

BREAKING CHANGE: clients must use /api/v2.
```

IssueはPR本文の `Closes #123` や `Refs #123` などで関連付ける。自動クローズは当該Issueが実際に解決する場合のみ使用する。セキュリティ修正は公開情報に配慮し、必要に応じて非公開の報告手段を利用する。

### 10.2 検証・自動化

- 必要に応じてcommitlint等でコミットまたはPRタイトルを検証する。
- Git hooksはLefthookまたは既存ツールを利用し、重複導入しない。
- Squash Mergeを採用する場合もPRタイトルの検証をCIで行うことを推奨する。
- Renovate等のbotのコミット・PRタイトルも可能な範囲で規約に揃える。
- 署名はチーム・リポジトリの要件に応じて設定する。

## 11. アノテーションコメント規約

コメントはコードの処理内容の反復ではなく、理由・制約・設計判断・未解決事項を伝えるために記述する。タグは大文字とし、コロンの後に半角スペースを置く。

| タグ | 用途 | Issue連携 |
| --- | --- | --- |
| `TODO:` | 将来の実装・改善 | 原則必要 |
| `FIXME:` | 既知の不具合・修正事項 | 原則必要 |
| `NOTE:` | 設計意図・前提条件 | 任意 |
| `HACK:` | 暫定対応・回避策 | 原則必要 |
| `WARNING:` | 変更時の重要な注意 | 必要に応じて |
| `PERF:` | 性能改善の余地・制約 | 改善タスクなら原則必要 |
| `SECURITY:` | セキュリティ上の制約・注意 | 非公開管理を含め適切に対応 |
| `DEPRECATED:` | 廃止予定・代替手段 | 廃止タスクがあれば付与 |

### 11.1 書式と記述例

同一リポジトリのIssueは `TAG(#123): 説明`、Issueが不要な場合は `TAG: 説明` とする。他リポジトリを参照する場合は識別できる参照を用いる。

```typescript
// TODO(#123): キャッシュ機構を追加する。
// FIXME(#124): 同時実行時に競合が発生する。
// NOTE: 外部APIの制約により同期処理を採用する。
// HACK(#125): 外部APIの既知の不具合を回避する。修正版公開後に削除する。
// WARNING: 更新順序を変更するとデータの整合性が崩れる。
// PERF(#126): N+1クエリを解消する。
// SECURITY: ユーザー入力を検証してからクエリを組み立てる。
// DEPRECATED(#127): v2で削除予定。newClientを使用する。
```

Pythonの `#`、Go・TypeScriptの `//`、SQLの `--` など、言語ごとのコメント構文を使用する。言語やフレームワークが提供する非推奨アノテーション（例：JSDocの@deprecated）を優先し、必要に応じ補足する。

### 11.2 運用ルール

- 後で対応する作業はIssueに登録し、コメントから追跡できるようにする。未作成のIssue番号を捏造しない。
- TODO/FIXME/HACKは具体的な対象・理由を明記する。HACKには解消条件を記載する。
- 重大なバグや脆弱性はコメントだけ残してマージしない。未修正の脆弱性の詳細・秘密情報は公開Issueやコメントに記載しない。
- 解決済みのコメントは削除し、古いコメントは変更時に見直す。
- 大きな設計判断はADRに、作業管理はIssueに、変更履歴はGitに記録する。
- 既存の同義タグは意味が確定している場合に限り標準タグへ整理する。機械的な全置換や無関係な変更は避ける。

### 11.3 検索

```bash
rg -n '\b(TODO|FIXME|NOTE|HACK|WARNING|PERF|SECURITY|DEPRECATED)(\([^)]*\))?:' .
git grep -nE '(^|[^[:alnum:]_])(TODO|FIXME|NOTE|HACK|WARNING|PERF|SECURITY|DEPRECATED)(\([^)]*\))?:'
```

検索結果には文字列・ドキュメント等も含まれる可能性があるため、レビュー時に実際のコメントか確認する。必要に応じZedの検索や言語別Linterを利用する。

## 12. 既存リポジトリへの導入

- [ ] 現在のブランチ・リリース構成とGit認証を調査する。
- [ ] 既存の公開API・デプロイ・保守要件を確認し、適用範囲を決定する。
- [ ] README / AGENTS.md / 必要に応じCONTRIBUTING.mdに運用規約を記載する。
- [ ] PRテンプレート、CI、必要に応じGit hooks・PRタイトルチェックを整備する。
- [ ] Renovateの設定と必須チェックの整合性を確認する。
- [ ] 既存アノテーションコメントを調査し、必要なIssueを整理する。
- [ ] ブランチ保護・マージ設定の適用可否と権限を確認する。
- [ ] 差分、実行した検証、未適用の設定、例外と理由を報告する。

既存リポジトリの過去のコミットは規約に合わせるためだけに書き換えない。新規変更から段階的に適用し、リリース方式の変更・追加費用・外部設定変更は別途判断する。

### 参考資料

- [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow)
- [DORA: Trunk-based development](https://dora.dev/capabilities/trunk-based-development/)
- [Conventional Commits 1.0.0](https://www.conventionalcommits.org/ja/v1.0.0/)
- [Semantic Versioning](https://semver.org/lang/ja/)
- [GitHub: Rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
- [Git worktree](https://git-scm.com/docs/git-worktree)
- [アノテーションコメントについて（Qiita）](https://qiita.com/FlatBone/items/bc29cc5f70b43f9770a5)
