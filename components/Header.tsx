'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, MapPin } from 'lucide-react';
import { navLinks } from '@/lib/content';
export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="header-inner">
    <Link href="/" className="brand" aria-label="Ashritha Supermarket home"><span className="brand-mark">A</span><span><strong>ashritha</strong><small>SUPERMARKET · PART OF ASHRITHA GROUP</small></span></Link>
    <nav className="desktop-nav" aria-label="Primary navigation">{navLinks.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
    <Link href="/stores/" className="header-cta"><MapPin size={16}/> Find a store</Link>
    <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </div>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{navLinks.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}<Link className="mobile-store" href="/stores/" onClick={() => setOpen(false)}>Find a store <span>↗</span></Link></nav>}</header>;
}
