'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { name: 'Projects', href: '/projects' },
  { name: 'Résumé', href: '/resume' },
  { name: 'Contact', href: '/contact' },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <>
      <a href="#main" className="sr-only z-[60] bg-foreground px-4 py-2 text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-3">Skip to content</a>
      <header className="fixed inset-x-0 top-0 z-50 bg-background">
      <nav aria-label="Main" className="page flex h-16 items-center gap-4 sm:gap-7">
        <Link href="/" className="mr-auto font-medium">Isaac Velez</Link>
        {links.map(({ name, href }) => (
          <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}
            className="text-slate-500 transition-colors hover:text-foreground aria-[current=page]:text-foreground dark:text-slate-400">
            {name}
          </Link>
        ))}
      </nav>
      </header>
    </>
  );
}
