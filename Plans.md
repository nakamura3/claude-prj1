# Plans.md — ToDoリスト管理アプリ 実装計画

## 概要

| 項目 | 内容 |
|------|------|
| 成果物 | index.html / style.css / app.js |
| 構成 | 3ファイル・ビルドツール不要 |
| 並列実行 | 最大3エージェント |

---

## タスク一覧

| # | タスク | 対象ファイル | 依存 | エージェント | 状態 |
|---|--------|------------|------|------------|------|
| 1 | HTML骨格・構造実装 | index.html | - | implementer | cc:DONE |
| 2 | CSSスタイル実装 | style.css | - | implementer | cc:DONE |
| 3 | app.js 全モジュール実装 | app.js | - | implementer | cc:DONE |
| 4 | 統合確認・最終調整 | 全ファイル | 1,2,3 | implementer | cc:DONE |

---

## タスク詳細

### タスク1: HTML骨格・構造実装（index.html）

`index.html` を作成する。

実装内容:
- `<head>`: charset, viewport, title, style.css リンク, app.js スクリプト参照
- `<header>`: アプリタイトル「ToDoリスト」
- `<main>`:
  - 入力エリア: `<input id="todo-input" type="text" placeholder="ToDoを入力...">` + `<button id="add-btn">追加</button>`
  - ToDoリスト: `<ul id="todo-list">`
  - 空状態メッセージ: `<p id="empty-message">タスクがありません</p>`

### タスク2: CSSスタイル実装（style.css）

`style.css` を作成する。

実装内容:
- CSS変数でカラー定義（`--primary`, `--bg`, `--text` など）
- 全体レイアウト: 中央寄せ・最大幅600px・余白設定
- ヘッダースタイル
- 入力エリア: flexbox で横並び、入力フィールドを幅いっぱいに
- ToDoアイテム: flexbox・チェックボックス・テキスト・削除ボタンの横並び
- 完了済みアイテム: `.completed` クラスで打ち消し線・テキスト薄色
- 削除ボタン: hover時に赤色
- 空状態メッセージ: グレー・中央寄せ

### タスク3: app.js 全モジュール実装（app.js）

`app.js` を作成する。以下の順序で実装する。

**StorageService**（localStorageアクセス）:
```javascript
const StorageService = {
  load()          // JSON.parse + try-catch、失敗時は[]
  save(todos)     // JSON.stringify + try-catch
}
```

**TodoStore**（データ管理）:
```javascript
const TodoStore = {
  todos: [],
  init(todos)     // 初期データセット
  add(title)      // {id, title, completed:false, createdAt} を追加
  toggle(id)      // completed を反転
  remove(id)      // 配列から除去
  getAll()
  getActive()     // completed===false
  getCompleted()  // completed===true
}
```

**TodoRenderer**（DOM描画）:
```javascript
const TodoRenderer = {
  render(todos)         // リスト全体を再描画
  _createItem(todo)     // li要素生成（textContent使用、innerHTML禁止）
  _updateEmptyMessage() // 件数0のとき空メッセージ表示
}
```

**TodoApp**（初期化・イベント）:
```javascript
const TodoApp = {
  init()   // DOMContentLoaded 後に呼び出し
  // イベント:
  // - #add-btn click → add
  // - #todo-input keydown Enter → add
  // - #todo-list click（委譲）→ チェックボックス: toggle / 削除ボタン: remove
}
```

XSS対策: ユーザー入力の挿入は必ず `textContent` を使用（`innerHTML` 禁止）

### タスク4: 統合確認・最終調整（全ファイル）

タスク1〜3の成果物を確認し、以下を検証・修正する:
- index.html から style.css・app.js が正しく参照されているか
- アプリが一貫したデザイン・動作になっているか（HTMLクラス名とCSS・JSが整合しているか）
- 空状態メッセージの表示制御が正しいか
- 必要に応じて微調整

---

## 並列実行グループ

```
【グループA: 並列実行（依存なし）】
  タスク1 (index.html)  ←─ implementer-1
  タスク2 (style.css)   ←─ implementer-2
  タスク3 (app.js)      ←─ implementer-3

【グループB: タスク1〜3完了後】
  タスク4 (統合確認)    ←─ implementer-1
```

---

## 完了基準

- [ ] index.html がブラウザで開ける
- [ ] ToDoの追加・完了切り替え・削除が動作する
- [ ] ページリロード後もデータが保持される
- [ ] 完了済みToDoに打ち消し線が表示される
- [ ] 空状態メッセージが正しく出る
