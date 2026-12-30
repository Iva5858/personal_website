import Link from 'next/link';

const links = [
  { label: 'Projects', href: '/projects' },
  { label: 'Résumé', href: '/resume' },
  { label: 'Contact', href: '/contact' },
  { label: 'GitHub', href: 'https://github.com/Iva5858' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/isaac-velez' },
];

export default function Footer() {
  return (
    <footer className="text-sm text-slate-500 dark:text-slate-400">
      <div className="page flex flex-col gap-4 py-10 sm:flex-row sm:justify-between">
        <p>
          Thanks for stopping by. Last updated {process.env.NEXT_PUBLIC_BUILD_DATE}.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 ">
          {links.map(({ label, href }) => (
            <li key={href}>
              {href.startsWith('/')
                ? <Link href={href} className="transition-colors hover:text-foreground">{label}</Link>
                : <a href={href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">{label}</a>}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
