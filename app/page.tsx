'use client';

import { useState, useEffect } from 'react';
import { LiveClock, AnimatedCounter, RealtimeActivityFeed, ProductRecommendations, PriceCalculator, InteractiveChart } from './components/HeavyComponent';

const products = [
  { id: 1, name: 'Premium Laptop', price: 1299, category: 'Electronics', image: 'https://picsum.photos/seed/laptop/400/300' },
  { id: 2, name: 'Wireless Headphones', price: 299, category: 'Electronics', image: 'https://picsum.photos/seed/headphones/400/300' },
  { id: 3, name: 'Smart Watch', price: 399, category: 'Wearables', image: 'https://picsum.photos/seed/watch/400/300' },
  { id: 4, name: 'Mechanical Keyboard', price: 159, category: 'Accessories', image: 'https://picsum.photos/seed/keyboard/400/300' },
  { id: 5, name: '4K Monitor', price: 699, category: 'Electronics', image: 'https://picsum.photos/seed/monitor/400/300' },
  { id: 6, name: 'Ergonomic Mouse', price: 79, category: 'Accessories', image: 'https://picsum.photos/seed/mouse/400/300' },
  { id: 7, name: 'USB-C Hub', price: 49, category: 'Accessories', image: 'https://picsum.photos/seed/hub/400/300' },
  { id: 8, name: 'Webcam HD', price: 129, category: 'Electronics', image: 'https://picsum.photos/seed/webcam/400/300' },
  { id: 9, name: 'Desk Lamp', price: 59, category: 'Furniture', image: 'https://picsum.photos/seed/lamp/400/300' },
  { id: 10, name: 'Office Chair', price: 449, category: 'Furniture', image: 'https://picsum.photos/seed/chair/400/300' },
  { id: 11, name: 'Standing Desk', price: 799, category: 'Furniture', image: 'https://picsum.photos/seed/desk/400/300' },
  { id: 12, name: 'Tablet Pro', price: 899, category: 'Electronics', image: 'https://picsum.photos/seed/tablet/400/300' },
];

const testimonials = [
  { id: 1, name: 'Sarah Johnson', role: 'Software Engineer', content: 'This is the best tech store I have ever used. Fast shipping and great quality!', rating: 5 },
  { id: 2, name: 'Michael Chen', role: 'Designer', content: 'Amazing products and excellent customer service. Highly recommended!', rating: 5 },
  { id: 3, name: 'Emily Rodriguez', role: 'Product Manager', content: 'The quality of products exceeded my expectations. Will definitely buy again!', rating: 5 },
  { id: 4, name: 'David Kim', role: 'Developer', content: 'Great selection and competitive prices. My go-to store for tech gear.', rating: 4 },
];

// Heavy computation that blocks initial render
const performHeavyInitialization = () => {
  let result = 0;
  // Simulate expensive computation during initial render
  for (let i = 0; i < 50000000; i++) {
    result += Math.sqrt(i);
  }
  return result;
};

