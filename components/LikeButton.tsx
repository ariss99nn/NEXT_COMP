'use client';
import { useState } from 'react';

export default function LikeButton({ initial = 0 }: { initial?: number }) {
  const [count, setCount] = useState(initial);
  return <button onClick={() => setCount(c => c + 1)}>❤️ {count}</button>;
}