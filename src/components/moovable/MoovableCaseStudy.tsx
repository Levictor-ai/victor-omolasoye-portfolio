import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  Camera,
  Check,
  CircleDollarSign,
  Compass,
  Layers,
  MapPinned,
  Package,
  Route,
  ShieldCheck,
  Smartphone,
  Truck,
  Users,
  Wallet,
} from 'lucide-react';
import type { ProjectData } from '@/types/project';
import { CaseStudySidebar } from '@/components/CaseStudySidebar';
import { JourneyExplorer } from '@/components/moovable/JourneyExplorer';
import { RiderGallery } from '@/components/moovable/RiderGallery';

const NAV_ITEMS = [
  { id: 'context', label: 'Context & Problem' },
  { id: 'solution', label: 'Product Solution' },
  { id: 'journey', label: 'Product Overview' },
  { id: 'rider', label: 'Rider App' },
  { id: 'role', label: 'My Role' },
  { id: 'process', label: 'Design Process' },
  { id: 'decisions', label: 'Design Decisions' },
  { id: 'impact', label: 'Impact' },
  { id: 'reflection', label: 'Reflection' },
];

const CONTEXT_POINTS = [
  {
    title: 'Coordination',
    subtitle: 'Fragmented information',
    body: 'Shipment requests, rider updates and dispatch instructions can be spread across conversations, creating a need for centralised operational records.',
    Icon: Route,
  },
  {
    title: 'Visibility',
    subtitle: 'Different roles, different needs',
    body: 'Businesses need shipment visibility. Operators need fleet and dispatch control. Riders need actionable delivery information. Administrators need platform oversight.',
    Icon: Compass,
  },
  {
    title: 'Scale',
    subtitle: 'Manual work becomes complex',
    body: 'High-volume deliveries, region boundaries, hub coverage, pricing and integrations require structured workflows that can support more than a single shipment.',
    Icon: Layers,
  },
];

const ECOSYSTEM = [
  {
    label: 'Web portals',
    surfaces: [
      {
        title: 'Business Portal',
        body: 'Shipment creation, tracking and business delivery management.',
        Icon: Building2,
      },
      {
        title: 'Operator Portal',
        body: 'Fleet management, dispatch and delivery operations.',
        Icon: Truck,
      },
      {
        title: 'Admin Portal',
        body: 'Platform and operational oversight.',
        Icon: ShieldCheck,
      },
    ],
  },
  {
    label: 'Mobile apps',
    surfaces: [
      {
        title: 'Rider App',
        body: 'Assigned deliveries, communication and in-field updates.',
        Icon: Package,
      },
      {
        title: 'Business App',
        body: 'Shipment management and tracking on the go.',
        Icon: Smartphone,
      },
      {
        title: 'Operator App',
        body: 'Mobile access to operator and dispatch workflows.',
        Icon: Users,
      },
    ],
  },
];

const JOURNEY_STEPS = [
  {
    number: '01',
    title: 'Create',
    body: 'Business prepares shipment details, individually or in bulk.',
  },
  {
    number: '02',
    title: 'Coordinate',
    body: 'Operators manage coverage, fleet availability and dispatch.',
  },
  {
    number: '03',
    title: 'Deliver',
    body: 'Riders handle delivery and communicate operational updates.',
  },
  {
    number: '04',
    title: 'Track & reconcile',
    body: 'Teams review progress, delivery records and financial activity.',
  },
];

