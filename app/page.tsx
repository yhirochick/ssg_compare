import Counter from './components/Counter';
import TodoList from './components/TodoList';

export default function Home() {
  return (
    <div style={{
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif',
      lineHeight: 1.6,
      color: '#333',
      background: '#f5f5f5'
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '3rem 0',
        marginBottom: '2rem',
        borderRadius: '8px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
            ⚛️ Next.js with &quot;use client&quot;
          </h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
            大部分はServer Component、必要な部分だけを&quot;use client&quot;に
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        {/* 静的セクション（Server Component） */}
        <div style={{
          background: 'white',
          padding: '2rem',
          marginBottom: '2rem',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#667eea', marginBottom: '1rem' }}>📄 静的コンテンツセクション</h2>
          <p>このセクションはServer Componentです。クライアントサイドJavaScriptは含まれません。</p>
          <div style={{ background: '#f9f9f9', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
            <h3>Next.jsの特徴</h3>
            <ul>
              <li>デフォルトでServer Component</li>
              <li>必要な部分だけを&quot;use client&quot;で指定</li>
              <li>React Server Components (RSC)</li>
              <li>優れたSEO</li>
            </ul>
          </div>
          <div style={{ background: '#f9f9f9', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
            <h3>Server Componentとは？</h3>
            <p>
              サーバーサイドでレンダリングされ、クライアントにHTMLとして送信されるコンポーネント。
              &quot;use client&quot;を付けない限り、全てServer Componentになります。
            </p>
          </div>
        </div>

        {/* インタラクティブセクション（Client Component） */}
        <div style={{
          background: 'white',
          padding: '2rem',
          marginBottom: '2rem',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#667eea', marginBottom: '1rem' }}>⚡ インタラクティブセクション（Client Components）</h2>
          <p>以下の2つのコンポーネントだけが&quot;use client&quot;でハイドレーションされます。</p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginTop: '2rem'
          }}>
            {/* Client Component 1: Counter */}
            <div>
              <Counter />
            </div>

            {/* Client Component 2: TodoList */}
            <div>
              <TodoList />
            </div>
          </div>
        </div>

        {/* もう一つの静的セクション */}
        <div style={{
          background: 'white',
          padding: '2rem',
          marginBottom: '2rem',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#667eea', marginBottom: '1rem' }}>📊 パフォーマンス情報</h2>
          <div style={{ background: '#f9f9f9', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
            <h3>Next.js Server Componentsの利点</h3>
            <ul>
              <li>✅ Server ComponentsはJavaScriptゼロ</li>
              <li>✅ &quot;use client&quot;を付けたコンポーネントだけクライアントJS</li>
              <li>✅ 各Client Componentは個別にハイドレーション</li>
              <li>✅ Reactランタイムは全Client Componentsで共有</li>
            </ul>
          </div>

          <div style={{
            background: '#fff3cd',
            padding: '1rem',
            borderRadius: '8px',
            borderLeft: '4px solid #ffc107',
            marginTop: '2rem'
          }}>
            <strong>📦 バンドルサイズ</strong>
            <div style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
              <div>• HTML/CSS: Server Componentsとして生成</div>
              <div>• JavaScript: 2つのClient Components（Counter + TodoList）</div>
              <div>• Reactランタイム: 全Client Componentsで共有</div>
            </div>
          </div>
        </div>

        {/* さらに静的なコンテンツ */}
        <div style={{
          background: 'white',
          padding: '2rem',
          marginBottom: '2rem',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#667eea', marginBottom: '1rem' }}>🎯 使用例</h2>
          <div style={{ background: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
            <h3>Next.js Server Componentsが最適なケース</h3>
            <ul>
              <li>ブログやドキュメントサイト（ほぼServer Component、検索機能だけClient）</li>
              <li>ランディングページ（コンテンツはServer、フォームだけClient）</li>
              <li>Eコマースサイト（商品詳細はServer、カートだけClient）</li>
              <li>ダッシュボード（データフェッチはServer、インタラクティブな部分だけClient）</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
