'use client';

import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const { cart, theme } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    // 仮の価格計算
    setTotal(cart.length * 10000);
  }, [cart]);

  return (
    <div style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 100 }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          background: '#667eea',
          color: 'white',
          padding: '1rem 1.5rem',
          borderRadius: '50px',
          border: 'none',
          fontSize: '1rem',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}
      >
        🛒 カート ({cart.length})
      </button>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          right: 0,
          marginTop: '0.5rem',
          background: theme === 'light' ? 'white' : '#333',
          color: theme === 'light' ? '#333' : 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          minWidth: '300px'
        }}>
          <h3 style={{ marginBottom: '1rem' }}>カートの中身</h3>
          {cart.length === 0 ? (
            <p>カートは空です</p>
          ) : (
            <>
              <div style={{ marginBottom: '1rem' }}>
                {cart.map((id, index) => (
                  <div key={index} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
                    商品 #{id}
                  </div>
                ))}
              </div>
              <div style={{ fontWeight: 'bold', fontSize: '1.2rem', paddingTop: '1rem', borderTop: '2px solid #667eea' }}>
                合計: ¥{total.toLocaleString()}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
