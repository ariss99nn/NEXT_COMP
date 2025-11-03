'use client';
import { useState } from 'react';
import Button from './Button';

export default function AlertBox({ message }: { message: string }) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div style={{ border: '1px solid #f5c6cb', background: '#f8d7da', padding: 12, borderRadius: 6, color: '#721c24' }}>
      <p>{message}</p>
      <Button variant="secondary" onClick={() => setVisible(false)}>Cerrar</Button>
    </div>
  );
}