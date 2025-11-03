'use client';
import { useEffect } from 'react';

export default function ContactError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div>
      <h3>Error en Contact</h3>
      <p>{error?.message}</p>
      <button onClick={() => reset()}>Reintentar</button>
    </div>
  );
}