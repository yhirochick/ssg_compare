'use client';

import { useState, useEffect } from 'react';

// 2️⃣ レンダリング時の処理（50,000,000回ループ）
const performHeavyInitialization = () => {
  const start = Date.now();
  let result = 0;
  for (let i = 0; i < 50000000; i++) {
    result += Math.sqrt(i);
  }
  const time = Date.now() - start;
  console.log('レンダリング処理:', time, 'ms');
  return { result, time };
};

// 3️⃣ AnimatedCounter（10,000,000回ループ）
function AnimatedCounter({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0);
  const [initTime, setInitTime] = useState(0);

  useEffect(() => {
    // 重い初期化
    const initStart = Date.now();
    let sum = 0;
    for (let i = 0; i < 10000000; i++) {
      sum += Math.random();
    }
    const time = Date.now() - initStart;
    setInitTime(time);
    const initialValue = Math.floor(sum % 100);
    console.log(`${label} 初期化:`, time, 'ms');

    // カウントアップアニメーション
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
  }, [target, label]);

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '2rem', color: '#667eea', fontWeight: 'bold' }}>
        {count.toLocaleString()}
      </div>
      <div style={{ fontSize: '0.9rem', color: '#666' }}>目標: {target.toLocaleString()}</div>
      <div style={{ color: '#666', fontSize: '0.9rem' }}>
        {initTime > 0 ? `初期化: ${initTime}ms` : '-'}
      </div>
    </div>
  );
}

// 4️⃣ 価格計算機（10,000回ループ）
function PriceCalculator() {
  const [quantity, setQuantity] = useState(1);
  const [discount, setDiscount] = useState(0);
  const [calcTime, setCalcTime] = useState(0);
  const [total, setTotal] = useState(149800);
  const basePrice = 149800;

  useEffect(() => {
    const calcStart = Date.now();
    let result = basePrice * quantity;
    // 意図的に重い計算
    for (let i = 0; i < 10000; i++) {
      result = result * 1.0001 / 1.0001; // 無駄な計算
    }
    result = result * (1 - discount / 100);
    const time = Date.now() - calcStart;
    setCalcTime(time);
    setTotal(Math.floor(result));
    console.log('価格計算:', time, 'ms');
  }, [quantity, discount]);

  return (
    <div style={{
      background: '#e8f0fe',
      padding: '1rem',
      borderRadius: '8px',
      marginTop: '0.5rem'
    }}>
      <div>
        <label>数量: {quantity}</label>
        <input
          type="range"
          min="1"
          max="10"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          style={{ width: '100%', margin: '0.5rem 0' }}
        />
      </div>
      <div>
        <label>割引 (%): {discount}</label>
        <input
          type="range"
          min="0"
          max="50"
          value={discount}
          onChange={(e) => setDiscount(Number(e.target.value))}
          style={{ width: '100%', margin: '0.5rem 0' }}
        />
      </div>
      <div style={{
        fontSize: '1.2rem',
        fontWeight: 'bold',
        color: '#333',
        marginTop: '1rem'
      }}>
        合計: ¥{total.toLocaleString()}
      </div>
      <div style={{ color: '#666', fontSize: '0.9rem' }}>
        最後の計算時間: {calcTime}ms
      </div>
    </div>
  );
}

export default function Home() {
  // 2️⃣ レンダリング時の処理（50,000,000回ループ）
  const { result: renderResult, time: renderTime } = performHeavyInitialization();

  // 1️⃣ モジュール初期化（30,000,000回ループ）
  const [moduleResult, setModuleResult] = useState<number>(0);
  const [moduleTime, setModuleTime] = useState<number>(0);

  useEffect(() => {
    const start = Date.now();
    let sum = 0;
    for (let i = 0; i < 30000000; i++) {
      sum += Math.sqrt(i);
    }
    const time = Date.now() - start;
    setModuleResult(sum);
    setModuleTime(time);
    console.log('モジュール初期化:', time, 'ms');
  }, []);

  return (
    <div style={{
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif',
      lineHeight: 1.6,
      color: '#333',
      background: '#f5f5f5',
      padding: '2rem'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ color: '#667eea', marginBottom: '1rem' }}>Next.js SSG - 重い処理テスト</h1>
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          全てのJavaScriptはReactコンポーネントとしてバンドルされます（118KB）
        </p>

        <div style={{
          background: '#f9f9f9',
          padding: '1.5rem',
          margin: '1rem 0',
          borderRadius: '8px',
          borderLeft: '4px solid #667eea'
        }}>
          <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>
            1️⃣ モジュール初期化（30,000,000回ループ）
          </h3>
          <p>ページロード時に1回実行される重い処理</p>
          <div style={{
            fontSize: '1.2rem',
            fontWeight: 'bold',
            color: '#333',
            marginTop: '0.5rem'
          }}>
            結果: {moduleResult > 0 ? moduleResult.toFixed(2) : '計算中...'}
          </div>
          <div style={{ color: '#666', fontSize: '0.9rem' }}>
            実行時間: {moduleTime > 0 ? `${moduleTime}ms` : '-'}
          </div>
        </div>

        <div style={{
          background: '#f9f9f9',
          padding: '1.5rem',
          margin: '1rem 0',
          borderRadius: '8px',
          borderLeft: '4px solid #667eea'
        }}>
          <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>
            2️⃣ レンダリング時の処理（50,000,000回ループ）
          </h3>
          <p>レンダリング中に実行される重い処理</p>
          <div style={{
            fontSize: '1.2rem',
            fontWeight: 'bold',
            color: '#333',
            marginTop: '0.5rem'
          }}>
            結果: {renderResult.toFixed(2)}
          </div>
          <div style={{ color: '#666', fontSize: '0.9rem' }}>
            実行時間: {renderTime}ms
          </div>
        </div>

        <div style={{
          background: '#f9f9f9',
          padding: '1.5rem',
          margin: '1rem 0',
          borderRadius: '8px',
          borderLeft: '4px solid #667eea'
        }}>
          <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>
            3️⃣ AnimatedCounter（10,000,000回ループ x 3個）
          </h3>
          <p>各カウンターの初期化時に10,000,000回のループを実行</p>
          <div style={{
            background: '#e8f0fe',
            padding: '1rem',
            borderRadius: '8px',
            marginTop: '0.5rem'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1rem'
            }}>
              <AnimatedCounter target={10000} label="Counter 1" />
              <AnimatedCounter target={500} label="Counter 2" />
              <AnimatedCounter target={99} label="Counter 3" />
            </div>
          </div>
        </div>

        <div style={{
          background: '#f9f9f9',
          padding: '1.5rem',
          margin: '1rem 0',
          borderRadius: '8px',
          borderLeft: '4px solid #667eea'
        }}>
          <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>
            4️⃣ 価格計算機（10,000回ループ）
          </h3>
          <p>スライダーを動かすたびに10,000回のループを実行</p>
          <PriceCalculator />
        </div>

        <div style={{
          marginTop: '2rem',
          padding: '1rem',
          background: '#fff3cd',
          borderRadius: '8px'
        }}>
          <strong>📊 パフォーマンス情報</strong>
          <div style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
            <div>ビルドサイズ: 6.2MB</div>
            <div>JavaScript: 118KB（Reactランタイム含む）</div>
            <div>CSS: 14KB</div>
          </div>
        </div>
      </div>
    </div>
  );
}