const RIDER_PRINCIPLES = [
  {
    title: 'Clear next actions',
    body: 'Each stage makes the current status and primary action visible, using task-focused bottom sheets, map context and distinct action states.',
    Icon: Compass,
  },
  {
    title: 'Evidence as part of the flow',
    body: 'Photo capture, review and optional notes connect proof to both pickup and delivery, helping the rider understand completion requirements.',
    Icon: Camera,
  },
  {
    title: 'Operational transparency',
    body: 'Trip history, earnings breakdowns, expense approval states and dispute status connect delivery work to the records riders need to review.',
    Icon: Wallet,
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Understand the operational reality',
    body: 'Study how shipments, rider communication, dispatch and fleet activities were coordinated, including WhatsApp-based processes. Interpret operational needs and identify where a digital workflow can create clearer responsibilities and visibility.',
  },
  {
    number: '02',
    title: 'Define the workflows and roles',
    body: 'Translate the operational activities into centralised user flows across the Business, Operator and Admin portals and mobile apps. Map which role needs to act, which information supports that action, and how work passes between participants.',
  },
  {
    number: '03',
    title: 'Design and maintain consistency',
    body: 'Develop the screens and modals required for each module, extend the existing design system, and reuse established components and interaction patterns. This supports consistency across the suite as its scope expands.',
  },
  {
    number: '04',
    title: 'Collaborate on implementation',
    body: 'Work with the development team to agree on feature behaviour, interpret requirements and document designs. Sprint planning, product demonstrations and feature reviews create opportunities to resolve questions before release.',
  },
  {
    number: '05',
    title: 'Review, validate and improve',
    body: 'Review implemented interfaces and functionality against the approved designs before formal QA. Raise discrepancies for correction and incorporate feedback from early organisational testing into subsequent design decisions.',
  },
];

const DECISIONS = [
  {
    number: '01',
    eyebrow: 'High-volume shipment creation',
    title: 'Bulk deliveries & CSV uploads',
    summary: 'Supporting businesses with repeated and large-volume shipment requests.',
    challenge:
      'Entering delivery information individually becomes increasingly demanding for organisations managing many shipments. A bulk workflow has to translate spreadsheet data into a structured product experience.',
    contribution:
      'I designed bulk shipment creation and CSV upload experiences, alongside shipment creation and tracking. I considered how users could provide the required information, understand the upload workflow and continue managing the resulting shipments.',
    feedback:
      'Veloura tested a shipment and shared feedback that informed changes to the bulk-shipment upload flow. That early validation brought an organisational user’s perspective into further design work.',
    Icon: Boxes,
  },
  {
    number: '02',
    eyebrow: 'Geospatial operations',
    title: 'Geofencing, regions & hubs',
    summary: 'Turning geographical rules into usable operational controls.',
    challenge:
      'Logistics involves physical locations and boundaries. Teams need to work with service areas, hubs and regions, while understanding how geographical coverage relates to delivery operations.',
    contribution:
      'I designed geofencing and hub-management experiences covering geographic boundaries, region management and operational coverage. I conducted independent research into complex geospatial design challenges to inform the experience.',
    feedback:
      'Make the relationship between locations, boundaries and operational coverage understandable. The interface needs to help users work with geographical information while retaining the context of their logistics responsibilities.',
    Icon: MapPinned,
  },
  {
    number: '03',
    eyebrow: 'Operational infrastructure',
    title: 'Pricing, wallets & integrations',
    summary: 'Designing across the financial and technical layers of the platform.',
    challenge:
      'A connected logistics system needs to support deliveries financially and technically. Pricing, balances, payouts and external integrations introduce different kinds of information and workflows.',
    contribution:
      'I designed distance- and location-based delivery pricing, wallets and payouts, API management, webhooks, partner integrations and developer settings.',
    feedback:
      'Present requirements in the context of the user’s task, maintain clear information hierarchy and use consistent interaction patterns across operational and configuration-heavy modules.',
    Icon: CircleDollarSign,
  },
];

const WIDER_SUITE = [
  {
    title: 'Shipment operations',
    body: 'Individual and bulk shipment creation, delivery tracking, delivery history and rider communication.',
    Icon: Package,
  },
  {
    title: 'Fleet & dispatch',
    body: 'Fleet management, operational coordination and dispatch workflows.',
    Icon: Truck,
  },
  {
    title: 'Coverage & hubs',
    body: 'Geofencing, geographic boundaries, region management and operational coverage.',
    Icon: MapPinned,
  },
  {
    title: 'Commercial tools',
    body: 'Distance- and location-based pricing, wallets, payouts and billing records.',
    Icon: Wallet,
  },
  {
    title: 'Technical integrations',
    body: 'API management, webhooks, partner integrations and developer settings.',
    Icon: Layers,
  },
  {
    title: 'Design system',
    body: 'Reusable components, consistent interactions and design documentation across the ecosystem.',
    Icon: ShieldCheck,
  },
];

