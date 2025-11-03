export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ borderLeft: '4px solid #f0f0f0', paddingLeft: 16 }}>
      <h2>Contacto — layout anidado</h2>
      {children}
    </div>
  );
}