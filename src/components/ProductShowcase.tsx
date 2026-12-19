import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ProjectData } from '@/types/project';
import { cn } from '@/lib/cn';
import { sortProductCases } from '@/lib/portfolioSections';

interface ProductShowcaseProps {
  projects: ProjectData[];
  showcase?: ProjectData | null;
  personal?: ProjectData[];
}

export function ProductShowcase({
  projects,
  showcase,
  personal = [],
}: ProductShowcaseProps) {
  const cases = sortProductCases(projects);

  return (
    <main className="bg-white font-ios text-ios-ink">
      {/* Editorial header */}
      <header className="border-b border-black/10">
        <div className="mx-auto max-w-[1500px] px-5 pb-12 pt-10 sm:px-8 lg:px-12 lg:pb-16 lg:pt-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/40">
                Case studies &mdash; UX, UI &amp; systems
              </p>
              <h1 className="mt-4 text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.92] tracking-[-0.035em] text-ios-ink">
                Product Design
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-md text-[15px] leading-relaxed text-black/60 sm:text-base">
                Research, user flows, interfaces and design systems &mdash;
                end-to-end product work, from the first question to the
                experience people actually use.
              </p>
              <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-black/10 pt-5">
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black/35">
                    Case studies
                  </dt>
                  <dd className="mt-1 text-xl font-semibold tracking-tight">
                    {String(cases.length).padStart(2, '0')}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black/35">
                    Focus
                  </dt>
                  <dd className="mt-1 text-xl font-semibold tracking-tight">UX / UI</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black/35">
                    Base
                  </dt>
                  <dd className="mt-1 text-xl font-semibold tracking-tight">Lagos, NG</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </header>

      {/* Case study index */}
      <section aria-label="Product design case studies">
        {cases.map((project, index) => (
          <ProductCase key={project.slug} project={project} index={index} />
        ))}
      </section>

      {(showcase || personal.length > 0) && (
        <section
          aria-label="More from the studio"
          className="mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
        >
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
            {showcase && (
              <div className="overflow-hidden rounded-[20px] bg-[#0E0E0E] text-white lg:col-span-7">
                <div className="grid h-full gap-6 p-6 sm:grid-cols-[1.1fr_1fr] sm:items-center sm:p-8 lg:p-10">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
                      In the lab
                    </p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
                      {showcase.title}
                    </h2>
                    <p className="mt-2 text-sm text-white/60">{showcase.subtitle}</p>
                    <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-white/50">
                      {showcase.overview}
                    </p>
                    <Link
                      href={`/showcase/${showcase.slug}`}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ios-ink transition-colors hover:bg-white/90"
                    >
                      View case study
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white/5">
                    <Image
                      src={showcase.coverImage}
                      alt={`${showcase.title} — ${showcase.subtitle}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 30vw"
                    />
                  </div>
                </div>
              </div>
            )}

            {personal.length > 0 && (
              <div className="flex flex-col rounded-[20px] border border-black/10 bg-[#FAFAF8] p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/40">
                  Personal builds
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                  Designed and built independently.
                </h2>
                <ul className="mt-6 flex flex-col divide-y divide-black/10 border-t border-black/10">
                  {personal.map((project) => (
                    <li key={project.slug}>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group flex items-center justify-between gap-4 py-4"
                      >
                        <span className="min-w-0">
                          <span className="block text-base font-semibold tracking-tight text-ios-ink">
                            {project.title}
                          </span>
                          <span className="mt-0.5 block truncate text-sm text-black/50">
                            {project.subtitle}
                          </span>
                        </span>
                        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-ios-ink transition-colors group-hover:border-ios-ink group-hover:bg-ios-ink group-hover:text-white">
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  );
}

function ProductCase({ project, index }: { project: ProjectData; index: number }) {
  const reversed = index % 2 === 1;
  const tags = project.techStack.slice(0, 4).map((item) => item.name);
  const href = `/projects/${project.slug}`;

  return (
    <article className="group border-b border-black/10 last:border-b-0">
      <div className="mx-auto grid max-w-[1500px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12 lg:py-20">
        <div
          className={cn(
            'min-w-0 lg:row-start-1',
            reversed
              ? 'lg:col-span-5 lg:col-start-8'
              : 'lg:col-span-5 lg:col-start-1',
          )}
        >
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-black/40">
            <span className="tabular-nums text-ios-ink">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="h-px w-6 bg-black/20" aria-hidden="true" />
            Case study
          </p>

          <h2 className="mt-5 text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ios-ink">
            {project.title}
          </h2>
          <p className="mt-2 text-lg leading-snug text-black/55">{project.subtitle}</p>

          <p className="mt-5 line-clamp-4 max-w-md text-[15px] leading-relaxed text-black/60">
            {project.overview}
          </p>

          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-black/10 pt-5 text-sm">
            {project.role && (
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black/35">
                  Role
                </dt>
                <dd className="mt-1 leading-snug text-ios-ink">{project.role}</dd>
              </div>
            )}
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black/35">
                {project.company ? 'Company' : 'Year'}
              </dt>
              <dd className="mt-1 leading-snug text-ios-ink">
                {project.company || project.period}
              </dd>
            </div>
          </dl>

          {tags.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Design and delivery areas">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-black/10 px-3 py-1 text-[11px] text-black/55"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <Link
            href={href}
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ios-ink underline decoration-black/20 decoration-1 underline-offset-[6px] transition-colors hover:decoration-ios-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-4"
          >
            Read the case study
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className={cn(
            'block lg:row-start-1',
            reversed
              ? 'lg:col-span-7 lg:col-start-1'
              : 'lg:col-span-7 lg:col-start-6',
          )}
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-black/[0.08] bg-[#F2F2EF] shadow-[0_28px_70px_-48px_rgba(0,0,0,0.4)]">
            <Image
              src={project.coverImage}
              alt=""
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              sizes="(max-width: 1024px) 100vw, 58vw"
              quality={85}
            />
          </div>
        </Link>
      </div>
    </article>
  );
}
