'use client';

import { useState, useEffect } from 'react';
import { LiveClock, AnimatedCounter, RealtimeActivityFeed, ProductRecommendations, PriceCalculator, InteractiveChart } from './components/HeavyComponent';

const products = [
  { id: 1, name: 'プレミアムノートPC', price: 149800, category: '電子機器', image: 'https://picsum.photos/seed/laptop/400/300' },
  { id: 2, name: 'ワイヤレスヘッドホン', price: 32800, category: '電子機器', image: 'https://picsum.photos/seed/headphones/400/300' },
  { id: 3, name: 'スマートウォッチ', price: 42800, category: 'ウェアラブル', image: 'https://picsum.photos/seed/watch/400/300' },
  { id: 4, name: 'メカニカルキーボード', price: 17800, category: 'アクセサリ', image: 'https://picsum.photos/seed/keyboard/400/300' },
  { id: 5, name: '4Kモニター', price: 78800, category: '電子機器', image: 'https://picsum.photos/seed/monitor/400/300' },
  { id: 6, name: 'エルゴノミクスマウス', price: 8800, category: 'アクセサリ', image: 'https://picsum.photos/seed/mouse/400/300' },
  { id: 7, name: 'USB-Cハブ', price: 5800, category: 'アクセサリ', image: 'https://picsum.photos/seed/hub/400/300' },
  { id: 8, name: 'Webカメラ HD', price: 14800, category: '電子機器', image: 'https://picsum.photos/seed/webcam/400/300' },
  { id: 9, name: 'デスクライト', price: 6800, category: '家具', image: 'https://picsum.photos/seed/lamp/400/300' },
  { id: 10, name: 'オフィスチェア', price: 49800, category: '家具', image: 'https://picsum.photos/seed/chair/400/300' },
  { id: 11, name: 'スタンディングデスク', price: 88800, category: '家具', image: 'https://picsum.photos/seed/desk/400/300' },
  { id: 12, name: 'タブレット Pro', price: 98800, category: '電子機器', image: 'https://picsum.photos/seed/tablet/400/300' },
];

const testimonials = [
  { id: 1, name: '佐藤太郎', role: 'ソフトウェアエンジニア', content: 'これまで利用したテックストアの中で最高です。配送が早く、品質も素晴らしい！', rating: 5 },
  { id: 2, name: '田中花子', role: 'デザイナー', content: '素晴らしい製品と優れたカスタマーサービス。強くお勧めします！', rating: 5 },
  { id: 3, name: '鈴木一郎', role: 'プロダクトマネージャー', content: '製品の品質が期待を超えていました。また購入します！', rating: 5 },
  { id: 4, name: '山田次郎', role: '開発者', content: '素晴らしい品揃えと競争力のある価格。テック機器を買うならここです。', rating: 4 },
];

// 重い初期化処理（Astroと同じ）
const performHeavyInitialization = () => {
  let result = 0;
  for (let i = 0; i < 50000000; i++) {
    result += Math.sqrt(i);
  }
  return result;
};

