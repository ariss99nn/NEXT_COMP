'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const path = usePathname();
  const linkClass = (href: string) => (path === href ? { fontWeight: '700' } : {});
  return (
    <nav style={{ display: 'flex', gap: 12, padding: 16, borderBottom: '1px solid #eee' }}>
      <Link href="/" style={linkClass('/')}>Home</Link>
      <Link href="/about" style={linkClass('/about')}>About</Link>
      <Link href="/contact" style={linkClass('/contact')}>Contact</Link>
    </nav>
  );
}