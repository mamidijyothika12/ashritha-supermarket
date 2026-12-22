import Link from 'next/link';
export default function NotFound(){return <section className="not-found"><span className="eyebrow">404 / WRONG TURN</span><h1>Looks like this<br/><em>aisle is empty.</em></h1><p>We couldn't find the page you were looking for.</p><Link href="/" className="button button-green">Back to home ↗</Link></section>;}