export default function Home() {
  // レンダリング時の重い処理
  const heavyComputationResult = performHeavyInitialization();

  const [selectedCategory, setSelectedCategory] = useState('すべて');
  const [viewCount, setViewCount] = useState(0);
  const [cartItems, setCartItems] = useState<number[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [processedData, setProcessedData] = useState<number[]>([]);

  // 初期化処理
  useEffect(() => {
    setViewCount(1);
    console.log('Page view tracked');
    console.log('Heavy initialization result:', heavyComputationResult);
  }, [heavyComputationResult]);

  // 重いデータ処理
  useEffect(() => {
    const startTime = Date.now();
    const largeArray = Array.from({ length: 100000 }, (_, i) => i);
    const processed = largeArray.map(n => n * 2).filter(n => n % 3 === 0).slice(0, 1000);
    setProcessedData(processed);
    console.log('Data processing took:', Date.now() - startTime, 'ms');
  }, []);

  // 複数の状態更新
  useEffect(() => {
    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        setViewCount(prev => prev + 1);
      }, i * 100);
    }
  }, []);

  // スクロール監視
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // アナリティクス
  useEffect(() => {
    console.log('Category changed:', selectedCategory);
    console.log('Search query:', searchQuery);
  }, [selectedCategory, searchQuery]);

  // 商品フィルター
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'すべて' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ['すべて', ...Array.from(new Set(products.map(p => p.category)))];

  const addToCart = (productId: number) => {
    setCartItems(prev => [...prev, productId]);
    console.log('Added to cart:', productId);
  };

  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif' }}>
      <header style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '2rem 0',
        boxShadow: isScrolled ? '0 4px 20px rgba(0,0,0,0.2)' : '0 2px 10px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        transition: 'box-shadow 0.3s ease'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h1 style={{
                fontSize: '2.5rem',
                margin: 0
              }}>テックストア</h1>
              <p style={{
                fontSize: '1.2rem',
                opacity: 0.9,
                margin: '0.5rem 0'
              }}>開発者とデザイナーのための高品質製品</p>
              <span style={{
                display: 'inline-block',
                background: 'rgba(255,255,255,0.2)',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                fontSize: '0.9rem',
                marginTop: '0.5rem'
              }}>Next.js SSGで構築</span>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <LiveClock />
              <div style={{
                background: 'rgba(255,255,255,0.2)',
                padding: '1rem',
                borderRadius: '10px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{cartItems.length}</div>
                <div style={{ fontSize: '0.9rem' }}>カート</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section style={{
        background: 'white',
        padding: '3rem 0',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px'
        }}>
          <h2 style={{
            fontSize: '2rem',
            marginBottom: '1rem',
            color: '#667eea'
          }}>Reactハイドレーション + クライアントサイドJavaScript</h2>
          <p style={{
            fontSize: '1.1rem',
            color: '#666',
            maxWidth: '600px',
            margin: '0 auto 1rem'
          }}>
            このページはNext.jsで構築されています。React hooks (useState, useEffect) を使用します。
            Networkタブでバンドルサイズの違いを確認してください！
          </p>
          <div style={{
            display: 'inline-block',
            background: '#f0f0f0',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            fontSize: '0.9rem',
            color: '#666'
          }}>
            ページビュー: {viewCount} | カート: {cartItems.length} 点
          </div>
        </div>
      </section>

      <section style={{
        background: 'white',
        padding: '3rem 0',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem'
        }}>
          <div>
            <AnimatedCounter target={10000} label="+" />
            <p style={{ fontSize: '1.1rem', color: '#666', marginTop: '0.5rem' }}>満足したお客様</p>
          </div>
          <div>
            <AnimatedCounter target={500} label="+" />
            <p style={{ fontSize: '1.1rem', color: '#666', marginTop: '0.5rem' }}>商品数</p>
          </div>
          <div>
            <AnimatedCounter target={99} label="%" />
            <p style={{ fontSize: '1.1rem', color: '#666', marginTop: '0.5rem' }}>満足度</p>
          </div>
          <div>
            <h3 style={{ fontSize: '3rem', color: '#667eea', margin: 0 }}>24/7</h3>
            <p style={{ fontSize: '1.1rem', color: '#666', marginTop: '0.5rem' }}>サポート</p>
          </div>
        </div>
      </section>

      <section style={{ padding: '3rem 0', background: '#f5f5f5' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center', color: '#333' }}>おすすめ商品</h2>

          <div style={{ marginBottom: '2rem' }}>
            <input
              type="text"
              placeholder="商品を検索..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '1rem',
                fontSize: '1rem',
                borderRadius: '8px',
                border: '2px solid #ddd',
                marginBottom: '1rem'
              }}
            />
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: selectedCategory === cat ? '#667eea' : 'white',
                    color: selectedCategory === cat ? 'white' : '#667eea',
                    border: '2px solid #667eea',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: 600,
                    transition: 'all 0.3s ease'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2rem',
            marginBottom: '3rem'
          }}>
            {filteredProducts.map(product => (
              <div
                key={product.id}
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: hoveredProduct === product.id ? '0 8px 16px rgba(0,0,0,0.15)' : '0 4px 6px rgba(0,0,0,0.1)',
                  transform: hoveredProduct === product.id ? 'translateY(-5px)' : 'translateY(0)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover'
                  }}
                  loading="lazy"
                />
                <div style={{ padding: '1.5rem' }}>
                  <div style={{
                    fontSize: '0.875rem',
                    color: '#667eea',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>{product.category}</div>
                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    margin: '0.5rem 0',
                    color: '#333'
                  }}>{product.name}</h3>
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: '#667eea',
                    marginBottom: '1rem'
                  }}>¥{product.price.toLocaleString()}</div>
                  <button
                    onClick={() => addToCart(product.id)}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      background: cartItems.includes(product.id) ? '#48bb78' : '#667eea',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: 600,
                      fontSize: '1rem',
                      transition: 'background 0.3s ease'
                    }}
                  >
                    {cartItems.includes(product.id) ? '✓ 追加済み' : 'カートに追加'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '3rem',
              fontSize: '1.2rem',
              color: '#666'
            }}>
              条件に一致する商品が見つかりません。
            </div>
          )}
        </div>
      </section>

      <section style={{
        background: '#f5f5f5',
        padding: '3rem 0'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px'
        }}>
          <h2 style={{
            fontSize: '2rem',
            marginBottom: '2rem',
            textAlign: 'center',
            color: '#333'
          }}>リアルタイム機能（重いJavaScript）</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            <RealtimeActivityFeed />
            <div>
              <InteractiveChart />
              <PriceCalculator />
            </div>
          </div>
          <ProductRecommendations />
        </div>
      </section>

      <section style={{
        background: 'white',
        padding: '3rem 0'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px'
        }}>
          <h2 style={{
            fontSize: '2rem',
            marginBottom: '2rem',
            textAlign: 'center',
            color: '#333'
          }}>お客様の声</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            {testimonials.map(testimonial => (
              <div key={testimonial.id} style={{
                background: '#f9f9f9',
                padding: '2rem',
                borderRadius: '12px',
                borderLeft: '4px solid #667eea'
              }}>
                <div style={{
                  fontStyle: 'italic',
                  marginBottom: '1rem',
                  color: '#555'
                }}>「{testimonial.content}」</div>
                <div style={{
                  fontWeight: 600,
                  color: '#333'
                }}>{testimonial.name}</div>
                <div style={{
                  fontSize: '0.875rem',
                  color: '#666'
                }}>{testimonial.role}</div>
                <div style={{
                  color: '#ffc107',
                  marginTop: '0.5rem'
                }}>{'★'.repeat(testimonial.rating)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer style={{
        background: '#333',
        color: 'white',
        padding: '2rem 0',
        textAlign: 'center',
        marginTop: '3rem'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px'
        }}>
          <p>&copy; 2025 テックストア. SSGパフォーマンス比較のためNext.jsで構築</p>
          <p style={{ marginTop: '0.5rem', opacity: 0.8 }}>
            Networkタブを確認: React + Next.js JavaScript読み込み！
            複数のコンポーネント、useState、useEffect、インターバル、重い計算処理を含みます。
          </p>
          <p style={{ marginTop: '0.5rem', opacity: 0.6, fontSize: '0.85rem' }}>
            重い初期化: {heavyComputationResult.toFixed(0)} |
            処理済みアイテム: {processedData.length} |
            ビュー数: {viewCount}
          </p>
        </div>
      </footer>
    </div>
  );
}
