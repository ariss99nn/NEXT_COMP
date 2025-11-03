import Image from "next/image";
import Card from '../components/Card';
import Button from '../components/Button';

export default function Home() {
  return (
    <section style={{ display: 'grid', gap: 16 }}>
      <h1>Home</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card title="Tarjeta A">
          <p>Contenido estático renderizado en servidor.</p>
        </Card>
        <Card title="Tarjeta B">
          <p>Otra card. Dentro puedes incluir Client Components si necesitas interactividad.</p>
        </Card>
      </div>
      <div>
        <Button onClick={() => alert('Botón en cliente dentro de página server')}>Click me</Button>
      </div>
    </section>
  );
}
//el botón funciona porque es un Client Component (usa use client) y Next inyecta el JS necesario.