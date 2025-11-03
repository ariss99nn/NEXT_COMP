'use client';
import { useState } from 'react';

export default function InputField({ label }: { label: string }) {
  const [value, setValue] = useState('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <label style={{ fontWeight: 500 }}>{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{
          padding: 8,
          borderRadius: 6,
          border: '1px solid #ccc',
          outline: 'none',
        }}
      />
      <small style={{ color: '#666' }}>Actual: {value}</small>
    </div>
  );
}