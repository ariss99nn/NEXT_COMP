import React from 'react';

export default function Card({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <article style={{ border: '1px solid #eee', padding: 16, borderRadius: 8, boxShadow: '0 1px 2px rgba(0,0,0,0.03)' }}>
      <h3 style={{ margin: '0 0 8px 0' }}>{title}</h3>
      <div>{children}</div>
    </article>
  );
}