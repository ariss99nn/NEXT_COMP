'use client'; // los errores se manejan del lado del cliente
import { useEffect } from 'react';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error('Error global:', error);
  }, [error]);

  return (
    <div
      style={{
        padding: 40,
        textAlign: 'center',
        color: '#842029',
      }}
    >
      <h2>¡Ups! Algo salió mal 😢</h2>
      <p>{error.message}</p>
      <button
        onClick={() => reset()}
        style={{
          marginTop: 12,
          padding: '8px 16px',
          background: '#0070f3',
          color: 'white',
          border: 'none',
          borderRadius: 6,
          cursor: 'pointer',
        }}
      >
        Reintentar
      </button>
    </div>
  );
}