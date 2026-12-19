'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { getAllBlogPosts } from '@/data/blog';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function AboutWriting() {
  const posts = getAllBlogPosts();

  if (posts.length === 0) return null;

  return (
    <section id="writing" className="scroll-mt-32 border-t border-ios-separator bg-[#F7F7FA]">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ios-tertiary">
                The writing
              </p>
              <h2 className="mt-4 max-w-2xl text-balance text-3xl font-bold leading-[1.05] tracking-tight text-ios-ink sm:text-4xl lg:text-5xl">
                Notes on design, systems and craft.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-ios-secondary lg:justify-self-end">
              Writing about the thinking behind the work &mdash; design systems,
              accessibility, typography, UX writing and how products actually
              get built.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 border-t border-ios-separator">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={Math.min(index, 4) * 0.03}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-4 border-b border-ios-separator py-7 transition-colors focus-visible:outline-none sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:gap-8 sm:py-8"
              >
                <span className="font-mono text-[11px] text-ios-tertiary">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="min-w-0">
                  <span className="block text-xl font-semibold leading-snug tracking-tight text-ios-ink transition-colors group-hover:text-ios-electric sm:text-2xl">
                    {post.title}
                  </span>
                  <span className="mt-2 block max-w-2xl text-[15px] leading-relaxed text-ios-secondary">
                    {post.description}
                  </span>
                  <span className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-ios-tertiary">
                    <span className="font-medium text-ios-secondary">
                      {formatDate(post.datePublished)}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{post.readingTime}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{post.tags.join(', ')}</span>
                  </span>
                </span>

                <span className="hidden shrink-0 items-start sm:flex">
                  <span className="inline-flex size-10 items-center justify-center rounded-full border border-ios-separator text-ios-ink transition-colors duration-200 group-hover:border-ios-ink group-hover:bg-ios-ink group-hover:text-white">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-8 flex justify-end">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ios-ink"
            >
              View the full journal
              <ArrowUpRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
