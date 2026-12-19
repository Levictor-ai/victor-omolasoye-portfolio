'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { track } from '@/lib/analytics';
import { usePortfolio } from '@/context/PortfolioContext';
import type { ProfileData } from '@/context/PortfolioContext';
import type { ProjectData } from '@/types/project';
import { FeaturedProjectCard } from '@/components/FeaturedProjectCard';
import { cn } from '@/lib/cn';
import { HeroCoverCarousel } from '@/components/HeroCoverCarousel';
import { projectInCategory } from '@/lib/projectCategories';
import { BackToTop } from '@/components/BackToTop';
import { Nav } from '@/components/Nav';
import { SiteFooter } from '@/components/SiteFooter';
import { ButtonLink, buttonClass } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AboutCta } from '@/components/about/AboutCta';

function pickRandomProjects(projects: ProjectData[], count = 4): ProjectData[] {
  const pool = projects.filter(
    (project) =>
      !project.personal &&
      project.period &&
      project.subtitle !== 'Project Coming Soon' &&
      Boolean(project.coverImage),
  );

  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, count);
}

function pickInitialProjects(projects: ProjectData[], count = 4): ProjectData[] {
  const pool = projects.filter(
    (project) =>
      !project.personal &&
      project.period &&
      project.subtitle !== 'Project Coming Soon' &&
      Boolean(project.coverImage),
  );
  const featured = [...pool].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) - (b.featuredOrder ?? Number.MAX_SAFE_INTEGER);
  });
  return featured.slice(0, count);
}

function TypewriterText({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`typewriter ${className ?? ''}`}>
      <span className="typewriter-text">{text}</span>
      <span className="typewriter-caret" aria-hidden="true" />
    </span>
  );
}

const HEADLINE = ['Designing', 'identities.', 'Building', 'experiences.'];

function HeroHeadline() {
  return (
    <h1
      className="mb-5 block w-full text-ios-ink"
      style={{
        fontWeight: 600,
        fontSize: 'clamp(2.5rem,6vw,5rem)',
        lineHeight: 1.04,
        letterSpacing: '-0.022em',
      }}
    >
      <span className="sr-only">
        Designing identities. Building experiences. &mdash; Victor Omolasoye, Brand &amp; Product
        Designer
      </span>
      <span aria-hidden="true" className="block w-full text-balance">
        {HEADLINE.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="hero-word mr-[0.28em] inline-block"
            style={{ animationDelay: `${0.16 + i * 0.055}s` }}
          >
            {word}
          </span>
        ))}
      </span>
    </h1>
  );
}

function AvailableBanner() {
  return (
    <div className="mb-6 flex items-center gap-2.5">
      <span className="relative flex size-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ios-green opacity-75" />
        <span className="relative inline-flex size-3 rounded-full bg-ios-green" />
      </span>
      <span className="text-sm font-medium text-ios-label">Open to work</span>
    </div>
  );
}

function HeroSection({ profile, projects }: { profile: ProfileData; projects: ProjectData[] }) {
  const heroProjects = [
    ...projects.filter((project) => projectInCategory(project, 'product')).slice(0, 3),
    ...projects.filter((project) => projectInCategory(project, 'brand')).slice(0, 3),
  ].filter((project, i, list) => list.findIndex((item) => item.slug === project.slug) === i);

  return (
    <section
      id="home"
      className="bg-hero flex min-h-[calc(100dvh-64px)] w-full flex-col pb-16 pt-16 lg:min-h-[calc(100vh-64px)] lg:pb-24 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-stretch lg:gap-12 lg:px-12 xl:gap-16">
        <div className="min-w-0 lg:order-2">
          <div className="hero-rise" style={{ animationDelay: '0.02s' }}>
            <AvailableBanner />
          </div>
          <div className="hero-rise" style={{ animationDelay: '0.07s' }}>
            <div className="mb-3 flex items-center gap-3">
              <div className="relative size-12 shrink-0 overflow-hidden rounded-full border-2 border-white shadow-ios">
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  className="object-cover"
                  style={{ objectPosition: 'top' }}
                  sizes="48px"
                  priority
                />
              </div>
              <p className="text-2xl font-normal tracking-tight text-ios-label sm:text-3xl">
                Hi, <TypewriterText text="I'm Victor Omolasoye" />
              </p>
            </div>
          </div>
          <div className="hero-rise" style={{ animationDelay: '0.1s' }}>
            <HeroHeadline />
          </div>
          <div className="hero-rise" style={{ animationDelay: '0.14s' }}>
            <p
              className="mb-7 w-full leading-snug tracking-tight text-ios-secondary"
              style={{ fontSize: 'clamp(1.05rem,1.4vw,1.3rem)' }}
            >
              <span className="font-semibold text-ios-label">
                Brand &amp; Product Designer
              </span>{' '}
              creating distinctive visual identities and intuitive digital products.
            </p>
          </div>
          <div
            className="hero-rise flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            style={{ animationDelay: '0.18s' }}
          >
            <ButtonLink
              href="#contact"
              onClick={() => track('cta_click', { location: 'hero', label: 'get_in_touch' })}
              className="w-full px-7 py-4 sm:w-auto sm:px-8"
            >
              Get in touch
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('resume_click', { location: 'hero' })}
              className={buttonClass({
                variant: 'outline',
                className: 'w-full px-7 py-4 sm:w-auto sm:px-8',
              })}
            >
              Resume
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-rise w-full min-w-0 lg:order-1" style={{ animationDelay: '0.22s' }}>
          <HeroCoverCarousel projects={heroProjects} />
        </div>
      </div>
    </section>
  );
}

