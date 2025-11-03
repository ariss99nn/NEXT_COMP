export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid #eee',
        padding: 16,
        marginTop: 32,
        textAlign: 'center',
        color: '#666',
        fontSize: 14,
      }}
    >
      <p>© {new Date().getFullYear()} Mi App Next.js — Creado con cariño y café ☕</p>
    </footer>
  );
}