function SectionHeading({ index, title }: { index: number; title: string }) {
  return (
    <div className="mb-8 flex items-baseline gap-4 border-b border-ios-separator pb-4">
      <span className="font-mono text-xs text-ios-tertiary">
        {String(index).padStart(2, '0')}
      </span>
      <h2 className="text-2xl font-bold tracking-tight text-ios-label sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}

function EcosystemMap() {
  return (
    <div className="overflow-hidden rounded-3xl bg-[#0B0B0E] text-white">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-[#FFD400] text-sm font-black text-[#0B0B0E]">
            M
          </span>
          <div>
            <p className="text-sm font-semibold">Moovable</p>
            <p className="text-xs text-white/50">
              Shared logistics workflows and operational information
            </p>
          </div>
        </div>
        <span className="rounded-full border border-white/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
          6 connected surfaces
        </span>
      </div>

      <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-2">
        {ECOSYSTEM.map((group) => (
          <div key={group.label}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FFD400]">
              {group.label}
            </p>
            <div className="mt-3 space-y-2">
              {group.surfaces.map(({ title, body, Icon }) => (
                <div
                  key={title}
                  className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition-colors hover:bg-white/[0.07]"
                >
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#FFD400]">
                    <Icon className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/45">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 px-6 py-4 text-[11px] leading-relaxed text-white/40 sm:px-8">
        Product-scope diagram illustrating the six connected experiences.
      </div>
    </div>
  );
}

export function MoovableCaseStudy({ project }: { project: ProjectData }) {
  const liveLink = project.links.find((link) => link.type === 'live');

  const meta = [
    { label: 'Role', value: project.role },
    { label: 'Timeline', value: project.timeline },
    { label: 'Scope', value: 'Web portals · Mobile apps' },
    { label: 'Collaboration', value: 'Six-person development team' },
  ];

  return (
    <>
      <header className="mb-16">
        <div className="mb-6 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ios-tertiary">
          <span className="inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#D6B900]" />
            Featured case study
          </span>
          <span className="text-ios-quaternary">/</span>
          <span>Logistics operating system</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div>
            <h1 className="font-ios text-6xl font-bold leading-[0.92] tracking-tight text-[#0B0B0E] sm:text-7xl lg:text-8xl">
              Moovable<span className="text-[#D6B900]">.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-xl leading-snug tracking-tight text-ios-label sm:text-2xl">
              Designing a connected operating system for the people who move goods across Africa.
            </p>
            <p className="mt-5 max-w-2xl leading-relaxed text-ios-secondary">
              From conversations and manual coordination to role-based logistics workflows, I led
              the design of a product ecosystem that connects businesses, logistics operators,
              riders and administrators.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              {liveLink && (
                <a
                  href={liveLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B0B0E] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_30px_-16px_rgba(0,0,0,0.7)] transition-all duration-200 hover:bg-black active:scale-[0.98]"
                >
                  Visit live project
                  <ArrowUpRight className="size-4" />
                </a>
              )}
              <a
                href="#rider"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-black/20 bg-transparent px-6 py-3.5 text-sm font-semibold text-[#0B0B0E] transition-all duration-200 hover:bg-black/[0.04] active:scale-[0.98]"
              >
                Explore the rider app
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ios-separator bg-ios-separator lg:grid-cols-1">
            {meta.map((row) => (
              <div key={row.label} className="bg-white p-4">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ios-tertiary">
                  {row.label}
                </dt>
                <dd className="mt-1 text-sm leading-snug text-ios-label">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-ios-separator bg-[#0B0B0E] shadow-ios">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="size-2 rounded-full bg-white/20" />
              <span className="size-2 rounded-full bg-white/20" />
              <span className="size-2 rounded-full bg-white/20" />
              <span className="ml-2 rounded-full bg-white/[0.07] px-3 py-1 font-mono text-[10px] text-white/45">
                getmoovable.com
              </span>
            </div>
            <div className="relative aspect-[1400/1283] w-full overflow-hidden">
              <Image
                src="/images/projects/moovabletech/homepage.jpg"
                alt="Moovable’s public homepage with shipping containers, logistics vehicles and the headline Africa moves. Moovable powers it."
                fill
                priority
                className="object-cover object-top"
                sizes="100vw"
              />
            </div>
          </div>
          <figcaption className="mt-3 text-xs leading-relaxed text-ios-tertiary">
            Moovable’s current public homepage · Captured 26 November 2026.
          </figcaption>
        </figure>

        <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-ios-separator bg-ios-separator sm:grid-cols-3">
          {[
            { value: '450+', label: 'Major screens and modals designed' },
            { value: '6', label: 'Connected product surfaces' },
            { value: '6', label: 'Developers collaborating on the product' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white p-5">
              <p className="text-3xl font-bold tracking-tight text-ios-label">{stat.value}</p>
              <p className="mt-1 text-xs leading-relaxed text-ios-tertiary">{stat.label}</p>
            </div>
          ))}
        </div>
      </header>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,240px)_minmax(0,1fr)] lg:gap-16">
        <CaseStudySidebar meta={[]} links={project.links} items={NAV_ITEMS} />

        <div className="min-w-0 space-y-20">
          {/* Context & problem */}
          <section id="context" className="scroll-mt-28">
            <SectionHeading index={1} title="Context & problem" />
            <p className="max-w-3xl text-xl leading-relaxed text-ios-label sm:text-2xl">
              Logistics is a chain of human decisions.
            </p>
            <p className="mt-5 max-w-3xl leading-relaxed text-ios-secondary">
              Moving goods reliably requires several independent actors to coordinate the same
              delivery, often across different locations, devices and levels of operational
              responsibility.
            </p>
            <p className="mt-4 max-w-3xl leading-relaxed text-ios-secondary">
              At Moovable, the starting point was existing logistics activity coordinated through
              WhatsApp and other manual processes. Shipment details, rider communication, dispatch
              decisions and tracking updates lived across conversations. This made a shared
              understanding of each delivery difficult to maintain as activity grew.
            </p>
            <p className="mt-4 max-w-3xl leading-relaxed text-ios-secondary">
              My challenge was to translate the operational reality into a product structure that
              would be understandable to each participant, while supporting more complex
              requirements such as bulk shipments, fleet operations, geographical coverage, pricing
              and financial workflows.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {CONTEXT_POINTS.map(({ title, subtitle, body, Icon }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-ios-separator bg-white p-5"
                >
                  <span className="flex size-9 items-center justify-center rounded-full bg-[#FFD400]/25 text-[#0B0B0E]">
                    <Icon className="size-4" />
                  </span>
                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-ios-tertiary">
                    {title}
                  </p>
                  <h3 className="mt-1 text-base font-semibold tracking-tight text-ios-label">
                    {subtitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ios-tertiary">{body}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-3xl bg-[#0B0B0E] p-7 text-white sm:p-9">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FFD400]">
                The design problem
              </p>
              <p className="mt-3 max-w-3xl text-xl font-medium leading-snug text-white sm:text-2xl">
                How might a logistics platform make every delivery understandable to every role
                involved, without flattening the different responsibilities each role carries?
              </p>
            </div>
          </section>

          {/* Product solution */}
          <section id="solution" className="scroll-mt-28">
            <SectionHeading index={2} title="Product solution" />
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end">
              <div>
                <h3 className="text-3xl font-bold tracking-tight text-ios-label sm:text-4xl">
                  One system. Six experiences.
                </h3>
                <p className="mt-4 max-w-2xl leading-relaxed text-ios-secondary">
                  Moovable brings the operational lifecycle into a connected, role-based logistics
                  platform.
                </p>
                <p className="mt-3 max-w-2xl leading-relaxed text-ios-secondary">
                  The product suite spans three web portals and three mobile apps. Each experience
                  is tailored to a particular operational context, with a shared product language
                  to connect the workflows that span multiple roles.
                </p>
              </div>
              <div className="rounded-2xl border border-ios-separator bg-ios-grouped p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ios-tertiary">
                  Scope at a glance
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white p-3">
                    <p className="text-2xl font-bold tracking-tight text-ios-label">3</p>
                    <p className="mt-0.5 text-xs text-ios-tertiary">Web portals</p>
                  </div>
                  <div className="rounded-xl bg-white p-3">
                    <p className="text-2xl font-bold tracking-tight text-ios-label">3</p>
                    <p className="mt-0.5 text-xs text-ios-tertiary">Mobile apps</p>
                  </div>
                  <div className="rounded-xl bg-[#0B0B0E] p-3 text-white">
                    <p className="text-2xl font-bold tracking-tight text-[#FFD400]">450+</p>
                    <p className="mt-0.5 text-xs text-white/50">Screens & modals</p>
                  </div>
                  <div className="rounded-xl bg-white p-3">
                    <p className="text-2xl font-bold tracking-tight text-ios-label">1</p>
                    <p className="mt-0.5 text-xs text-ios-tertiary">Shared product language</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <EcosystemMap />
            </div>

            <div className="mt-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ios-tertiary">
                How the experience comes together
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ios-tertiary">
                A high-level view of the delivery journey and the responsibilities the product
                supports.
              </p>
              <div className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-ios-separator bg-ios-separator sm:grid-cols-2 lg:grid-cols-4">
                {JOURNEY_STEPS.map((step) => (
                  <div key={step.number} className="bg-white p-5">
                    <p className="font-mono text-[11px] font-semibold text-[#9A8500]">
                      {step.number}
                    </p>
                    <h4 className="mt-2 text-base font-semibold tracking-tight text-ios-label">
                      {step.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-ios-tertiary">{step.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive product overview */}
          <section id="journey" className="scroll-mt-28">
            <SectionHeading index={3} title="Interactive product overview" />
            <h3 className="text-3xl font-bold tracking-tight text-ios-label sm:text-4xl">
              From shipment to delivery.
            </h3>
            <p className="mt-4 max-w-3xl leading-relaxed text-ios-secondary">
              Operators coordinate shipment requests, fleet availability, dispatch, and delivery
              tracking in a connected workflow. Explore a representative delivery journey through
              the roles and information involved.
            </p>
            <div className="mt-8">
              <JourneyExplorer />
            </div>
          </section>

          {/* Rider app */}
          <section id="rider" className="scroll-mt-28">
            <SectionHeading index={4} title="Mobile product design" />
            <h3 className="text-3xl font-bold tracking-tight text-ios-label sm:text-4xl">
              A day in the life of a rider.
            </h3>
            <p className="mt-4 max-w-3xl leading-relaxed text-ios-secondary">
              The Rider App brings delivery actions, trip evidence and everyday earnings information
              into one focused mobile experience.
            </p>
            <p className="mt-3 max-w-3xl leading-relaxed text-ios-secondary">
              As a connected surface of Moovable, the app needs to make the next action clear as
              riders move through a delivery. I designed states for availability, trip offers,
              arrival, photo evidence, completion and the surrounding operational needs of a rider.
            </p>

            <div className="mt-8">
              <RiderGallery />
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {RIDER_PRINCIPLES.map(({ title, body, Icon }) => (
                <div key={title} className="rounded-2xl border border-ios-separator bg-white p-5">
                  <span className="flex size-9 items-center justify-center rounded-full bg-[#FFD400]/25 text-[#0B0B0E]">
                    <Icon className="size-4" />
                  </span>
                  <h4 className="mt-3 text-base font-semibold tracking-tight text-ios-label">
                    {title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-ios-tertiary">{body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* My role */}
          <section id="role" className="scroll-mt-28">
            <SectionHeading index={5} title="My involvement" />
            <h3 className="text-3xl font-bold tracking-tight text-ios-label sm:text-4xl">
              Leading design. Owning the product.
            </h3>
            <p className="mt-4 max-w-3xl leading-relaxed text-ios-secondary">
              My role combines end-to-end product design with Product Owner responsibilities. I work
              across the product lifecycle, translating operational requirements into usable
              experiences and helping the team agree on what to build.
            </p>
            <p className="mt-3 max-w-3xl leading-relaxed text-ios-secondary">
              Since joining in January 2026, I have designed 450+ major screens and modals across
              multi-module portals and role-based mobile experiences. I also extend an existing
              design system, maintain reusable components and collaborate with a six-person
              development team to turn designs into implemented product behaviour.
            </p>

            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-ios-separator bg-white p-6">
                <div className="flex items-center gap-2">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#0B0B0E] text-[#FFD400]">
                    <Compass className="size-4" />
                  </span>
                  <h4 className="text-lg font-semibold tracking-tight text-ios-label">
                    Lead Product Designer
                  </h4>
                </div>
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-ios-tertiary">
                  Design responsibilities
                </p>
                <ul className="mt-3 space-y-2.5">
                  {[
                    'Translate operational research into user flows, information architecture and interfaces.',
                    'Design responsive and role-specific workflows across six product surfaces.',
                    'Explore complex geospatial interactions through independent research.',
                    'Extend the existing design system, component library and interaction patterns.',
                    'Document designs and review implementation fidelity before formal QA.',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ios-secondary"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-[#9A8500]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-ios-separator bg-white p-6">
                <div className="flex items-center gap-2">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#FFD400] text-[#0B0B0E]">
                    <Users className="size-4" />
                  </span>
                  <h4 className="text-lg font-semibold tracking-tight text-ios-label">
                    Product Owner
                  </h4>
                </div>
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-ios-tertiary">
                  Product responsibilities
                </p>
                <ul className="mt-3 space-y-2.5">
                  {[
                    'Interpret requirements with stakeholders and clarify expected feature behaviour.',
                    'Contribute to feature prioritisation and product roadmap conversations.',
                    'Work with developers on user flows, specifications and implementation decisions.',
                    'Participate in sprint planning, product demonstrations and feature reviews.',
                    'Help make release decisions and request corrections when implementation diverges from agreed designs.',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ios-secondary"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-[#9A8500]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Design process */}
          <section id="process" className="scroll-mt-28">
            <SectionHeading index={6} title="Approach & design process" />
            <h3 className="text-3xl font-bold tracking-tight text-ios-label sm:text-4xl">
              From operational research to delivery.
            </h3>
            <p className="mt-4 max-w-3xl leading-relaxed text-ios-secondary">
              A logistics operating system requires continual work across research, interaction
              design, requirements and engineering. My approach connects those activities so the
              design can evolve alongside the product.
            </p>

            <div className="mt-8 space-y-0">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="grid gap-3 border-t border-ios-separator py-6 sm:grid-cols-[72px_minmax(0,1fr)] sm:gap-8"
                >
                  <p className="font-mono text-sm font-semibold text-[#9A8500]">{step.number}</p>
                  <div>
                    <h4 className="text-lg font-semibold tracking-tight text-ios-label">
                      {step.title}
                    </h4>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ios-secondary">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Design decisions */}
          <section id="decisions" className="scroll-mt-28">
            <SectionHeading index={7} title="Design decisions & product detail" />
            <h3 className="text-3xl font-bold tracking-tight text-ios-label sm:text-4xl">
              Making complex operations usable.
            </h3>
            <p className="mt-4 max-w-3xl leading-relaxed text-ios-secondary">
              Beyond the main delivery journey, I designed modules that address the operational,
              financial and technical needs of a logistics business. Three areas illustrate the
              depth of that work.
            </p>

            <div className="mt-8 space-y-4">
              {DECISIONS.map(({ number, eyebrow, title, summary, challenge, contribution, feedback, Icon }) => (
                <article
                  key={number}
                  className="overflow-hidden rounded-3xl border border-ios-separator bg-white"
                >
                  <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                    <div className="bg-[#F7F7F3] p-6 sm:p-8">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs font-semibold text-[#9A8500]">
                          {number}
                        </span>
                        <span className="flex size-9 items-center justify-center rounded-full bg-[#0B0B0E] text-[#FFD400]">
                          <Icon className="size-4" />
                        </span>
                      </div>
                      <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.14em] text-ios-tertiary">
                        {eyebrow}
                      </p>
                      <h4 className="mt-2 text-2xl font-bold tracking-tight text-ios-label">
                        {title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-ios-tertiary">{summary}</p>
                    </div>

                    <div className="grid gap-5 p-6 sm:p-8">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ios-tertiary">
                          The challenge
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ios-secondary">
                          {challenge}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ios-tertiary">
                          My contribution
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ios-secondary">
                          {contribution}
                        </p>
                      </div>
                      <div className="rounded-xl border-l-2 border-[#FFD400] bg-[#FFFBEA] p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A6800]">
                          {number === '01' ? 'What changed through feedback' : 'The design focus'}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ios-secondary">
                          {feedback}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ios-tertiary">
                Work across the wider suite
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ios-tertiary">
                Selected modules and responsibilities from the product design scope.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {WIDER_SUITE.map(({ title, body, Icon }) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-ios-separator bg-white p-5"
                  >
                    <Icon className="size-4 text-[#9A8500]" />
                    <h4 className="mt-3 text-sm font-semibold text-ios-label">{title}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-ios-tertiary">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Impact */}
          <section id="impact" className="scroll-mt-28">
            <SectionHeading index={8} title="Validation & impact" />
            <h3 className="text-3xl font-bold tracking-tight text-ios-label sm:text-4xl">
              Designed for real operations.
            </h3>
            <p className="mt-4 max-w-3xl leading-relaxed text-ios-secondary">
              Early organisational use and adoption provided a real-world context for the product’s
              continued development.
            </p>
            <p className="mt-3 max-w-3xl leading-relaxed text-ios-secondary">
              Veloura tested a shipment and provided feedback that informed changes to the
              bulk-shipment upload flow. M-KOPA and Veloura signed agreements to adopt the platform.
              These are early signals of organisational interest alongside the ongoing product work.
            </p>

            <div className="mt-8 rounded-3xl bg-[#0B0B0E] p-6 text-white sm:p-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FFD400]">
                Reported platform operating scale
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-5">
                  <p className="text-4xl font-bold tracking-tight text-white">₦2B+</p>
                  <p className="mt-1 text-sm font-semibold text-white">Goods moved through Moovable</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/45">
                    Reported cumulative goods value handled through the platform.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-5">
                  <p className="text-4xl font-bold tracking-tight text-white">₦14M+</p>
                  <p className="mt-1 text-sm font-semibold text-white">Goods value every two weeks</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/45">
                    Reported value of goods processed by the platform in a two-week period.
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-white/40">
                Reported in my CV. These figures describe platform-wide goods value and do not
                represent company revenue.
              </p>
            </div>

            <div className="mt-4 rounded-2xl border border-ios-separator bg-white p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ios-tertiary">
                Public platform figures
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {[
                  ['2,000+', 'Pilot shipments processed'],
                  ['70+', 'Verified operators'],
                  ['72%', 'Operators active after three months'],
                ].map(([value, label]) => (
                  <div key={label}>
                    <p className="text-3xl font-bold tracking-tight text-ios-label">{value}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ios-tertiary">{label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-ios-tertiary">
                Reported on Moovable’s public homepage, reviewed 26 November 2026. These are
                platform-level figures. Design-specific outcome measurement is separate.
              </p>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-ios-separator bg-white p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ios-tertiary">
                  Design delivery
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ios-secondary">
                  450+ major screens and modals spanning six connected surfaces, with reusable
                  interaction patterns and an extended design system.
                </p>
              </div>
              <div className="rounded-2xl border border-ios-separator bg-white p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ios-tertiary">
                  Product delivery & learning
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ios-secondary">
                  Requirements collaboration, sprint involvement, implementation reviews and early
                  customer feedback inform continuous refinement.
                </p>
              </div>
            </div>
          </section>

          {/* Reflection */}
          <section id="reflection" className="scroll-mt-28">
            <SectionHeading index={9} title="Reflection" />
            <h3 className="text-3xl font-bold tracking-tight text-ios-label sm:text-4xl">
              The work of connecting the dots.
            </h3>
            <p className="mt-4 max-w-3xl leading-relaxed text-ios-secondary">
              This project reinforces how important it is to understand the operations behind an
              interface. Each role needs a clear experience for its own responsibilities, and the
              connections between those experiences are just as important.
            </p>
            <p className="mt-3 max-w-3xl leading-relaxed text-ios-secondary">
              Combining product ownership and design gives me the opportunity to work across the
              requirements, interface decisions, technical collaboration and implementation review
              that turn a complex product into a coherent experience. Moovable is an ongoing
              project, and continued customer feedback remains part of the product’s development.
            </p>

            <div className="mt-8 rounded-3xl border border-ios-separator bg-[#F7F7F3] p-7 sm:p-9">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ios-tertiary">
                Moovable
              </p>
              <p className="mt-2 max-w-2xl text-xl font-semibold leading-snug tracking-tight text-ios-label sm:text-2xl">
                One system, six experiences, built around the people who move goods across Africa.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                {liveLink && (
                  <a
                    href={liveLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B0B0E] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-black active:scale-[0.98]"
                  >
                    Visit live project
                    <ArrowUpRight className="size-4" />
                  </a>
                )}
                <a
                  href="#rider"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-black/20 bg-transparent px-6 py-3.5 text-sm font-semibold text-[#0B0B0E] transition-all duration-200 hover:bg-black/[0.04] active:scale-[0.98]"
                >
                  Revisit the rider flow
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
