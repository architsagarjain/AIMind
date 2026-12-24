import { Suspense } from 'react';
import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { ArrowRight, Linkedin, Mail, Printer } from 'lucide-react';
import { certifications, education, experience, leadership, skills } from '@/content/resume';
import { projects } from '@/content/projects';
import { profile } from '@/content/profile';
import { positioning } from '@/content/positioning';
import { PaperPage, Title, pillDark, pillLight } from '@/components/site/paper';
import { AutoPrint } from './auto-print';
import './print.css';

export const metadata: Metadata = {
  alternates: { canonical: '/resume' },
  title: 'Resume',
  description: `Resume of ${profile.name}, ${positioning.headline}: ZenCabs, PwC India, Shaadi Mangalam and Cairros, with results for each role.`,
};

export const viewport: Viewport = { themeColor: '#f3f1ec', colorScheme: 'light' };

/** One resume section: its label in the margin, its content beside it. */
function Section({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="resume-section border-t border-hairline-strong py-8 lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-10 lg:py-10">
      <h2 id={id} className="text-[11px] tracking-[0.1em] text-muted uppercase">
        {label}
      </h2>
      <div className="mt-5 lg:mt-0">{children}</div>
    </section>
  );
}

/**
 * The resume, on screen in the walk's look and as a clean black-on-white A4
 * document when printed (see `print.css`). `?print=1` opens the dialog
 * directly, which is what the desktop's Download PDF button links to.
 */
export default function ResumePage() {
  return (
    <PaperPage className="resume-page">
      <Suspense fallback={null}>
        <AutoPrint />
      </Suspense>

      <header className="pt-10 pb-10 sm:pt-20 sm:pb-14">
        <Title as="h1" a={profile.name} b={positioning.headline} className="text-[2.4rem] sm:text-[4rem]" />
        <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted sm:text-[18px]">{profile.description}</p>
        {/* The printed copy carries the contact details as text. */}
        <p className="print-only text-[12px]">
          {positioning.location} · {profile.links.email} · {profile.links.linkedin.replace(/^https?:\/\/(www\.)?|\/$/g, '')} · architsagarjain.com
        </p>
        <div className="no-print mt-7 flex flex-wrap gap-2.5">
          <a href="?print=1" className={pillDark}>
            <Printer className="h-4 w-4" /> Save as PDF
          </a>
          <Link href="/work-with-me#roles" className={pillLight}>
            Hire me <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className={pillLight}>
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a href={`mailto:${profile.links.email}`} className={pillLight}>
            <Mail className="h-4 w-4" /> Email
          </a>
        </div>
      </header>

      <Section id="experience" label="Experience">
        <div className="space-y-10">
          {experience.map((role) => (
            <article key={`${role.org}-${role.role}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-[1.25rem] leading-snug text-ink sm:text-[1.4rem]">
                  {role.org}
                  <span className="block text-[15px] font-medium tracking-normal text-muted">{role.role}</span>
                </h3>
                <p className="text-[13px] text-faint">
                  {role.period} · {role.location}
                </p>
              </div>
              <ul className="mt-3 space-y-2">
                {role.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-[15px] leading-relaxed text-ink/85">
                    <span aria-hidden className="resume-dot mt-[0.62rem] h-1 w-1 shrink-0 rounded-full bg-[#2f5bff]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section id="education" label="Education">
        <div className="space-y-4">
          {education.map((entry) => (
            <div key={entry.school} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="text-[15.5px] font-semibold text-ink">
                {entry.degree}, {entry.school}
              </p>
              <p className="text-[13px] text-faint">
                {entry.period} · {entry.location}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="skills" label="Skills">
        <div className="space-y-3">
          {skills.map((group) => (
            <p key={group.group} className="text-[15px] leading-relaxed">
              <span className="font-semibold text-ink">{group.group}: </span>
              <span className="text-muted">{group.items.join(' · ')}</span>
            </p>
          ))}
        </div>
      </Section>

      <Section id="leadership" label="Leadership & impact">
        <ul className="space-y-2 text-[15px] leading-relaxed text-ink/85">
          {leadership.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section id="certifications" label="Certifications">
        <ul className="space-y-2 text-[15px] leading-relaxed text-ink/85">
          {certifications.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section id="projects" label="Projects">
        <div className="space-y-6">
          {projects.map((project) => (
            <article key={project.slug}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-[15.5px] font-semibold text-ink">
                  {/* A plain link on screen; print.css drops the styling. */}
                  <Link href={`/about#${project.slug}`} className="hover:text-accent">
                    {project.name}: {project.subtitle}
                  </Link>
                </h3>
                <p className="text-[13px] text-faint">{project.role}</p>
              </div>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{project.summary}</p>
            </article>
          ))}
        </div>
      </Section>
    </PaperPage>
  );
}
