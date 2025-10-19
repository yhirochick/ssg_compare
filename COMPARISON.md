# Astro vs Next.js SSG パフォーマンス比較

このリポジトリは、AstroとNext.jsのSSG（Static Site Generation）におけるパフォーマンスの違いを比較するためのプロジェクトです。

## ブランチ構成

- `astro-ssg`: Astroプロジェクト
- `nextjs-ssg`: Next.jsプロジェクト

## 主な違い

### Astro (astro-ssg ブランチ)

**特徴:**
- **Zero JavaScript by Default**: デフォルトでクライアントサイドJavaScriptを一切送信しない
- **部分的ハイドレーション**: 必要なコンポーネントのみJavaScriptを読み込む（Island Architecture）
- **高速な初期表示**: HTMLとCSSのみで構成されるため、ページロードが非常に高速

**パフォーマンス上の利点:**
- 最小限のJavaScriptバンドルサイズ
- Time to Interactive (TTI)が極めて短い
- Lighthouse スコアが高い傾向

### Next.js (nextjs-ssg ブランチ)

**特徴:**
- **React ハイドレーション**: 静的HTMLを生成後、Reactでハイドレーションを実行
- **クライアントサイドルーティング**: ページ遷移時にJavaScriptでルーティング
- **豊富なエコシステム**: Reactエコシステムをフル活用
- **リアルタイム機能**: LiveClock、アニメーション、リアルタイムチャートなど

**このデモに含まれる重い処理:**
- 7つのuseState + 複数のuseEffect
- 100msごとに更新されるLiveClock
- カウントアップアニメーション（複数のインターバル）
- 2秒ごとに更新されるリアルタイムアクティビティフィード
- 1秒ごとに更新されるインタラクティブチャート
- 意図的に重い計算を含む価格計算機
- 複数のReactコンポーネントの再レンダリング

**パフォーマンス特性:**
- Reactランタイムとハイドレーション用のJavaScriptが必要
- インタラクティブな機能が多い場合に適している
- ページ遷移はクライアントサイドで高速
- **このデモでは意図的に重い処理を追加しています**

## 比較方法

### 1. ビルドサイズの比較

#### Astro
```bash
git checkout astro-ssg
npm run build
# dist/フォルダのサイズを確認
du -sh dist/
```

#### Next.js
```bash
git checkout nextjs-ssg
npm run build
# .next/static/フォルダのサイズを確認
du -sh .next/
```

### 2. 開発サーバーの起動

#### Astro
```bash
git checkout astro-ssg
npm run dev
# http://localhost:4321 で確認
```

#### Next.js
```bash
git checkout nextjs-ssg
npm run dev
# http://localhost:3000 で確認
```

### 3. パフォーマンス測定

#### ブラウザ開発者ツールで確認
1. Network タブで転送されるJavaScriptのサイズを確認
2. Performance タブでTime to Interactive (TTI)を測定
3. Lighthouse で総合スコアを測定

#### 主な測定指標
- **First Contentful Paint (FCP)**: 最初のコンテンツが表示されるまでの時間
- **Time to Interactive (TTI)**: ページが完全にインタラクティブになるまでの時間
- **Total Blocking Time (TBT)**: メインスレッドがブロックされている時間
- **JavaScript Bundle Size**: 転送されるJavaScriptの総サイズ

## 予想される結果

### Astroの優位性が見られるケース
- 静的コンテンツが主体のサイト
- インタラクティブな要素が少ないサイト
- モバイルユーザーが多いサイト（低速回線でのパフォーマンス重視）

### Next.jsの優位性が見られるケース
- 高度にインタラクティブなアプリケーション
- Reactコンポーネントを多用する場合
- クライアントサイドでの状態管理が必要な場合

## 実際の測定結果

### JavaScript バンドルサイズ比較

| フレームワーク | ビルドサイズ | JavaScript サイズ | 備考 |
|--------------|------------|-----------------|-----|
| Astro        | 48KB       | **0KB (なし)** | CSSのみ（6.9KB）。全てvanilla JSで実装 |
| Next.js      | 6.2MB      | **118KB** (First Load) | Reactランタイム + ハイドレーション含む |

**差は約2,458倍！** 同じコンテンツ・同じ機能でもフレームワークの違いでJavaScriptサイズが劇的に異なります。

### 詳細な内訳

#### Astro (`dist/`)
- 合計: 48KB
- JavaScript: **0KB**
- CSS: 6.9KB
- HTML: 残り（全ての処理はvanilla JavaScriptとして<script>タグ内に埋め込み）

#### Next.js (`.next/static/`)
- 合計: 6.2MB
- First Load JS: 118KB
  - chunks/34c4658583b69a91.js: 248KB (Reactランタイム)
  - chunks/569f8ca39997ccda.js: 86KB
  - chunks/747d666b247993c3.js: 286KB
  - その他の共有チャンク: 多数

### Lighthouse スコア比較

実際に測定してください:
```bash
# Astroをテスト
git checkout astro-ssg
npm run build
npm run preview  # http://localhost:4321

# Next.jsをテスト
git checkout nextjs-ssg
npm run build
npm start  # http://localhost:3000
```

Chrome DevToolsで:
1. Lighthouseを開く
2. "Generate report"をクリック
3. Performance、TBT (Total Blocking Time)、TTI (Time to Interactive) を確認

## まとめ

Astroは「コンテンツ重視のウェブサイト」に最適化されており、Next.jsは「アプリケーション的なウェブサイト」に適しています。

**Astroを選ぶべき場合:**
- ブログ、ドキュメントサイト、ランディングページなど
- パフォーマンスを最優先したい
- JavaScriptを最小限にしたい

**Next.jsを選ぶべき場合:**
- ダッシュボード、SaaS、複雑なWebアプリ
- Reactエコシステムを活用したい
- サーバーサイド機能も必要
