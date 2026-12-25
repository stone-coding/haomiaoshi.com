import { profile } from '../content';
import ThemeToggle from './ThemeToggle';

const links = [
  ['Experience', '#experience'],
  ['Open Source', '#open-source'],
  ['Education', '#education'],
  ['Contact', '#contact'],
];

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-ink">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-7 px-5 py-3 sm:px-8 md:h-16 md:flex-nowrap md:py-0">
        <a href="#top" className="mr-auto py-1 font-semibold hover:text-sand">
          {profile.name}
        </a>
        <nav
          aria-label="Main"
          className="order-last flex w-full justify-between text-sm text-muted sm:justify-start sm:gap-7 md:order-none md:w-auto"
        >
          {links.map(([label, href]) => (
            <a key={href} href={href} className="py-2 transition-colors hover:text-paper">
              {label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
