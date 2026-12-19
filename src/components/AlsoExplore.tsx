import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface AlsoExploreProps {
  href: string;
  label: string;
  description: string;
}

/**
 * Contextual cross-portfolio link placed at the end of each discipline.
 * Lets visitors switch between Brand Design and Product Design without
 * returning to the homepage.
 */
export function AlsoExplore({ href, label, description }: AlsoExploreProps) {
  return (
    <section className="bg-[#0E0E0E] text-white" aria-label={`Also explore ${label}`}>
      <div className="mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <Link
          href={href}
          className="group grid gap-6 md:grid-cols-[1fr_auto] md:items-end"
        >
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
              Also explore
            </p>
            <span className="mt-3 flex items-center gap-3 text-[clamp(2.25rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-white sm:gap-5">
              <span className="transition-transform duration-500 ease-out group-hover:translate-x-2">
                {label}
              </span>
              <ArrowRight
                className="size-[0.72em] shrink-0 transition-transform duration-500 ease-out group-hover:translate-x-3"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-white/50 md:pb-2 md:text-right">
            {description}
          </p>
        </Link>
      </div>
    </section>
  );
}
