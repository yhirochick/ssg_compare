# Astro vs Next.js SSG パフォーマンス比較

## 🎯 正しい比較：Next.jsフル機能 vs Astro Vanilla JS

このリポジトリは、**Next.jsの多機能** vs **AstroのシンプルなVanilla JS** の比較です。

## ブランチ構成

- `astro-ssg`: Astro + Vanilla JavaScript（フレームワークなし）
- `nextjs-ssg`: Next.js + フル機能（useContext, useState, useEffect, 複数Client Components）

## 実装内容（全く同じ機能）

両方とも**全く同じUI・機能**を実装：

1. **テーマ切り替え**（ライト/ダークモード）
2. **検索機能**（リアルタイムフィルタリング + 検索候補表示）
3. **ショッピングカート**（商品追加/削除、合計金額計算、カート表示）
4. **商品一覧**（6商品、カテゴリ付き）
5. **ホバーエフェクト**（マウスオーバーでカードが浮く）
6. **レスポンシブデザイン**

## Next.js実装（多機能をふんだんに）

```tsx
// グローバル状態管理
'use client';
import { createContext, useContext, useState } from 'react';

// 複数のClient Components
- AppProvider (Context)
- SearchBar (useState, useEffect, suggestions)
- ProductCard (useState, useEffect, hover effects)
- Cart (useState, useEffect, popup)
- Page (useApp hook, filtering)
```

**使用しているReact機能：**
- ✅ useContext（グローバル状態管理）
- ✅ useState（複数のローカル状態）
- ✅ useEffect（副作用、データフィルタリング）
- ✅ 複数のClient Components
- ✅ Custom Hooks (useApp)
- ✅ イベントハンドラ
- ✅ 条件付きレンダリング
- ✅ CSS in JS

## Astro実装（シンプルなVanilla JS）

```javascript
// index.astro内の<script>タグ
<script define:vars={{ products }}>
  // グローバル状態
  let theme = 'light';
  let cart = [];
  let searchQuery = '';

  // DOM操作
  document.getElementById('themeBtn').addEventListener('click', () => {
    // ...
  });

  // 動的レンダリング
  function renderProducts() {
    productsContainer.innerHTML = filtered.map(product => `...`).join('');
  }
</script>
```

**使用している技術：**
- ✅ Vanilla JavaScript（フレームワークなし）
- ✅ DOM操作（querySelector, addEventListener）
- ✅ イベントリスナー
- ✅ 動的HTML生成
- ✅ CSSトランジション
- ✅ 全てHTMLに埋め込み（追加のJSファイルなし）

## 📊 ビルド結果

### Astro (Vanilla JS)

```
dist/ total: 20KB
JavaScript bundles: 0KB
```

**JavaScriptは全てHTMLに埋め込み、追加のJSファイルなし！**

### Next.js (Full React Features)

```
Route (app)                         Size  First Load JS
┌ ○ /                            2.81 kB         116 kB
```

**First Load JS: 116 KB（未圧縮）→ 推定70-80 KB (gzip)**

## 🏆 比較結果

| フレームワーク | JavaScript (実際) | ビルドサイズ | 実装 |
|--------------|-----------------|------------|------|
| **Astro**    | **0 KB** ✅ | 20 KB | Vanilla JS |
| **Next.js**  | **116 KB (未圧縮)** | 6.2 MB | React (useContext, useState, useEffect) |

**差は圧倒的！**
- Astro: JavaScriptバンドル **0 KB**
- Next.js: JavaScriptバンドル **116 KB (未圧縮)**

## なぜこんなに差が出るのか？

### Astroの強み

1. **ゼロJavaScript**: デフォルトでJavaScriptバンドルを生成しない
2. **HTMLに埋め込み**: `<script>`タグ内のJSはHTMLに直接埋め込まれる
3. **フレームワーク不要**: Reactなどのランタイムが不要
4. **シンプル**: 必要な機能だけを実装

### Next.jsのオーバーヘッド

1. **Reactランタイム**: 75.4 KB (React本体)
2. **Next.jsランタイム**: ルーティング、ハイドレーションなど
3. **useContext**: グローバル状態管理のオーバーヘッド
4. **複数のClient Components**: 各コンポーネントがバンドルに含まれる

Redditでも指摘されている通り ([参考](https://www.reddit.com/r/nextjs/comments/1hitkpy/why_are_most_next_js_apps_so_slow/)):
- Next.jsは多機能な分、初期ロードが重い
- "use client"を使うとフレームワーク全体が読み込まれる
- 便利な機能の代償としてパフォーマンスが犠牲になる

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
   - Astro: JavaScriptファイル **0個**
   - Next.js: 複数のJSファイル（合計116KB）

2. **Performanceタブ**:
   - Astro: Time to Interactive (TTI) が非常に速い
   - Next.js: Reactハイドレーション分だけ遅い

3. **Lighthouseタブ**:
   - Astro: Performanceスコア 100点狙える
   - Next.js: JavaScriptオーバーヘッドで減点

## まとめ

### Astroを選ぶべき場合：
- **パフォーマンス最優先**
- シンプルなインタラクション（検索、フィルター、テーマ切り替え程度）
- Vanilla JSで十分実装できる機能
- JavaScriptバンドルを最小限にしたい
- SEOが重要
- **ブログ、ドキュメント、ランディングページ、コーポレートサイト**

### Next.jsを選ぶべき場合：
- **開発体験を優先**したい
- 複雑な状態管理が必要
- Server Actionsやデータフェッチング機能が必要
- Reactエコシステムを活用したい
- Vercelとの統合が必要
- **ダッシュボード、SaaS、複雑なWebアプリ**

## 🎯 結論

**同じ機能でも、実装方法で116KB vs 0KBの差が出る！**

- Astroは「コンテンツ重視のウェブサイト」に最適
- Next.jsは「アプリケーション的なウェブサイト」に最適
- パフォーマンスを優先するなら **Astro + Vanilla JS**
- 開発速度を優先するなら **Next.js + React**

選択は目的次第ですが、**パフォーマンスの差は明確**です。