export default function Home() {
  // This runs during every render, blocking the UI
  const heavyComputationResult = performHeavyInitialization();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewCount, setViewCount] = useState(0);
  const [cartItems, setCartItems] = useState<number[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [processedData, setProcessedData] = useState<number[]>([]);

  // Simulate complex client-side calculations
  useEffect(() => {
    setViewCount(1);
    console.log('Page view tracked');
    console.log('Heavy initialization result:', heavyComputationResult);
  }, [heavyComputationResult]);

  // Heavy data processing on mount
  useEffect(() => {
    const startTime = Date.now();
    const largeArray = Array.from({ length: 100000 }, (_, i) => i);
    const processed = largeArray.map(n => n * 2).filter(n => n % 3 === 0).slice(0, 1000);
    setProcessedData(processed);
    console.log('Data processing took:', Date.now() - startTime, 'ms');
  }, []);

  // Multiple state updates on mount
  useEffect(() => {
    // Force multiple re-renders
    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        setViewCount(prev => prev + 1);
      }, i * 100);
    }
  }, []);

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Simulate analytics tracking
  useEffect(() => {
    console.log('Category changed:', selectedCategory);
    console.log('Search query:', searchQuery);
  }, [selectedCategory, searchQuery]);

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const addToCart = (productId: number) => {
    setCartItems(prev => [...prev, productId]);
    console.log('Added to cart:', productId);
  };

  return (
    <div>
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{
                fontSize: '2.5rem',
                marginBottom: '0.5rem',
                margin: 0
              }}>Tech Store</h1>
              <p style={{
                fontSize: '1.2rem',
                opacity: 0.9,
                margin: '0.5rem 0'
              }}>Premium quality products for developers and designers</p>
              <span style={{
                display: 'inline-block',
                background: 'rgba(255,255,255,0.2)',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                fontSize: '0.9rem',
                marginTop: '0.5rem'
              }}>Built with Next.js SSG</span>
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
                <div style={{ fontSize: '0.9rem' }}>Cart Items</div>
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
          }}>React Hydration with Client-Side JavaScript</h2>
          <p style={{
            fontSize: '1.1rem',
            color: '#666',
            maxWidth: '600px',
            margin: '0 auto 1rem'
          }}>
            This page uses React hooks (useState, useEffect) for interactivity.
            Check the Network tab to see the JavaScript bundle size difference.
          </p>
          <div style={{
            display: 'inline-block',
            background: '#f0f0f0',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            fontSize: '0.9rem',
            color: '#666'
          }}>
            Page views: {viewCount} | Cart: {cartItems.length} items
          </div>
        </div>
      </section>

      <section style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '2rem',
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
          gap: '2rem',
          width: '100%'
        }}>
          <div>
            <AnimatedCounter target={10000} label="+" />
            <p style={{
              fontSize: '1.1rem',
              color: '#666',
              margin: '0.5rem 0 0 0'
            }}>Happy Customers</p>
          </div>
          <div>
            <AnimatedCounter target={500} label="+" />
            <p style={{
              fontSize: '1.1rem',
              color: '#666',
              margin: '0.5rem 0 0 0'
            }}>Products</p>
          </div>
          <div>
            <AnimatedCounter target={99} label="%" />
            <p style={{
              fontSize: '1.1rem',
              color: '#666',
              margin: '0.5rem 0 0 0'
            }}>Satisfaction Rate</p>
          </div>
          <div>
            <h3 style={{
              fontSize: '3rem',
              color: '#667eea',
              marginBottom: '0.5rem',
              margin: 0
            }}>24/7</h3>
            <p style={{
              fontSize: '1.1rem',
              color: '#666',
              margin: '0.5rem 0 0 0'
            }}>Support</p>
          </div>
        </div>
      </section>

      <section style={{
        padding: '3rem 0',
        background: '#f5f5f5'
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
          }}>Featured Products</h2>

          <div style={{ marginBottom: '2rem' }}>
            <input
              type="text"
              placeholder="Search products..."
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
                  }}>${product.price}</div>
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
                    {cartItems.includes(product.id) ? '✓ Added' : 'Add to Cart'}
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
              No products found matching your criteria.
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
          }}>Real-time Features (Heavy JavaScript)</h2>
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
          }}>What Our Customers Say</h2>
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
                }}>&quot;{testimonial.content}&quot;</div>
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
          <p>&copy; 2025 Tech Store. Built with Next.js for SSG Performance Comparison.</p>
          <p style={{ marginTop: '0.5rem', opacity: 0.8 }}>
            Check Network tab: React + Next.js JavaScript loaded!
            Multiple components with useState, useEffect, intervals, and heavy computations.
          </p>
          <p style={{ marginTop: '0.5rem', opacity: 0.6, fontSize: '0.85rem' }}>
            Heavy initialization: {heavyComputationResult.toFixed(0)} |
            Processed items: {processedData.length} |
            View count: {viewCount}
          </p>
        </div>
      </footer>
    </div>
  );
}
