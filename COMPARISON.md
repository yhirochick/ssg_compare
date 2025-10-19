# Astro vs Next.js SSG パフォーマンス比較

このリポジトリは、AstroとNext.jsのSSG（Static Site Generation）におけるパフォーマンスの違いを比較するためのプロジェクトです。

## ブランチ構成

- `astro-ssg`: Astroプロジェクト
- `nextjs-ssg`: Next.jsプロジェクト

## 重い処理の比較

**両方のブランチで全く同じ処理を実装しています：**

### 1️⃣ モジュール初期化（30,000,000回ループ）
ページロード時に1回実行される重い処理
- Astro: `index.astro:172` - vanilla JavaScript
- Next.js: `page.tsx:146` - useEffect内

### 2️⃣ レンダリング時の処理（50,000,000回ループ）
レンダリング中に実行される重い処理
- Astro: `index.astro:180` - vanilla JavaScript
- Next.js: `page.tsx:5-15` - 関数呼び出し

### 3️⃣ AnimatedCounter（10,000,000回ループ x 3個）
各カウンターの初期化時に10,000,000回のループを実行
- Astro: `index.astro:202-227` - vanilla JavaScript
- Next.js: `page.tsx:17-61` - Reactコンポーネント（useEffect）

### 4️⃣ 価格計算機（10,000回ループ）
スライダーを動かすたびに10,000回のループを実行
- Astro: `index.astro:231-275` - vanilla JavaScript（イベントリスナー）
- Next.js: `page.tsx:64-121` - Reactコンポーネント（useEffect）

## 実装の違い

### Astro (astro-ssg ブランチ)

**実装方法:**
- 全てのJavaScriptは`<script>`タグ内にvanilla JSとして記述
- ビルド時にHTMLに埋め込まれる
- 追加のJavaScriptファイルなし

**パフォーマンス:**
- ビルドサイズ: **48KB**
- JavaScript: **0KB**（HTMLに埋め込み）
- CSS: 6.9KB

### Next.js (nextjs-ssg ブランチ)

**実装方法:**
- 全てのJavaScriptはReactコンポーネントとして記述
- useState、useEffectを使用
- Reactランタイムが必要

**パフォーマンス:**
- ビルドサイズ: **6.2MB**
- JavaScript: **115KB**（First Load JS）
- Reactランタイム: 75.4KB

## JavaScript バンドルサイズ比較

| フレームワーク | JavaScript サイズ | 差 |
|--------------|-----------------|-----|
| Astro        | **0KB** | - |
| Next.js      | **115KB** | +115KB |

**同じ処理でも115KBの差！**

Astroは全てのJavaScriptをHTMLに埋め込むため、追加のJavaScriptファイルをダウンロードする必要がありません。
Next.jsはReactランタイムとハイドレーションのために115KBのJavaScriptをダウンロードする必要があります。

## テスト方法

### Astroをテスト
```bash
git checkout astro-ssg
npm install
npm run build
npm run preview  # http://localhost:4321
```

### Next.jsをテスト
```bash
git checkout nextjs-ssg
npm install
npm run build
npm start  # http://localhost:3000
```

### Chrome DevToolsで確認

1. **Networkタブ**:
   - Astro: JavaScriptファイルなし
   - Next.js: 複数のJSファイル（合計115KB）

2. **Performanceタブ**:
   - Total Blocking Time (TBT)を確認
   - Time to Interactive (TTI)を確認

3. **Lighthouseタブ**:
   - Performanceスコアを確認
   - First Contentful Paint (FCP)を確認

4. **Consoleタブ**:
   - 各処理の実行時間がログ出力されます
   - モジュール初期化、レンダリング処理、AnimatedCounter初期化、価格計算の時間を確認

## 期待される結果

### ページロード時

**Astro:**
- JavaScriptダウンロード: なし
- HTML読み込み後、すぐに処理開始
- Total Blocking Time (TBT): 高い（重い処理が全てメインスレッドで実行）

**Next.js:**
- JavaScriptダウンロード: 115KB
- Reactハイドレーション後に処理開始
- Total Blocking Time (TBT): Astroより高い可能性あり（React処理 + 重い処理）

### ネットワーク速度が遅い環境

**Astro:**
- JavaScriptダウンロード時間: 0ms
- すぐに処理開始

**Next.js:**
- JavaScriptダウンロード時間: 数秒（低速回線の場合）
- ダウンロード完了までインタラクティブにならない

## まとめ

**Astroの利点:**
- JavaScriptバンドルサイズ0KB
- ネットワーク速度に依存しない
- HTMLとCSSのみで動作

**Next.jsの特性:**
- Reactランタイムが必要（115KB）
- ハイドレーションのオーバーヘッド
- 複雑な状態管理には適している

**同じ処理を実装しても、フレームワークの違いだけで115KBのJavaScriptの差が出ます。**
