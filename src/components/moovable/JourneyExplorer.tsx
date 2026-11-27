'use client';

import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

const ACCENT = '#FFD400';

type JourneyStep = {
  tab: string;
  role: string;
  title: string;
  body: string;
  status: string;
  bullets: string[];
  route: [string, string];
  meta: [string, string][];
  eta: string;
  marker: number;
};

const STEPS: JourneyStep[] = [
  {
    tab: 'Receive request',
    role: 'Business → Operator',
    title: 'Receive a shipment request',
    body: 'A business creates a request and the operator reviews the delivery requirements in context before deciding how to fulfil it.',
    status: 'Request received',
    bullets: [
      'Pickup and drop-off details arrive as one shared record.',
      'Cargo, service level and timing sit alongside the route.',
      'The operator can review coverage before accepting the work.',
    ],
    route: ['Apapa, Lagos', 'Ikeja, Lagos'],
    meta: [
      ['Cargo', '3 pallets · 480 kg'],
      ['Service', 'Same-day delivery'],
      ['Quote', '₦42,000'],
    ],
    eta: 'Awaiting operator',
    marker: 0,
  },
  {
    tab: 'Coordinate dispatch',
    role: 'Operator → Rider',
    title: 'Coordinate the dispatch',
    body: 'The operator checks fleet availability, assigns a rider and confirms the vehicle against the delivery requirements.',
    status: 'Rider assigned',
    bullets: [
      'Fleet availability and coverage inform the assignment.',
      'The rider receives the trip with the information needed to act.',
      'Dispatch status stays visible to the operator and the business.',
    ],
    route: ['Apapa, Lagos', 'Ikeja, Lagos'],
    meta: [
      ['Vehicle', '6-tonne truck'],
      ['Rider', 'Assigned · 08:10'],
      ['Coverage', 'Within service area'],
    ],
    eta: 'Pickup in 24 min',
    marker: 1,
  },
  {
    tab: 'Track delivery',
    role: 'Rider → Business',
    title: 'Track the delivery as it moves',
    body: 'The rider updates each stage from the road while the business follows progress, evidence and the expected arrival time.',
    status: 'In transit',
    bullets: [
      'Pickup, transit and delivery updates share one timeline.',
      'Photo evidence connects proof to the delivery record.',
      'The business sees status without calling the driver.',
    ],
    route: ['Apapa, Lagos', 'Ikeja, Lagos'],
    meta: [
      ['Status', 'Picked up · 09:04'],
      ['Proof', 'Pickup photo captured'],
      ['ETA', '10:32 · On time'],
    ],
    eta: '18 min to destination',
    marker: 2,
  },
  {
    tab: 'Review outcome',
    role: 'Operator & Business',
    title: 'Review the outcome and reconcile',
    body: 'Once delivery is confirmed, the operational record and financial activity come together for review by both sides.',
    status: 'Delivered',
    bullets: [
      'Delivery evidence and timestamps remain attached to the trip.',
      'Teams review the outcome against the agreed service.',
      'Financial records reflect the completed delivery.',
    ],
    route: ['Apapa, Lagos', 'Ikeja, Lagos'],
    meta: [
      ['Delivered', '10:28 · 6 min early'],
      ['Proof', 'Delivery photo captured'],
      ['Fare', '₦42,000 reconciled'],
    ],
    eta: 'Delivery complete',
    marker: 3,
  },
];

