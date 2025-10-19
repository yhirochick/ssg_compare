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

export default function Home() {
  return (
    <div>
      <header style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '2rem 0',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px'
        }}>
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
            margin: '0 auto'
          }}>
            This page is built with Next.js and includes React runtime for hydration.
            Check the Network tab to see the JavaScript bundle size difference.
          </p>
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
            <h3 style={{
              fontSize: '3rem',
              color: '#667eea',
              marginBottom: '0.5rem',
              margin: 0
            }}>10k+</h3>
            <p style={{
              fontSize: '1.1rem',
              color: '#666',
              margin: '0.5rem 0 0 0'
            }}>Happy Customers</p>
          </div>
          <div>
            <h3 style={{
              fontSize: '3rem',
              color: '#667eea',
              marginBottom: '0.5rem',
              margin: 0
            }}>500+</h3>
            <p style={{
              fontSize: '1.1rem',
              color: '#666',
              margin: '0.5rem 0 0 0'
            }}>Products</p>
          </div>
          <div>
            <h3 style={{
              fontSize: '3rem',
              color: '#667eea',
              marginBottom: '0.5rem',
              margin: 0
            }}>99%</h3>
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
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2rem',
            marginBottom: '3rem'
          }}>
            {products.map(product => (
              <div key={product.id} style={{
                background: 'white',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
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
                    color: '#667eea'
                  }}>${product.price}</div>
                </div>
              </div>
            ))}
          </div>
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
                }}>"{testimonial.content}"</div>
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
          <p style={{ marginTop: '0.5rem', opacity: 0.8 }}>Check Network tab: React + Next.js JavaScript loaded!</p>
        </div>
      </footer>
    </div>
  );
}
