import type { ReactNode } from 'react';

type Props = { id: string; title: string; children: ReactNode };

export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16 md:py-20">
      <h2 id={`${id}-title`} className="mb-10 text-2xl font-semibold tracking-tight md:mb-12 md:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
