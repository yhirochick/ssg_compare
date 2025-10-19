'use client';

import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useApp();
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (searchQuery.length > 0) {
      // シミュレート: 検索候補を生成
      const allSuggestions = [
        'React', 'Next.js', 'Astro', 'Vue', 'Svelte',
        'TypeScript', 'JavaScript', 'Tailwind CSS'
      ];
      const filtered = allSuggestions.filter(s =>
        s.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="検索..."
        style={{
          width: '100%',
          padding: '0.75rem',
          border: '2px solid #667eea',
          borderRadius: '8px',
          fontSize: '1rem'
        }}
      />
      {showSuggestions && suggestions.length > 0 && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'white',
          border: '2px solid #667eea',
          borderTop: 'none',
          borderRadius: '0 0 8px 8px',
          maxHeight: '200px',
          overflowY: 'auto',
          zIndex: 10
        }}>
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              onClick={() => {
                setSearchQuery(suggestion);
                setShowSuggestions(false);
              }}
              style={{
                padding: '0.5rem 0.75rem',
                cursor: 'pointer',
                borderBottom: index < suggestions.length - 1 ? '1px solid #eee' : 'none'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#f0f0f0'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
            >
              {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
