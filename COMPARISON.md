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
| Next.js      | **36 KB** | Server Components + "use client" |

**Next.jsの方が約23 KB軽い！**

## なぜNext.jsの方が軽いのか？

### 理由1: Reactランタイムの最適化

- **Astro**: 完全なReactランタイムを島ごとにバンドル
  - `client.BfPWZUkF.js`: 186 KB (gzip: 58.53 KB)

- **Next.js**: Reactランタイムを最適化してバンドル
  - React本体を分割・最適化
  - 必要な部分だけを含める

### 理由2: ビルド時の最適化

- **Astro**: Viteベースのビルド（汎用的）
- **Next.js**: React専用の最適化（Turbopack）
  - Tree shakingが強力
  - 使用していないReactの機能を削除

## 結論

**同じReactコンポーネントを使っても、Next.jsの方が軽くなる場合がある**

これは：
- Next.jsがReact専用フレームワークとして高度に最適化されているため
- AstroはマルチフレームワークなのでReact最適化が限定的

ただし、Astroの強みは：
- **フレームワーク非依存**（Vue、Svelte、Solidなど使える）
- **client:idle, client:visible**など細かい制御
- **完全な静的サイトならJavaScriptゼロ**も可能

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
- React専用で最適化されたパフォーマンスが欲しい
- Server Actionsやデータフェッチング機能が必要
- Vercelとの統合が必要
- **Reactだけ使うなら、Next.jsの方がバンドルが軽い**

**重要**: 今回の検証で「Astroは常に軽い」という前提が間違っていることがわかりました。
React使用時は**Next.jsの方が軽い**場合があります。
