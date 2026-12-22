import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
export const metadata: Metadata = { title: { default: 'Ashritha Supermarket | Everyday goodness, close to home', template: '%s | Ashritha Supermarket' }, description: 'Discover Ashritha Supermarket, part of Ashritha Group. Explore our departments, in-store experience and sample store directory.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>; }
