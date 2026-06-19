# 求人DB・応募トラッキング設計

## 結論

求人DBの本命は OWLet CMS の求人CMSです。社内で既に振られている求人IDを `job_id` としてそのまま使い、サイト側では別IDを発行しません。

MVPや運用初期でOWLet連携前に更新頻度を上げたい場合は、Google Sheetsを一時的な求人マスターにしてもよいです。ただし、その場合も主キーは社内求人IDと同じ `job_id` に固定します。

## 推奨構成

| 用途 | 推奨 |
|---|---|
| 求人の公開DB | OWLet 求人CMS |
| 求人の主キー | 社内求人IDと同一の `job_id` |
| 応募データ | OWLetフォーム送信先、またはGoogle Sheets / CRM |
| 応募元求人の特定 | hidden項目 `source_job_id` |
| 外部連携キー | `job_id` |

## 求人CMSで必須にする項目

| 項目 | フィールド名 | 必須 | 備考 |
|---|---|---|---|
| 社内求人ID | `job_id` | 必須 | 社内IDと完全一致させる |
| 求人名 | `title` | 必須 | 一覧・詳細・応募フォーム表示 |
| 公開ステータス | `status` | 必須 | 公開 / 非公開 / 募集終了 |
| スラッグ | `slug` | 必須 | URL用。IDとは分ける |
| 職種 | `role` | 必須 | 検索・タグ |
| 年収表示 | `salary_text` | 必須 | 例: 年収650〜950万円 |
| 勤務地 | `location` | 必須 |  |
| 雇用形態 | `employment_type` | 必須 | 正社員など |
| 仕事内容 | `description` | 必須 |  |
| 必須要件 | `required_requirements` | 必須 |  |
| 更新日 | `updated_at` | 必須 | 情報鮮度表示 |

## 応募フォームに持たせるhidden項目

| 項目 | name | 例 |
|---|---|---|
| 応募元種別 | `source_type` | `job` |
| 応募元求人ID | `source_job_id` | `FS-IT-0001` |
| 応募元求人名 | `source_job_title` | `Webアプリケーションエンジニア` |
| 応募元URL | `source_job_url` | `/job-detail.html?...` |

## 求人詳細から応募フォームへのURL

```text
consultation.html?inquiry_type=career&job_id=FS-IT-0001&job_title=Web%E3%82%A2%E3%83%97%E3%83%AA%E3%82%B1%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%8B%E3%82%A2&job_url=job-detail.html
```

## 応募管理側の最低限の列

| 列 | 用途 |
|---|---|
| `application_id` | 応募ID |
| `created_at` | 応募日時 |
| `source_job_id` | 応募元求人ID |
| `source_job_title` | 応募元求人名 |
| `source_job_url` | 応募元URL |
| `full_name` | 氏名 |
| `email` | メール |
| `phone` | 電話番号 |
| `current_status` | 現在の状況 |
| `message` | 相談内容 |
| `privacy_agreement` | 同意有無 |

## 運用ルール

- 求人IDは社内システムのIDを正とし、サイト側で採番しない。
- 求人URLのslugは変更してもよいが、`job_id`は変更しない。
- 応募データには必ず`source_job_id`を保存する。
- 応募後に求人名が変わっても追跡できるよう、応募時点の`source_job_title`も保存する。
- 募集終了求人から応募が来た場合に備えて、応募受付側で`job_id`の現ステータスを確認する。