function RouteMap({ step }: { step: JourneyStep }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-[#E7ECE7]">
      <div className="relative aspect-[4/3] w-full">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 300"
          className="absolute inset-0 size-full"
          preserveAspectRatio="none"
        >
          <rect width="400" height="300" fill="#E7ECE7" />
          <g stroke="#FFFFFF" strokeLinecap="round">
            <path d="M-20 78 L420 40" strokeWidth="22" />
            <path d="M-30 214 L430 168" strokeWidth="16" />
            <path d="M76 -20 L118 320" strokeWidth="18" />
            <path d="M278 -20 L242 320" strokeWidth="14" />
            <path d="M-20 132 L420 112" strokeWidth="8" strokeOpacity="0.8" />
          </g>
          <g stroke="#CBD5CB" strokeWidth="1.2">
            <path d="M0 46 H400 M0 112 H400 M0 168 H400 M0 250 H400" />
            <path d="M44 0 V300 M170 0 V300 M340 0 V300" />
          </g>
          <path
            d="M74 236 C 128 206, 136 154, 196 146 S 274 116, 326 62"
            fill="none"
            stroke={ACCENT}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="1 12"
          />
          <path
            d="M74 236 C 128 206, 136 154, 196 146 S 274 116, 326 62"
            fill="none"
            stroke="#0B0B0E"
            strokeOpacity="0.16"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            d="M74 236 C 128 206, 136 154, 196 146 S 274 116, 326 62"
            fill="none"
            stroke={ACCENT}
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>

        <span className="absolute left-[13%] top-[73%] flex size-9 items-center justify-center rounded-full border-4 border-white bg-[#0B0B0E] text-[10px] font-bold text-white shadow-lg">
          A
        </span>
        <span className="absolute left-[78%] top-[16%] flex size-9 items-center justify-center rounded-full border-4 border-white bg-[#0B0B0E] text-[10px] font-bold text-[#FFD400] shadow-lg">
          B
        </span>
        <span
          className="absolute flex size-5 items-center justify-center rounded-full border-[3px] border-white shadow-lg transition-all duration-500"
          style={{
            left: ['49%', '20%', '62%', '78%'][step.marker],
            top: ['43%', '71%', '39%', '16%'][step.marker],
            backgroundColor: ACCENT,
          }}
        >
          <span className="size-1.5 rounded-full bg-[#0B0B0E]" />
        </span>

        <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-semibold text-[#0B0B0E] shadow-sm backdrop-blur">
          {step.status}
        </div>
        <div className="absolute bottom-3 right-3 rounded-full bg-[#0B0B0E] px-3 py-1.5 text-[10px] font-semibold text-white shadow-lg">
          {step.eta}
        </div>
      </div>
    </div>
  );
}

export function JourneyExplorer() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];
  const next = () => setActive((current) => (current + 1) % STEPS.length);
  const previous = () => setActive((current) => (current - 1 + STEPS.length) % STEPS.length);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {STEPS.map((item, index) => {
          const isActive = index === active;
          return (
            <button
              key={item.tab}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(index)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-[#0B0B0E] text-white shadow-sm'
                  : 'border border-black/15 bg-transparent text-[#0B0B0E] hover:bg-[#0B0B0E]/[0.04]'
              }`}
            >
              <span
                className={`flex size-4 items-center justify-center rounded-full text-[9px] ${
                  isActive ? 'bg-[#FFD400] text-[#0B0B0E]' : 'bg-black/[0.06] text-black/60'
                }`}
              >
                {index + 1}
              </span>
              {item.tab}
            </button>
          );
        })}
      </div>

      <div className="mt-5 overflow-hidden rounded-3xl border border-black/10 bg-white">
        <div className="grid gap-0 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#FFD400] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#0B0B0E]">
                {step.role}
              </span>
              <span className="rounded-full border border-black/10 px-3 py-1 text-[10px] font-semibold text-black/55">
                {step.status}
              </span>
            </div>

            <p className="mt-7 font-mono text-[11px] text-black/40">
              Step {String(active + 1).padStart(2, '0')} / 04
            </p>
            <h3 className="mt-2 max-w-[22ch] text-2xl font-bold tracking-tight text-[#0B0B0E] sm:text-3xl">
              {step.title}
            </h3>
            <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-black/60">
              {step.body}
            </p>

            <ul className="mt-5 space-y-2.5">
              {step.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-black/65">
                  <span className="mt-2 block size-1.5 shrink-0 rounded-full bg-[#0B0B0E]" />
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex items-center gap-2 pt-7">
              <button
                type="button"
                onClick={previous}
                aria-label="Previous step"
                className="flex size-10 items-center justify-center rounded-full border border-black/15 text-[#0B0B0E] transition-colors hover:bg-[#0B0B0E]/[0.04]"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={next}
                className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0E] px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                Next step
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>

          <div className="border-t border-black/10 bg-[#F7F7F3] p-4 sm:p-6 lg:border-l lg:border-t-0">
            <RouteMap step={step} />

            <div className="mt-4 grid gap-2 rounded-2xl border border-black/10 bg-white p-4">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#0B0B0E]" />
                <div className="grid flex-1 gap-2">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-black/40">
                      Pickup
                    </p>
                    <p className="text-xs font-semibold text-[#0B0B0E]">{step.route[0]}</p>
                  </div>
                  <div className="flex items-center gap-2 text-black/30">
                    <span className="h-px flex-1 bg-black/10" />
                    <ArrowRight className="size-3" />
                  </div>
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-black/40">
                      Destination
                    </p>
                    <p className="text-xs font-semibold text-[#0B0B0E]">{step.route[1]}</p>
                  </div>
                </div>
              </div>

              <dl className="mt-2 grid grid-cols-3 gap-2 border-t border-black/10 pt-3">
                {step.meta.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[9px] font-semibold uppercase tracking-[0.1em] text-black/40">
                      {label}
                    </dt>
                    <dd className="mt-0.5 text-[11px] font-semibold leading-snug text-[#0B0B0E]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-black/45">
        A conceptual walkthrough of the product workflow, based on the documented design scope and
        public product information. No live shipment is created.
      </p>
    </div>
  );
}
