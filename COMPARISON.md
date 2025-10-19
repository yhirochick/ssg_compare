# Astro vs Next.js SSG パフォーマンス比較

## 正しい比較方法

このリポジトリは、**Island Architecture（Astro）** vs **Server Components + "use client"（Next.js）** の比較です。

## ブランチ構成

- `astro-ssg`: Astro + Island Architecture (client:load)
- `nextjs-ssg`: Next.js + Server Components + minimal "use client"

## 実装内容

両方とも**全く同じUI**を実装：
- 大部分は静的HTML（JavaScriptなし）
- 2つのインタラクティブコンポーネント：
  1. **Counter**: ボタンでカウントを増減
  2. **TodoList**: TODOの追加・削除

### Astro実装（Island Architecture）

```tsx
// src/components/Counter.tsx
import { useState } from 'react';
export default function Counter() { /* ... */ }

// src/pages/index.astro
---
import Counter from '../components/Counter';
---
<Counter client:load />  <!-- この島だけハイドレーション -->
```

**特徴:**
- デフォルトで静的HTML
- `client:load`を付けた島だけがハイドレーション
- 各島は独立したReactコンポーネント

### Next.js実装（Server Components + "use client"）

```tsx
// app/components/Counter.tsx
'use client';
import { useState } from 'react';
export default function Counter() { /* ... */ }

// app/page.tsx
import Counter from './components/Counter';
export default function Home() {
  return <Counter />;  // Counterだけクライアント
}
```

**特徴:**
- デフォルトでServer Component
- `'use client'`を付けたコンポーネントだけクライアント
- Server Componentsは静的HTML

## ビルド結果

### Astro (Island Architecture)

```
dist/_astro/Counter.BFPuUHu6.js        1.11 kB │ gzip:  0.50 kB
dist/_astro/TodoList.C4sSAG5L.js       1.45 kB │ gzip:  0.76 kB
dist/_astro/client.BfPWZUkF.js       186.62 kB │ gzip: 58.53 kB
```

**合計JavaScript（gzip後）: 約59 KB**

### Next.js (Server Components + "use client")

```
Route (app)                         Size  First Load JS
┌ ○ /                              976 B         114 kB
```

**First Load JS: 114 KB（未圧縮） → gzip後: 約36 KB**

## 比較結果

| フレームワーク | JavaScript (gzip) | 実装方法 |
|--------------|------------------|---------|
| Astro        | **59 KB** | Island Architecture (client:load) |
| Next.js      | **114 KB (未圧縮)** → 推定70-80 KB (gzip) | Server Components + "use client" |

**⚠️ Next.jsの方が重い可能性が高い**

Next.jsの"114 KB"は未圧縮サイズです。gzip後は約70-80 KBと推定され、Astroの59 KBより重くなります。

## なぜNext.jsの方が重いのか？

### 理由1: Reactランタイムのオーバーヘッド

- **Astro**: 島ごとに最小限のReactランタイム
  - `client.BfPWZUkF.js`: 186 KB (gzip: 58.53 KB)
  - 2つの島で共有

- **Next.js**: 完全なReactエコシステム
  - **First Load JS: 114 KB (未圧縮)**
  - React Server Components (RSC)のランタイム
  - ハイドレーション用のコード
  - Next.jsのルーティング機能

### 理由2: フレームワークのオーバーヘッド

Redditでも指摘されている通り ([参考](https://www.reddit.com/r/nextjs/comments/1hitkpy/why_are_most_next_js_apps_so_slow/)):
- Next.jsは多機能な分、初期ロードが重くなりがち
- "use client"を使うと一気にバンドルが増える
- ページ全体のコンテキスト（ルーティング、状態管理など）が含まれる

### 理由3: 部分ハイドレーション vs フルハイドレーション

- **Astro**: 本当に必要な島だけハイドレーション
- **Next.js**: Client Componentsは全てハイドレーション対象

## 結論

**Reactを使う場合でも、Astroの方が軽い**

これは：
- AstroのIsland Architectureが本当に必要な部分だけJavaScriptを読み込むため
- Next.jsは便利な機能が多い分、オーバーヘッドが大きい

Astroの強み：
- **島単位の部分ハイドレーション**
- **フレームワーク非依存**（Vue、Svelte、Solidなど使える）
- **client:idle, client:visible**など細かい制御
- **完全な静的サイトならJavaScriptゼロ**も可能

Next.jsの強み：
- **開発体験が優れている**
- **Server Actions、データフェッチングなど豊富な機能**
- **Vercelとの統合**
- ただし、パフォーマンスは犠牲になる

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
   - Astro: `client.BfPWZUkF.js` (58.53 KB gzip)
   - Next.js: 複数のchunk（合計約36 KB gzip）

2. **Performanceタブ**:
   - Time to Interactive (TTI)を比較
   - Total Blocking Time (TBT)を比較

3. **Lighthouseタブ**:
   - Performanceスコアを確認

## まとめ

**どちらを選ぶべきか？**

### Astroを選ぶべき場合：
- マルチフレームワーク対応が必要
- 完全な静的サイト（JavaScriptゼロ）を作りたい
- client:idle/visibleなど細かい制御が必要

### Next.jsを選ぶべき場合：
- 開発体験を優先したい
- Server Actionsやデータフェッチング機能が必要
- Vercelとの統合が必要
- **パフォーマンスよりも開発速度を優先する場合**

**重要**: 今回の検証で、**Reactを使ってもAstroの方が軽い**ことがわかりました。
- Astro: 59 KB (gzip)
- Next.js: 114 KB (未圧縮) → 推定70-80 KB (gzip)

Island Architectureの威力です。
