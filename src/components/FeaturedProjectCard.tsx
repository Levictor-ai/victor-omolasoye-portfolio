'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { track } from '@/lib/analytics';
import type { ProjectData } from '@/types/project';
import { cn } from '@/lib/cn';
import { categoryLabel } from '@/lib/portfolioSections';

interface FeaturedProjectCardProps {
  project: ProjectData;
  index?: number;
  /** Full-width card in the 1 / 2 / 1 homepage layout. */
  wide?: boolean;
  priority?: boolean;
}

/**
 * Full-bleed editorial feature card used for Selected Work on the homepage.
 * Content sits directly on top of the project artwork, like a case-study cover.
 */
export function FeaturedProjectCard({
  project,
  index = 0,
  wide = false,
  priority = false,
}: FeaturedProjectCardProps) {
  const isUpcoming = !project.period || project.subtitle === 'Project Coming Soon';
  const tags = project.techStack.slice(0, 3).map((item) => item.name);

  return (
    <Link
      href={`/projects/${project.slug}`}
      aria-label={`View ${project.title} — ${project.subtitle}`}
      onClick={() => track('project_open', { project: project.slug })}
      className={cn(
        'group relative block overflow-hidden rounded-[24px] bg-[#141418] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/40 focus-visible:ring-offset-4',
        wide
          ? 'aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9]'
          : 'aspect-[4/5] sm:aspect-[4/5]',
      )}
    >
      <Image
        src={project.coverImage}
        alt=""
        fill
        priority={priority}
        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
        sizes={
          wide
            ? '(max-width: 768px) 100vw, 92vw'
            : '(max-width: 768px) 100vw, 46vw'
        }
        quality={85}
      />

      {/* Tint + gradient so overlaid copy stays legible on any artwork */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/35 transition-colors duration-500 group-hover:bg-black/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30"
      />

      <div className="absolute inset-0 flex flex-col justify-between gap-6 p-5 sm:p-7 lg:p-9">
        <div className="min-w-0 max-w-2xl">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 sm:text-[11px]">
            <span className="tabular-nums text-white">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="h-px w-5 bg-white/40" aria-hidden="true" />
            <span>{categoryLabel(project.category)}</span>
            {project.period && (
              <>
                <span className="text-white/35" aria-hidden="true">
                  /
                </span>
                <span className="normal-case tracking-normal text-white/55">
                  {project.period}
                </span>
              </>
            )}
          </p>

          <h3
            className={cn(
              'mt-3 font-semibold leading-[0.98] tracking-[-0.03em] text-white',
              wide
                ? 'text-[clamp(2rem,5vw,4.25rem)]'
                : 'text-[clamp(1.9rem,3.4vw,3.25rem)]',
            )}
          >
            {project.title}
          </h3>
          <p
            className={cn(
              'mt-3 max-w-xl leading-relaxed text-white/75',
              wide ? 'text-sm sm:text-base' : 'text-sm',
            )}
          >
            {project.subtitle}
            {wide && project.overview ? (
              <span className="hidden text-white/60 sm:inline">
                {' '}
                &mdash; {project.overview}
              </span>
            ) : null}
          </p>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            {project.role && (
              <p className="line-clamp-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
                {project.role}
                {project.company ? ` — ${project.company}` : ''}
              </p>
            )}
            {tags.length > 0 && (
              <div className="mt-2 hidden flex-wrap gap-1.5 sm:flex">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white/80 backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <span
            className={cn(
              'inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors duration-300 sm:size-11',
              !isUpcoming && 'group-hover:bg-white group-hover:text-ios-ink',
            )}
          >
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