function DisciplinePanel({
  index,
  title,
  kicker,
  description,
  href,
  cta,
  projects,
  tone,
}: {
  index: string;
  title: string;
  kicker: string;
  description: string;
  href: string;
  cta: string;
  projects: ProjectData[];
  tone: 'light' | 'dark';
}) {
  const dark = tone === 'dark';
  return (
    <Link
      href={href}
      className={cn(
        'group grid gap-8 overflow-hidden rounded-[24px] p-6 transition-transform duration-500 ease-out hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30 focus-visible:ring-offset-4 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:p-12',
        dark
          ? 'bg-[#0E0E0E] text-white'
          : 'border border-black/10 bg-[#F7F6F3] text-ios-ink',
      )}
    >
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-4">
          <span
            className={cn(
              'text-[11px] font-semibold uppercase tracking-[0.2em]',
              dark ? 'text-white/45' : 'text-black/40',
            )}
          >
            {index} &mdash; {kicker}
          </span>
          <span
            className={cn(
              'inline-flex size-10 items-center justify-center rounded-full border transition-colors duration-300',
              dark
                ? 'border-white/15 text-white group-hover:border-white group-hover:bg-white group-hover:text-ios-ink'
                : 'border-black/10 text-ios-ink group-hover:border-ios-ink group-hover:bg-ios-ink group-hover:text-white',
            )}
          >
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>

        <h3 className="mt-6 text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1] tracking-[-0.03em]">
          {title}
        </h3>
        <p
          className={cn(
            'mt-3 max-w-md text-sm leading-relaxed sm:text-[15px]',
            dark ? 'text-white/55' : 'text-black/55',
          )}
        >
          {description}
        </p>

        <span
          className={cn(
            'mt-7 inline-flex items-center gap-2 text-sm font-semibold',
            dark ? 'text-white' : 'text-ios-ink',
          )}
        >
          {cta}
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 group-hover:translate-x-1"
          >
            &rarr;
          </span>
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {projects.slice(0, 2).map((project) => (
          <div
            key={project.slug}
            className={cn(
              'relative aspect-[4/3] overflow-hidden rounded-xl',
              dark ? 'bg-white/[0.06]' : 'bg-white',
            )}
          >
            <Image
              src={project.coverImage}
              alt=""
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              sizes="(max-width: 1024px) 45vw, 24vw"
            />
          </div>
        ))}
      </div>
    </Link>
  );
}

function DisciplinesSection({ projects }: { projects: ProjectData[] }) {
  const brandProjects = projects.filter((project) => projectInCategory(project, 'brand'));
  const productProjects = projects.filter((project) => projectInCategory(project, 'product'));

  return (
    <section
      aria-label="Explore the two disciplines"
      className="mx-auto max-w-7xl px-6 pb-6 pt-12 sm:px-8 lg:px-12 lg:pb-10 lg:pt-20"
    >
      <div className="grid grid-cols-1 gap-5 lg:gap-6">
        <DisciplinePanel
          index="01"
          kicker="Visual Archive"
          title="Brand Design"
          description="Identity systems, logo design, packaging and campaigns — an image-led gallery of brands built to hold their character everywhere."
          href="/brand"
          cta="Explore Brand Design"
          projects={brandProjects}
          tone="light"
        />
        <DisciplinePanel
          index="02"
          kicker="Case Studies"
          title="Product Design"
          description="Research, user flows, interfaces and design systems — structured stories about solving real problems end to end."
          href="/product"
          cta="Explore Product Design"
          projects={productProjects}
          tone="dark"
        />
      </div>
    </section>
  );
}

function ProjectsSection({ projects }: { projects: ProjectData[] }) {
  const [selected, setSelected] = useState<ProjectData[]>(() => pickInitialProjects(projects, 4));

  useEffect(() => {
    setSelected(pickRandomProjects(projects, 4));
  }, [projects]);

  return (
    <motion.section
      id="projects"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-50px' }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.08 } },
      }}
      className="mb-20 scroll-mt-24"
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 20 },
          show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
        }}
        className="mb-8"
      >
        <SectionHeading title="Selected Work" eyebrow="Featured Projects" />
      </motion.div>

      {selected.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {selected.map((project, i) => {
            const wide = i === 0 || i === 3;
            return (
              <div key={project.slug} className={cn('h-full', wide && 'md:col-span-2')}>
                <FeaturedProjectCard
                  project={project}
                  index={i}
                  wide={wide}
                  priority={i === 0}
                />
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-body-md text-ios-tertiary">No projects yet.</p>
      )}
    </motion.section>
  );
}

export function HomeContent({ projects }: { projects: ProjectData[] }) {
  const profile = usePortfolio();

  return (
    <>
      <Nav />
      <main className="min-h-screen">
        <HeroSection profile={profile} projects={projects} />
        <DisciplinesSection projects={projects} />
        <div className="mx-auto max-w-7xl px-6 py-6 sm:px-8 sm:py-8 lg:px-12">
          <ProjectsSection projects={projects} />
        </div>
        <AboutCta profile={profile} />
      </main>
      <SiteFooter profile={profile} />
      <BackToTop />
    </>
  );
}
