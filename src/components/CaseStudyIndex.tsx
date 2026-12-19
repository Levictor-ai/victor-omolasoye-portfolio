import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ProjectData } from '@/types/project';
import { cn } from '@/lib/cn';
import { isUpcomingProject } from '@/lib/portfolioSections';

export interface HeaderStat {
  label: string;
  value: string;
}

interface DisciplineHeaderProps {
  eyebrow: string;
  title: string;
  lead: string;
  stats: HeaderStat[];
}

/** Shared editorial header used by both Brand Design and Product Design. */
export function DisciplineHeader({ eyebrow, title, lead, stats }: DisciplineHeaderProps) {
  return (
    <header className="border-b border-black/10">
      <div className="mx-auto max-w-[1500px] px-5 pb-12 pt-10 sm:px-8 lg:px-12 lg:pb-16 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/40">
              {eyebrow}
            </p>
            <h1 className="mt-4 text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.92] tracking-[-0.035em] text-ios-ink">
              {title}
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-md text-[15px] leading-relaxed text-black/60 sm:text-base">
              {lead}
            </p>
            <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-black/10 pt-5">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black/35">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 text-xl font-semibold tracking-tight">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </header>
  );
}

interface EditorialSectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
}

/** Section intro for the sub-collections inside a discipline page. */
export function EditorialSectionHeading({
  id,
  eyebrow,
  title,
  description,
}: EditorialSectionHeadingProps) {
  return (
    <div
      id={id}
      className="mx-auto max-w-[1500px] scroll-mt-24 px-5 pb-10 pt-14 sm:px-8 lg:px-12 lg:pb-12 lg:pt-20"
    >
      <div className="grid gap-5 border-t border-black/10 pt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/40">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1] tracking-[-0.03em] text-ios-ink">
            {title}
          </h2>
        </div>
        {description && (
          <p className="max-w-md text-[15px] leading-relaxed text-black/55 lg:col-span-5">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

interface CaseStudyRowProps {
  project: ProjectData;
  index: number;
  /** Destination for the case study. Omit or pass null for upcoming work. */
  href?: string | null;
  /** Small label above the title (defaults to "Case study"). */
  eyebrow?: string;
  /** Tags shown under the description (defaults to project tech stack). */
  tags?: string[];
  /** Extra media rendered below the cover (e.g. brand application imagery). */
  children?: ReactNode;
  /** Reverse the image/text columns. Defaults to alternating by index. */
  reversed?: boolean;
  priority?: boolean;
  unoptimized?: boolean;
}

/**
 * One editorial case-study row. Used for Product Design, Brand Design,
 * Something I'm Building and Personal Projects so every collection on the
 * site shares the same structure, rhythm and interaction.
 */
export function CaseStudyRow({
  project,
  index,
  href,
  eyebrow = 'Case study',
  tags,
  children,
  reversed,
  priority = false,
  unoptimized = false,
}: CaseStudyRowProps) {
  const flip = reversed ?? index % 2 === 1;
  const upcoming = isUpcomingProject(project);
  const destination = upcoming ? null : href === undefined ? `/projects/${project.slug}` : href;
  const resolvedTags = tags ?? project.techStack.slice(0, 4).map((item) => item.name);

  const metaItems: { label: string; value: string }[] = [];
  if (project.role) metaItems.push({ label: 'Role', value: project.role });
  if (project.company) {
    metaItems.push({ label: 'Company', value: project.company });
  } else if (project.period) {
    metaItems.push({ label: 'Year', value: project.period });
  } else if (upcoming) {
    metaItems.push({ label: 'Status', value: 'Coming soon' });
  }

  const media = (
    <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-black/[0.08] bg-[#F2F2EF] shadow-[0_28px_70px_-48px_rgba(0,0,0,0.4)]">
      <Image
        src={project.coverImage}
        alt={destination ? '' : `${project.title} — ${project.subtitle}`}
        fill
        priority={priority}
        unoptimized={unoptimized}
        className={cn(
          'object-cover transition-transform duration-700 ease-out',
          destination && 'group-hover:scale-[1.025]',
        )}
        sizes="(max-width: 1024px) 100vw, 58vw"
        quality={85}
      />
    </div>
  );

  return (
    <article className="group border-b border-black/10 last:border-b-0">
      <div className="mx-auto grid max-w-[1500px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12 lg:py-20">
        <div
          className={cn(
            'min-w-0 lg:row-start-1',
            flip ? 'lg:col-span-5 lg:col-start-8' : 'lg:col-span-5 lg:col-start-1',
          )}
        >
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-black/40">
            <span className="tabular-nums text-ios-ink">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="h-px w-6 bg-black/20" aria-hidden="true" />
            {eyebrow}
          </p>

          <h2 className="mt-5 text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ios-ink">
            {project.title}
          </h2>
          <p className="mt-2 text-lg leading-snug text-black/55">{project.subtitle}</p>

          {project.overview && (
            <p className="mt-5 line-clamp-4 max-w-md text-[15px] leading-relaxed text-black/60">
              {project.overview}
            </p>
          )}

          {metaItems.length > 0 && (
            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-black/10 pt-5 text-sm">
              {metaItems.map((item) => (
                <div key={item.label}>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black/35">
                    {item.label}
                  </dt>
                  <dd className="mt-1 leading-snug text-ios-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {resolvedTags.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Design and delivery areas">
              {resolvedTags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-black/10 px-3 py-1 text-[11px] text-black/55"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {destination ? (
            <Link
              href={destination}
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ios-ink underline decoration-black/20 decoration-1 underline-offset-[6px] transition-colors hover:decoration-ios-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-4"
            >
              Read the case study
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          ) : (
            <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-xs font-medium text-black/50">
              Coming soon
            </span>
          )}
        </div>

        <div
          className={cn(
            'min-w-0 lg:row-start-1',
            flip ? 'lg:col-span-7 lg:col-start-1' : 'lg:col-span-7 lg:col-start-6',
          )}
        >
          {destination ? (
            <Link
              href={destination}
              tabIndex={-1}
              aria-hidden="true"
              className="block focus-visible:outline-none"
            >
              {media}
            </Link>
          ) : (
            media
          )}

          {children && <div className="mt-3 sm:mt-4">{children}</div>}
        </div>
      </div>
    </article>
  );
}

/** A compact link row used for secondary project links inside the editorial index. */
export function CaseIndexLink({
  href,
  title,
  subtitle,
  meta,
}: {
  href: string;
  title: string;
  subtitle: string;
  meta?: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between gap-4 border-b border-black/10 py-4 last:border-b-0"
    >
      <span className="min-w-0">
        <span className="block text-base font-semibold tracking-tight text-ios-ink">
          {title}
        </span>
        <span className="mt-0.5 block truncate text-sm text-black/50">{subtitle}</span>
      </span>
      {meta && (
        <span className="hidden shrink-0 text-[11px] uppercase tracking-[0.16em] text-black/35 sm:block">
          {meta}
        </span>
      )}
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-ios-ink transition-colors group-hover:border-ios-ink group-hover:bg-ios-ink group-hover:text-white">
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </span>
    </Link>
  );
}
