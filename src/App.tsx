import Header from './components/Header';
import Section from './components/Section';
import CopyEmail from './components/CopyEmail';
import {
  certifications,
  education,
  experience,
  focus,
  notes,
  openSource,
  profile,
} from './content';

const row = 'grid gap-x-10 gap-y-3 md:grid-cols-[13rem_minmax(0,1fr)]';

export default function App() {
  return (
    <div id="top">
      <Header />
      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        <section
          aria-label="Introduction"
          className="grid gap-8 py-14 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-14 md:py-28"
        >
          <div className="avatar h-28 w-28 md:order-last md:h-52 md:w-52 lg:h-60 lg:w-60">
            <img src="/avatar.jpg" alt={profile.name} width={560} height={560} />
          </div>
          <div>
            <h1 className="text-balance text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              {profile.headline}
            </h1>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5 md:mt-11">
              <a href={profile.linkedin} target="_blank" rel="noopener" className="link">
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noopener" className="link">
                GitHub
              </a>
              <a href={`mailto:${profile.email}`} className="link">
                {profile.email}
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="focus-title" className={`border-t border-line py-10 ${row}`}>
          <h2 id="focus-title" className="text-sm leading-7 text-muted">
            Current focus
          </h2>
          <ul className="space-y-1 text-lg leading-7">
            {focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <Section id="experience" title="Experience">
          <ol className="space-y-12 md:space-y-14">
            {experience.map((job) => (
              <li key={job.company} className={row}>
                <div className="text-sm leading-6 text-muted md:pt-0.5">
                  <p>{job.dates}</p>
                  <p>{job.location}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{job.company}</h3>
                  <p className="text-muted">{job.role}</p>
                  <ul className="mt-4 max-w-[65ch] list-disc space-y-2.5 pl-5 leading-relaxed marker:text-sand">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="open-source" title="Open Source">
          <p className="-mt-5 mb-12 max-w-[65ch] leading-relaxed text-muted md:-mt-7">
            Three merged pull requests from my AWS internship, covering the path from an agent’s
            trace to its evaluation score.
          </p>
          <ul className="space-y-12">
            {openSource.map((item) => (
              <li key={item.repo} className={row}>
                <div className="text-sm leading-6 text-muted md:pt-0.5">
                  <a
                    href={`https://github.com/${item.repo}/pull/${item.pr}`}
                    target="_blank"
                    rel="noopener"
                    className="link text-paper"
                  >
                    Pull request #{item.pr}
                  </a>
                  <p>Merged {item.merged}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <a
                    href={`https://github.com/${item.repo}`}
                    target="_blank"
                    rel="noopener"
                    className="break-words text-muted transition-colors hover:text-sand"
                  >
                    {item.repo}
                  </a>
                  <p className="mt-4 max-w-[65ch] leading-relaxed">{item.description}</p>
                  <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li key={tag} className="rounded border border-line px-2 py-0.5 text-sm text-muted">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {notes.length > 0 && (
          <Section id="writing" title="Writing">
            <ul className="space-y-10">
              {notes.map((note) => (
                <li key={note.url} className={row}>
                  <p className="text-sm leading-6 text-muted md:pt-0.5">{note.date}</p>
                  <div>
                    <h3 className="text-lg font-semibold">
                      <a href={note.url} target="_blank" rel="noopener" className="link">
                        {note.title}
                      </a>
                    </h3>
                    {note.summary && (
                      <p className="mt-3 max-w-[65ch] leading-relaxed text-muted">{note.summary}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section id="education" title="Education">
          <ul className="space-y-8">
            {education.map((item) => (
              <li key={item.school} className={row}>
                <p className="text-sm leading-6 text-muted md:pt-0.5">{item.dates}</p>
                <div>
                  <h3 className="text-lg font-semibold">{item.school}</h3>
                  <p className="text-muted">{item.degree}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="certifications" title="Licenses & Certifications">
          <ul className="space-y-8">
            {certifications.map((item) => (
              <li key={item.credentialId} className={row}>
                <div className="text-sm leading-6 text-muted md:pt-0.5">
                  <p>{item.issued}</p>
                  <p>{item.expires}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-muted">{item.issuer}</p>
                  <p className="mt-2 text-sm text-muted">Credential ID: {item.credentialId}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="link min-w-0 break-words text-xl font-semibold sm:text-2xl md:text-3xl"
            >
              {profile.email}
            </a>
            <CopyEmail email={profile.email} />
          </div>
          <div className="mt-8 flex gap-7">
            <a href={profile.linkedin} target="_blank" rel="noopener" className="link">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener" className="link">
              GitHub
            </a>
          </div>
        </Section>
      </main>
      <footer className="mx-auto max-w-5xl px-5 pb-10 text-sm text-muted sm:px-8">
        © {new Date().getFullYear()} Haomiao Shi
      </footer>
    </div>
  );
}
