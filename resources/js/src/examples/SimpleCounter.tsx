import React, { useState } from 'react';

/**
 * 💡 ベストプラクティス例: シンプルなカウンター
 *
 * 学習ポイント:
 * - 1つのコンポーネント = 1つの責任
 * - 状態管理はuseStateでシンプルに
 * - 型安全性を保つ
 * - 読みやすい関数名・変数名
 */

interface CounterProps {
  initialValue?: number;
  step?: number;
  maxValue?: number;
}

export const SimpleCounter: React.FC<CounterProps> = ({
  initialValue = 0,
  step = 1,
  maxValue = 10
}) => {
  const [count, setCount] = useState(initialValue);

  const increment = () => {
    if (count < maxValue) {
      setCount(count + step);
    }
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - step);
    }
  };

  const reset = () => {
    setCount(initialValue);
  };

  return (
    <div className="p-4 border rounded-md">
      <h3 className="text-lg font-semibold mb-4">シンプルカウンター</h3>

      <div className="text-center">
        <div className="text-3xl font-bold mb-4">{count}</div>

        <div className="space-x-2">
          <button
            onClick={decrement}
            disabled={count <= 0}
            className="px-4 py-2 bg-red-500 text-white rounded disabled:opacity-50"
          >
            -
          </button>

          <button
            onClick={reset}
            className="px-4 py-2 bg-gray-500 text-white rounded"
          >
            リセット
          </button>

          <button
            onClick={increment}
            disabled={count >= maxValue}
            className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
          >
            +
          </button>
        </div>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <p>現在値: {count}</p>
        <p>最大値: {maxValue}</p>
        <p>ステップ: {step}</p>
      </div>
    </div>
  );
};