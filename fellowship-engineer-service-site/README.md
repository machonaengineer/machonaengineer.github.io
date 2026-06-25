# Fellowship Engineer Hub

株式会社フェローシップ向けのITエンジニア人材サービスサイト静的プロトタイプです。

## 成果物

- `docs/01_information_architecture.md`: 情報設計、サイトマップ、ワイヤー、SEO、CMS項目定義
- `docs/02_job_database_application_tracking.md`: 求人DBと応募元求人IDのトラッキング設計
- `data/jobs.sample.csv`: 求人マスターのサンプル
- `data/applications.sample.csv`: 応募管理データのサンプル
- `index.html`: トップページ
- `freelance.html`: フリーランス支援ページ
- `career.html`: 転職支援ページ
- `business.html`: 企業向けページ
- `projects.html` / `project-detail.html`: 案件一覧・案件詳細テンプレート
- `jobs.html` / `job-detail.html`: 求人一覧・求人詳細テンプレート
- `columns.html` / `column-detail.html`: コラム一覧・コラム詳細テンプレート
- `consultation.html`: 無料相談フォームページ
- `privacy.html` / `terms.html` / `company.html`: 法務・会社概要ページ
- `assets/css/styles.css`: 共通CSS
- `assets/js/main.js`: 共通JavaScript
- `assets/img/brand/`: Fellowship公式ロゴ、favicon、Web軽量化済み受付写真
- `components/owlet-components.html`: OWLet移植用コンポーネント抜粋

## ブランド反映

- メインカラーは公式指定に合わせ、Gray `#B4BCC3`、Indigo `#182E60`、Blue `#0083FF` を中心にしています。
- ヘッダーは公式FELLOWSHIPロゴとサービス名 `Engineer Hub` の組み合わせです。
- FV背景写真はDrive提供写真をWeb用に軽量化した派生画像のみ使用しています。

## ローカル確認

PowerShellで以下を実行してください。

```powershell
cd C:\Users\jr80w\fellowship-engineer-service-site
python -m http.server 4173
```

ブラウザで以下を開きます。

```text
http://localhost:4173/
```

## 公開方針

- 本番公開は株式会社フェローシップ管理ドメインで行う想定です。
- GitHub Pages は関係者確認用のプレビューとして扱い、本番URLとしては利用しません。

## OWLet実装メモ

- `data-component` 属性単位でブロックを分割できます。
- 案件カードは案件CMS、求人カードは求人CMSのループに置き換える想定です。
- 求人CMSの主キーは社内求人IDと同じ `job_id` にしてください。
- 求人応募フォームには `source_job_id` / `source_job_title` / `source_job_url` をhidden項目として送信してください。
- フォームはOWLetのフォーム機能へ接続してください。静的版では送信テスト用のメッセージ表示のみ行います。
- 許可番号、会社概要、規約URLは本番反映前に公式情報で再確認してください。
