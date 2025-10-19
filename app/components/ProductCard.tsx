'use client';

import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

export default function ProductCard({ product }: { product: Product }) {
  const { cart, addToCart, removeFromCart, theme } = useApp();
  const [isHovered, setIsHovered] = useState(false);
  const [viewCount, setViewCount] = useState(0);
  const [isInCart, setIsInCart] = useState(false);

  useEffect(() => {
    setViewCount(prev => prev + 1);
  }, []);

  useEffect(() => {
    setIsInCart(cart.includes(product.id));
  }, [cart, product.id]);

  const handleAddToCart = () => {
    if (isInCart) {
      removeFromCart(product.id);
    } else {
      addToCart(product.id);
    }
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: theme === 'light' ? 'white' : '#333',
        color: theme === 'light' ? '#333' : 'white',
        padding: '1.5rem',
        borderRadius: '12px',
        boxShadow: isHovered ? '0 8px 16px rgba(0,0,0,0.2)' : '0 2px 8px rgba(0,0,0,0.1)',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
        transition: 'all 0.3s ease',
        cursor: 'pointer'
      }}
    >
      <div style={{
        width: '100%',
        height: '150px',
        background: `linear-gradient(135deg, ${theme === 'light' ? '#667eea' : '#764ba2'} 0%, ${theme === 'light' ? '#764ba2' : '#667eea'} 100%)`,
        borderRadius: '8px',
        marginBottom: '1rem'
      }} />
      <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{product.name}</h3>
      <p style={{ color: theme === 'light' ? '#666' : '#ccc', marginBottom: '0.5rem' }}>
        {product.category}
      </p>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea', marginBottom: '1rem' }}>
        ¥{product.price.toLocaleString()}
      </div>
      <button
        onClick={handleAddToCart}
        style={{
          width: '100%',
          padding: '0.75rem',
          background: isInCart ? '#ef4444' : '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '1rem',
          cursor: 'pointer',
          transition: 'background 0.3s ease'
        }}
      >
        {isInCart ? 'カートから削除' : 'カートに追加'}
      </button>
      <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', opacity: 0.6 }}>
        表示回数: {viewCount}
      </div>
    </div>
  );
}
