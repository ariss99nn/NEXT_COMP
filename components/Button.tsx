'use client';
import React from 'react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' };

export default function Button({ children, variant = 'primary', ...rest }: Props) {
  const base = {
    padding: '8px 12px',
    borderRadius: 8,
    border: 'none',
    cursor: 'pointer',
  } as React.CSSProperties;

  const styles: Record<string, React.CSSProperties> = {
    primary: { ...base, background: '#0b5fff', color: 'white' },
    ghost: { ...base, background: 'transparent', border: '1px solid #ddd' },
  };

  return (
    <button style={styles[variant]} {...rest}>
      {children}
    </button>
  );
}