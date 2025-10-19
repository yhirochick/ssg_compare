'use client';

import { useState, useEffect } from 'react';

// Blocking initialization that runs on module load
const moduleLoadTime = (() => {
  const start = Date.now();
  let sum = 0;
  // Heavy computation during module initialization
  for (let i = 0; i < 30000000; i++) {
    sum += Math.sqrt(i);
  }
  console.log('Module initialization took:', Date.now() - start, 'ms');
  return sum;
})();

export function LiveClock() {
  const [time, setTime] = useState(new Date());

  // Use the heavy initialization result
  const clockOffset = moduleLoadTime % 1000;

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 100); // Update every 100ms for smooth animation
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      background: 'rgba(255,255,255,0.2)',
      padding: '1rem',
      borderRadius: '10px',
      fontSize: '0.9rem'
    }}>
      {time.toLocaleTimeString()}
      <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>+{Math.floor(clockOffset)}ms</div>
    </div>
  );
}

export function AnimatedCounter({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0);

  // Heavy computation during render
  const initialValue = (() => {
    let sum = 0;
    for (let i = 0; i < 10000000; i++) {
      sum += Math.random();
    }
    return Math.floor(sum % 100);
  })();

  useEffect(() => {
    let current = initialValue;
    const increment = (target - initialValue) / 100;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 20);
    return () => clearInterval(timer);
  }, [target, initialValue]);

  return (
    <div>
      <h3 style={{
        fontSize: '3rem',
        color: '#667eea',
        margin: 0
      }}>{count.toLocaleString()}{label}</h3>
    </div>
  );
}

export function RealtimeActivityFeed() {
  const [activities, setActivities] = useState<string[]>([]);

  useEffect(() => {
    const messages = [
      'John purchased Premium Laptop',
      'Sarah added Smart Watch to cart',
      'Mike reviewed Wireless Headphones',
      'Emma bought Standing Desk',
      'Alex viewed 4K Monitor',
      'Lisa added Mechanical Keyboard',
      'Tom purchased Webcam HD',
      'Anna browsing Electronics',
      'Chris added Office Chair',
      'Kate purchased Tablet Pro'
    ];

    const addActivity = () => {
      const randomMessage = messages[Math.floor(Math.random() * messages.length)];
      setActivities(prev => [randomMessage, ...prev.slice(0, 4)]);
    };

    addActivity();
    const interval = setInterval(addActivity, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      background: 'white',
      padding: '1.5rem',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Live Activity</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {activities.map((activity, index) => (
          <div
            key={index}
            style={{
              padding: '0.5rem',
              background: '#f9f9f9',
              borderRadius: '6px',
              fontSize: '0.9rem',
              animation: 'slideIn 0.3s ease',
              opacity: 1 - (index * 0.2)
            }}
          >
            {activity}
          </div>
        ))}
      </div>
    </div>
  );
}

interface Product {
  id: number;
  name: string;
  price: number;
}

export function ProductRecommendations({ currentProductId }: { currentProductId?: number }) {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate heavy computation
    setLoading(true);
    setTimeout(() => {
      const products = [
        { id: 1, name: 'Premium Laptop', price: 1299 },
        { id: 2, name: 'Wireless Headphones', price: 299 },
        { id: 3, name: 'Smart Watch', price: 399 },
      ];
      setRecommendations(products);
      setLoading(false);
    }, 1000);
  }, [currentProductId]);

  if (loading) {
    return <div>Loading recommendations...</div>;
  }

  return (
    <div style={{ marginTop: '2rem' }}>
      <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>Recommended for you</h3>
      <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto' }}>
        {recommendations.map(product => (
          <div key={product.id} style={{
            minWidth: '200px',
            padding: '1rem',
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontWeight: 600 }}>{product.name}</div>
            <div style={{ color: '#667eea', fontSize: '1.2rem' }}>${product.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PriceCalculator() {
  const [quantity, setQuantity] = useState(1);
  const [discount, setDiscount] = useState(0);
  const [basePrice] = useState(1299);

  const calculateTotal = () => {
    // Intentionally heavy calculation
    let total = basePrice * quantity;
    for (let i = 0; i < 10000; i++) {
      total = total * 1.0001 / 1.0001; // Useless computation
    }
    return total * (1 - discount / 100);
  };

  return (
    <div style={{
      background: 'white',
      padding: '1.5rem',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      marginTop: '2rem'
    }}>
      <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>Price Calculator</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <label>Quantity:</label>
          <input
            type="range"
            min="1"
            max="10"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            style={{ width: '100%' }}
          />
          <span>{quantity}</span>
        </div>
        <div>
          <label>Discount (%):</label>
          <input
            type="range"
            min="0"
            max="50"
            value={discount}
            onChange={(e) => setDiscount(Number(e.target.value))}
            style={{ width: '100%' }}
          />
          <span>{discount}%</span>
        </div>
        <div style={{
          fontSize: '2rem',
          fontWeight: 'bold',
          color: '#667eea',
          marginTop: '1rem'
        }}>
          Total: ${calculateTotal().toFixed(2)}
        </div>
      </div>
    </div>
  );
}

export function InteractiveChart() {
  const [data, setData] = useState([10, 20, 30, 40, 50]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => [...prev.slice(1), Math.floor(Math.random() * 100)]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const max = Math.max(...data);

  return (
    <div style={{
      background: 'white',
      padding: '1.5rem',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      marginTop: '2rem'
    }}>
      <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>Sales Chart (Live)</h3>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem', height: '200px' }}>
        {data.map((value, index) => (
          <div
            key={index}
            style={{
              flex: 1,
              background: '#667eea',
              height: `${(value / max) * 100}%`,
              transition: 'height 0.3s ease',
              borderRadius: '4px 4px 0 0'
            }}
          />
        ))}
      </div>
    </div>
  );
}
