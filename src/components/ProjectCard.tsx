'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { track } from '@/lib/analytics';
import type { ProjectData } from '@/types/project';
import { cn } from '@/lib/cn';
import { categoryLabel } from '@/lib/portfolioSections';

interface ProjectCardProps {
  project: ProjectData;
  index?: number;
  compactPreview?: boolean;
  /** Full-width card in the 1 / 2 / 1 homepage layout. */
  wide?: boolean;
}

const CARD_CLASSES =
  'group flex h-full flex-col font-ios focus-visible:outline-none';

export function ProjectCard({
  project,
  index = 0,
  compactPreview = false,
  wide = false,
}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);
  const isUpcoming = !project.period || project.subtitle === 'Project Coming Soon';

  const cardContent = (
    <>
      {/* Cover */}
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-[#F2F2EF]',
          wide
            ? 'aspect-[16/10] md:aspect-[21/9]'
            : compactPreview
              ? 'aspect-[16/10]'
              : 'aspect-[16/11]',
        )}
      >
        {project.coverImage && !imgError ? (
          <Image
            src={project.coverImage}
            alt={`${project.title} — ${project.subtitle}`}
            fill
            className={cn(
              'object-cover transition-transform duration-700 ease-out',
              !isUpcoming && 'group-hover:scale-[1.03]',
            )}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
            onError={() => setImgError(true)}
          />
        ) : null}
      </div>

      {/* Editorial caption */}
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-black/40">
          <span className="tabular-nums text-ios-ink">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="h-px w-4 bg-black/20" aria-hidden="true" />
          <span className="truncate">{categoryLabel(project.category)}</span>
          {project.period && (
            <span className="ml-auto shrink-0 normal-case tracking-normal text-black/35">
              {project.period}
            </span>
          )}
        </div>

        <div className="mt-2.5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-ios-ink sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-black/55">{project.subtitle}</p>
          </div>
          {isUpcoming ? (
            <span className="mt-1 shrink-0 rounded-full border border-black/10 px-3 py-1 text-[11px] font-medium text-black/50">
              Coming soon
            </span>
          ) : (
            <span className="mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-ios-ink transition-colors duration-300 group-hover:border-ios-ink group-hover:bg-ios-ink group-hover:text-white">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          )}
        </div>

        {project.role && (
          <p className="mt-2 text-xs text-black/40">
            {project.role}
            {project.company ? ` — ${project.company}` : ''}
          </p>
        )}
      </div>
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: Math.min(index, 3) * 0.06 }}
      className="h-full"
    >
      {isUpcoming ? (
        <div className={CARD_CLASSES}>{cardContent}</div>
      ) : (
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`View ${project.title} case study`}
          onClick={() => track('project_open', { project: project.slug })}
          className={CARD_CLASSES}
        >
          {cardContent}
        </Link>
      )}
    </motion.div>
  );
}
