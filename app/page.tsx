'use client';

import { useEffect, useState } from 'react';
import { useApp } from './context/AppContext';
import SearchBar from './components/SearchBar';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';

const products = [
  { id: 1, name: 'プレミアムノートPC', price: 149800, category: '電子機器' },
  { id: 2, name: 'ワイヤレスヘッドホン', price: 32800, category: '電子機器' },
  { id: 3, name: 'スマートウォッチ', price: 42800, category: 'ウェアラブル' },
  { id: 4, name: 'メカニカルキーボード', price: 17800, category: 'アクセサリ' },
  { id: 5, name: '4Kモニター', price: 78800, category: '電子機器' },
  { id: 6, name: 'エルゴノミクスマウス', price: 8800, category: 'アクセサリ' },
];

export default function Home() {
  const { theme, toggleTheme, searchQuery } = useApp();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (searchQuery) {
      setFilteredProducts(
        products.filter(p =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    } else {
      setFilteredProducts(products);
    }
  }, [searchQuery]);

  if (!mounted) return null;

  return (
    <div style={{
      minHeight: '100vh',
      background: theme === 'light'
        ? 'linear-gradient(to bottom, #f5f5f5, #e0e0e0)'
        : 'linear-gradient(to bottom, #1a1a1a, #2d2d2d)',
      transition: 'background 0.5s ease'
    }}>
      <Cart />

      <header style={{
        background: theme === 'light'
          ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          : 'linear-gradient(135deg, #434343 0%, #000000 100%)',
        color: 'white',
        padding: '2rem 0',
        transition: 'background 0.5s ease'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
              ⚛️ Next.js フル機能デモ
            </h1>
            <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>
              useState、useEffect、useContext、複数のClient Components
            </p>
          </div>
          <button
            onClick={toggleTheme}
            style={{
              padding: '0.75rem 1.5rem',
              background: 'rgba(255,255,255,0.2)',
              color: 'white',
              border: '2px solid white',
              borderRadius: '50px',
              fontSize: '1rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            {theme === 'light' ? '🌙 ダークモード' : '☀️ ライトモード'}
          </button>
        </div>
      </header>

      <main style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem'
      }}>
        <div style={{ marginBottom: '2rem' }}>
          <SearchBar />
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            color: theme === 'light' ? '#666' : '#ccc'
          }}>
            検索結果が見つかりませんでした
          </div>
        )}

        <div style={{
          marginTop: '3rem',
          padding: '2rem',
          background: theme === 'light' ? 'white' : '#333',
          color: theme === 'light' ? '#333' : 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#667eea', marginBottom: '1rem' }}>
            使用しているNext.js機能
          </h2>
          <ul style={{ lineHeight: '2' }}>
            <li>✅ useContext (グローバル状態管理)</li>
            <li>✅ useState (複数のローカル状態)</li>
            <li>✅ useEffect (副作用、データフィルタリング)</li>
            <li>✅ 複数のClient Components (SearchBar, ProductCard, Cart)</li>
            <li>✅ イベントハンドラ (onClick, onChange, onMouseEnter/Leave)</li>
            <li>✅ 条件付きレンダリング</li>
            <li>✅ リストレンダリング (.map)</li>
            <li>✅ CSS in JS (インラインスタイル + 動的スタイル)</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
