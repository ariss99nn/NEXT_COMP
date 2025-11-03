import Card from '../../components/Card';

async function fetchContact() {
  // simula espera para activar loading.tsx
  await new Promise((r) => setTimeout(r, 800));
  // podrías lanzar un error para probar error.tsx: throw new Error('Fallo de prueba');
  return { email: 'hola@ejemplo.com', phone: '+57 300 000 0000' };
}

export default async function ContactPage() {
  const data = await fetchContact();

  return (
    <section>
      <h1>Contact</h1>
      <Card title="Datos">
        <p>Email: {data.email}</p>
        <p>Tel: {data.phone}</p>
      </Card>
    </section>
  );
}