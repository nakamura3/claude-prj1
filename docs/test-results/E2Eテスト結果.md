# E2Eテスト結果

## テスト実施情報

| 項目 | 内容 |
|------|------|
| 実施日 | 2026-04-14 |
| テスト方式 | 静的コード解析（Chrome DevTools MCP 利用不可） |
| 対象ファイル | index.html / style.css / app.js |

---

## テスト結果一覧

| TC# | 対応要件 | テスト名 | 結果 | 根拠コード |
|-----|---------|---------|------|-----------|
| TC-001 | FR-001 | ToDo追加（正常系） | PASS | app.js:127-134 |
| TC-002 | FR-001 | ToDo追加（空入力ガード） | PASS | app.js:130 |
| TC-003 | FR-002 | ToDo一覧表示（未完了/完了区別） | PASS | app.js:67-77 |
| TC-004 | FR-003 | 完了/未完了切り替え | PASS | app.js:118-120, 137-140 |
| TC-005 | FR-004 | ToDo削除 | PASS | app.js:121-123, 143-147 |
| TC-006 | FR-005 | データ永続化（localStorage保存） | PASS | app.js:12-18 |
| TC-007 | FR-005 | データ永続化（ページリロード後復元） | PASS | app.js:3-11, 108-110 |
| TC-008 | NFR-001 | 操作の即時反映（非同期処理なし） | PASS | app.js 全体（async/await/Promise なし） |
| TC-009 | セキュリティ | XSS対策（textContent使用） | PASS | app.js:91, 96（innerHTML で挿入なし） |
| TC-010 | NFR-003 | ビルドツール不要（依存ライブラリなし） | PASS | index.html:7,21（外部ライブラリ参照なし） |

**結果サマリ: 10/10 PASS**

---

## テストケース詳細

### TC-001: ToDo追加（正常系）
- **検証内容**: 入力フォームにタイトルを入力し追加できること
- **コード根拠**:
  - `_handleAdd()` (app.js:127): `input.value.trim()` で取得
  - `TodoStore.add(title)` (app.js:131): todos 配列に追加
  - `StorageService.save()` (app.js:132): localStorage に保存
  - `TodoRenderer.render()` (app.js:133): DOM を再描画
  - `input.value = ''` (app.js:134): 入力欄をクリア
- **結果**: PASS

### TC-002: ToDo追加（空入力ガード）
- **検証内容**: 空またはスペースのみの入力で追加されないこと
- **コード根拠**: `if (!title) return;` (app.js:130)。`trim()` 後に空文字チェック
- **結果**: PASS

### TC-003: ToDo一覧表示（未完了/完了区別）
- **検証内容**: 未完了を上部、完了済みを下部に分けて表示すること
- **コード根拠**:
  - `active` / `completed` に filter 分割 (app.js:67-68)
  - active を先に render (app.js:70)
  - 完了済み1件以上で `.completed-separator` を挿入 (app.js:72-75)
  - completed を後に render (app.js:76)
  - `.todo-item.completed .title` に打ち消し線 (style.css)
- **結果**: PASS

### TC-004: 完了/未完了切り替え
- **検証内容**: チェックボックスクリックで completed フラグが反転すること
- **コード根拠**:
  - イベント委譲: `e.target.type === 'checkbox'` (app.js:119)
  - `_handleToggle(id)` → `TodoStore.toggle(id)` (app.js:35-37): `!todo.completed`
- **結果**: PASS

### TC-005: ToDo削除
- **検証内容**: 削除ボタンクリックで対象 ToDo が除去されること
- **コード根拠**:
  - イベント委譲: `e.target.classList.contains('delete-btn')` (app.js:121)
  - `TodoStore.remove(id)` (app.js:39-41): `filter` で除去
- **結果**: PASS

### TC-006: データ永続化（localStorage保存）
- **検証内容**: 各操作後に localStorage に保存されること
- **コード根拠**:
  - `StorageService.save()` (app.js:12): `localStorage.setItem('todos', JSON.stringify(todos))`
  - add / toggle / remove の全操作後に `save()` 呼び出し (app.js:132, 139, 145)
- **結果**: PASS

### TC-007: データ永続化（ページリロード後復元）
- **検証内容**: ページ再読み込み後もデータが保持されること
- **コード根拠**:
  - `StorageService.load()` (app.js:3-11): `localStorage.getItem('todos')` → JSON.parse
  - `DOMContentLoaded` 時に `TodoApp.init()` → `load()` → `TodoStore.init()` → `render()`
- **結果**: PASS

### TC-008: 操作の即時反映
- **検証内容**: 全操作が同期処理で即時反映されること
- **コード根拠**: app.js 全体を確認。`async`/`await`/`Promise`/`setTimeout` 不使用。localStorage は同期 API
- **結果**: PASS

### TC-009: XSS対策
- **検証内容**: ユーザー入力を DOM に安全に挿入していること
- **コード根拠**:
  - `title.textContent = todo.title` (app.js:91): textContent 使用
  - `list.innerHTML = ''` (app.js:58): ユーザー入力を含まないクリア操作のみ
  - `innerHTML` でユーザー入力を挿入する箇所なし
- **結果**: PASS

### TC-010: ビルドツール不要
- **検証内容**: 外部ライブラリ・ビルドツールなしで動作すること
- **コード根拠**:
  - index.html: `<link href="style.css">` と `<script src="app.js">` のみ（CDN 参照なし）
  - app.js: `import` 文なし、標準 Web API のみ使用
- **結果**: PASS
