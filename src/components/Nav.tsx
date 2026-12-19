'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  ArrowUpRight,
  ChevronDown,
  FileText,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/cn';

type NavSection = 'brand' | 'product' | null | undefined;

const links = [{ label: 'About', href: '/about', id: 'about' }] as const;

function resolveActive(pathname: string, section: NavSection): string {
  if (pathname === '/about') return 'about';
  if (pathname === '/brand' || pathname.startsWith('/brand/')) return 'brand';
  if (
    pathname === '/product' ||
    pathname.startsWith('/product/') ||
    pathname === '/showcase/docintel'
  ) {
    return 'product';
  }
  if (pathname.startsWith('/projects')) {
    if (section === 'brand' || section === 'product') return section;
    return '';
  }
  if (pathname === '/') return 'home';
  return '';
}

function useWorkItems() {
  const profile = usePortfolio();
  return [
    {
      label: 'Email',
      href: `mailto:${profile.email}`,
      icon: Mail,
      external: false,
      event: 'work_email',
    },
    ...(profile.socials.linkedin
      ? [
          {
            label: 'LinkedIn',
            href: profile.socials.linkedin,
            icon: Linkedin,
            external: true,
            event: 'work_linkedin',
          },
        ]
      : []),
    {
      label: 'Resume',
      href: profile.resumeUrl,
      icon: FileText,
      external: true,
      event: 'work_resume',
    },
  ];
}

function WorkMenuItems({
  items,
  onNavigate,
}: {
  items: ReturnType<typeof useWorkItems>;
  onNavigate: () => void;
}) {
  return (
    <ul className="flex flex-col divide-y divide-white/10">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.label}>
            <a
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              onClick={() => {
                track('cta_click', { location: 'nav_work_menu', label: item.event });
                onNavigate();
              }}
              className="group/item flex items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-white/85 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:bg-white/10 focus-visible:text-white"
            >
              <span className="inline-flex items-center gap-2.5">
                <Icon className="size-4" aria-hidden="true" />
                {item.label}
              </span>
              <ArrowUpRight
                className="size-3.5 shrink-0 text-white/40 transition-all duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-white"
                aria-hidden="true"
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Nav({ section }: { section?: NavSection }) {
  const pathname = usePathname() ?? '/';
  const profile = usePortfolio();
  const [open, setOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [mobileWorkOpen, setMobileWorkOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const items = useWorkItems();
  const active = resolveActive(pathname, section);

  useEffect(() => {
    setOpen(false);
    setWorkOpen(false);
    setMobileWorkOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        setWorkOpen(false);
        setMobileWorkOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!workOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setWorkOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [workOpen]);

  return (
    <header className="nav-glass sticky top-0 z-50 border-b border-black/[0.07] bg-white/55 font-ios backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          aria-label={`${profile.name} — Home`}
          className="group flex shrink-0 items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
        >
          <Image
            src={profile.avatar}
            alt=""
            width={36}
            height={36}
            className="size-9 shrink-0 rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
            style={{ objectPosition: 'top' }}
            priority
          />
        </Link>

        <div className="flex items-center gap-2">
        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active === link.id ? 'page' : undefined}
              className={cn(
                'rounded-full px-3.5 py-2 text-sm transition-colors duration-200 lg:px-4',
                active === link.id
                  ? 'bg-black/[0.055] font-semibold text-ios-ink'
                  : 'text-black/55 hover:text-ios-ink',
              )}
            >
              {link.label}
            </Link>
          ))}

          <div
            ref={menuRef}
            className="relative ml-2"
            onMouseEnter={() => setWorkOpen(true)}
            onMouseLeave={() => setWorkOpen(false)}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={workOpen}
              aria-controls="work-together-menu"
              onClick={() => setWorkOpen((value) => !value)}
              className={cn(
                'inline-flex items-center gap-1.5 bg-ios-ink px-4 py-2.5 text-sm font-semibold text-white transition-[border-radius] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2 lg:px-5',
                workOpen ? 'rounded-t-2xl rounded-b-none' : 'rounded-full',
              )}
            >
              Let&rsquo;s Work Together
              <ChevronDown
                className={cn(
                  'size-3.5 transition-transform duration-200',
                  workOpen && 'rotate-180',
                )}
                aria-hidden="true"
              />
            </button>

            <div
              id="work-together-menu"
              aria-label="Ways to work together"
              className={cn(
                'work-menu-panel absolute inset-x-0 top-full origin-top overflow-hidden rounded-b-2xl bg-ios-ink transition-all duration-200 ease-out',
                workOpen
                  ? 'visible translate-y-0 scale-y-100 opacity-100'
                  : 'pointer-events-none invisible -translate-y-1 scale-y-95 opacity-0',
              )}
            >
              <WorkMenuItems items={items} onNavigate={() => setWorkOpen(false)} />
            </div>
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="inline-flex size-10 items-center justify-center rounded-full border border-black/10 text-ios-ink transition-colors hover:bg-black/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20 md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-black/[0.07] bg-white shadow-[0_24px_48px_-28px_rgba(0,0,0,0.25)] md:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-[1500px] px-5 py-2 sm:px-8">
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex items-center justify-between border-b border-black/[0.06] py-4 text-xl tracking-tight transition-colors',
                    isActive ? 'font-semibold text-ios-ink' : 'text-black/60 hover:text-ios-ink',
                  )}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className={cn('size-4', isActive ? 'text-ios-ink' : 'text-black/30')}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}

            <div className="py-4">
              <button
                type="button"
                onClick={() => setMobileWorkOpen((value) => !value)}
                aria-expanded={mobileWorkOpen}
                aria-controls="mobile-work-menu"
                className={cn(
                  'flex w-full items-center justify-between rounded-t-2xl bg-ios-ink px-5 py-3.5 text-base font-semibold text-white transition-[border-radius] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2',
                  mobileWorkOpen ? 'rounded-b-none' : 'rounded-b-2xl',
                )}
              >
                Let&rsquo;s Work Together
                <ChevronDown
                  className={cn(
                    'size-4 transition-transform duration-300',
                    mobileWorkOpen && 'rotate-180',
                  )}
                  aria-hidden="true"
                />
              </button>
              <div
                id="mobile-work-menu"
                className={cn(
                  'work-menu-panel grid overflow-hidden rounded-b-2xl bg-ios-ink transition-[grid-template-rows] duration-300 ease-out',
                  mobileWorkOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                )}
              >
                <div className="overflow-hidden">
                  <WorkMenuItems
                    items={items}
                    onNavigate={() => {
                      setMobileWorkOpen(false);
                      setOpen(false);
                    }}
                  />
                </div>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
