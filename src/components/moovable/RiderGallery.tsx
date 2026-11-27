'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  FileText,
  HelpCircle,
  History,
  MapPin,
  MessageCircle,
  Navigation,
  Package,
  Plus,
  Receipt,
  ShieldCheck,
  Smartphone,
  Star,
  User,
  Wallet,
} from 'lucide-react';

const ACCENT = '#FFD400';
const INK = '#0B0B0E';

type ScreenKind =
  | 'home'
  | 'request'
  | 'navigate'
  | 'proof'
  | 'confirm'
  | 'complete'
  | 'history'
  | 'trip-detail'
  | 'dispute'
  | 'issue-report'
  | 'wallet'
  | 'earnings'
  | 'expenses'
  | 'help'
  | 'chat'
  | 'preferences';

type RiderScreen = {
  id: string;
  label: string;
  title: string;
  body: string;
  kind: ScreenKind;
  phase?: 'pickup' | 'dropoff';
};

type Workflow = {
  id: string;
  label: string;
  intro: string;
  screens: RiderScreen[];
};

const WORKFLOWS: Workflow[] = [
  {
    id: 'trip',
    label: 'Trip journey',
    intro: 'The core delivery flow, from going online to completing a trip with proof.',
    screens: [
      {
        id: 'go-online',
        label: 'Go online',
        title: 'Go online',
        body: 'The dashboard makes availability visible with a clear online toggle, daily trip count, earnings and online time.',
        kind: 'home',
      },
      {
        id: 'request',
        label: 'Review a trip request',
        title: 'Review a trip request',
        body: 'Pickup, destination and expected earnings are presented together so the rider can decide quickly.',
        kind: 'request',
      },
      {
        id: 'navigate-pickup',
        label: 'Navigate to pickup',
        title: 'Navigate to pickup',
        body: 'Map context, distance and arrival time keep the next physical action clear while the rider is moving.',
        kind: 'navigate',
        phase: 'pickup',
      },
      {
        id: 'proof-pickup',
        label: 'Capture proof of pickup',
        title: 'Capture proof of pickup',
        body: 'The camera flow frames the evidence and keeps optional notes close to the moment of capture.',
        kind: 'proof',
        phase: 'pickup',
      },
      {
        id: 'confirm-pickup',
        label: 'Confirm pickup',
        title: 'Confirm pickup',
        body: 'A short checklist and a single confirmation action make the handover explicit before transit begins.',
        kind: 'confirm',
        phase: 'pickup',
      },
      {
        id: 'navigate-dropoff',
        label: 'Navigate to destination',
        title: 'Navigate to destination',
        body: 'The same navigation language carries the rider through the delivery leg without changing context.',
        kind: 'navigate',
        phase: 'dropoff',
      },
      {
        id: 'proof-dropoff',
        label: 'Capture proof of delivery',
        title: 'Capture proof of delivery',
        body: 'Delivery evidence is captured at the destination and attached to the same trip record.',
        kind: 'proof',
        phase: 'dropoff',
      },
      {
        id: 'confirm-delivery',
        label: 'Confirm delivery',
        title: 'Confirm delivery',
        body: 'The final confirmation closes the operational loop and makes completion visible to the business.',
        kind: 'confirm',
        phase: 'dropoff',
      },
      {
        id: 'complete',
        label: 'Delivery complete',
        title: 'Delivery complete',
        body: 'A clear completion state connects the finished trip to earnings and the rider’s delivery history.',
        kind: 'complete',
      },
    ],
  },
  {
    id: 'history',
    label: 'History & exceptions',
    intro: 'The records and exception states a rider needs after the delivery is over.',
    screens: [
      {
        id: 'trip-history',
        label: 'Trip history',
        title: 'Trip history',
        body: 'Completed and cancelled trips are grouped with dates, routes and amounts so the rider can review recent work.',
        kind: 'history',
      },
      {
        id: 'trip-detail',
        label: 'Trip details',
        title: 'Trip details',
        body: 'A trip record brings the route, timeline, evidence and fare together in one place.',
        kind: 'trip-detail',
      },
      {
        id: 'dispute-status',
        label: 'Dispute status',
        title: 'Dispute status',
        body: 'When something goes wrong, the rider can see that an issue is under review and what happens next.',
        kind: 'dispute',
      },
      {
        id: 'report-issue',
        label: 'Report an issue',
        title: 'Report an issue',
        body: 'Reporting stays structured with issue categories, notes and attachments rather than an open-ended message.',
        kind: 'issue-report',
      },
    ],
  },
  {
    id: 'wallet',
    label: 'Wallet & expenses',
    intro: 'Everyday earnings, balances and expense states connected to completed delivery work.',
    screens: [
      {
        id: 'wallet',
        label: 'Wallet',
        title: 'Wallet',
        body: 'Available balance, payouts and recent transactions give riders a clear financial overview.',
        kind: 'wallet',
      },
      {
        id: 'earnings',
        label: 'Earnings breakdown',
        title: 'Earnings breakdown',
        body: 'Earnings are separated by trip income, incentives and deductions so the total is understandable.',
        kind: 'earnings',
      },
      {
        id: 'expenses',
        label: 'Expenses & approvals',
        title: 'Expenses & approvals',
        body: 'Expense claims show approval status and the evidence attached to each request.',
        kind: 'expenses',
      },
    ],
  },
  {
    id: 'support',
    label: 'Support & preferences',
    intro: 'The surrounding operational needs that help a rider keep working with confidence.',
    screens: [
      {
        id: 'help',
        label: 'Help centre',
        title: 'Help centre',
        body: 'Common operational questions are organised by topic so riders can solve routine problems without waiting.',
        kind: 'help',
      },
      {
        id: 'chat',
        label: 'Support chat',
        title: 'Support chat',
        body: 'When a conversation is needed, support keeps the trip context and the message thread together.',
        kind: 'chat',
      },
      {
        id: 'preferences',
        label: 'Profile & preferences',
        title: 'Profile & preferences',
        body: 'Profile details, notifications and account settings sit in a familiar, low-friction structure.',
        kind: 'preferences',
      },
    ],
  },
];

function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`flex items-center justify-between px-5 pb-2 pt-2 text-[9px] font-semibold ${
        dark ? 'text-white' : 'text-[#0B0B0E]'
      }`}
    >
      <span>9:41</span>
      <div className="flex items-center gap-1">
        <span className="inline-block h-2 w-3 rounded-[2px] border border-current" />
        <span className="inline-block h-2 w-2 rounded-full bg-current" />
        <span className="inline-block h-2 w-4 rounded-[2px] bg-current" />
      </div>
    </div>
  );
}

function MapCanvas({ route = true, dark = false }: { route?: boolean; dark?: boolean }) {
  return (
    <div className={`absolute inset-0 ${dark ? 'bg-[#1A1D1A]' : 'bg-[#E8ECE6]'}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 300 540"
        preserveAspectRatio="none"
        className="size-full"
      >
        <rect width="300" height="540" fill={dark ? '#1A1D1A' : '#E8ECE6'} />
        <g stroke={dark ? '#2A2E2A' : '#FFFFFF'} strokeLinecap="round">
          <path d="M-20 92 L320 64" strokeWidth="18" />
          <path d="M-20 248 L320 214" strokeWidth="13" />
          <path d="M-20 418 L320 386" strokeWidth="16" />
          <path d="M42 -20 L70 560" strokeWidth="14" />
          <path d="M218 -20 L190 560" strokeWidth="12" />
        </g>
        <g stroke={dark ? '#242824' : '#CFD7CF'} strokeWidth="1">
          <path d="M0 160 H300 M0 330 H300 M0 480 H300" />
          <path d="M124 0 V540" strokeDasharray="4 6" />
        </g>
        {route && (
          <>
            <path
              d="M70 424 C 114 372, 108 306, 156 286 S 210 224, 232 136"
              fill="none"
              stroke={ACCENT}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="70" cy="424" r="7" fill={INK} stroke="#fff" strokeWidth="3" />
            <circle cx="232" cy="136" r="7" fill={ACCENT} stroke={INK} strokeWidth="3" />
          </>
        )}
      </svg>
    </div>
  );
}

function PhoneShell({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-[288px] rounded-[2.35rem] border-[7px] border-[#0B0B0E] bg-[#0B0B0E] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.55)]">
      <div
        className={`relative h-[540px] overflow-hidden rounded-[1.85rem] ${
          dark ? 'bg-[#0B0B0E]' : 'bg-[#F7F7F3]'
        }`}
      >
        <div className="absolute left-1/2 top-2 z-30 h-4 w-20 -translate-x-1/2 rounded-full bg-[#0B0B0E]" />
        {children}
      </div>
    </div>
  );
}

function BottomNav({ active = 'home' }: { active?: string }) {
  const items = [
    { id: 'home', label: 'Home', Icon: Navigation },
    { id: 'trips', label: 'Trips', Icon: History },
    { id: 'wallet', label: 'Wallet', Icon: Wallet },
    { id: 'profile', label: 'Profile', Icon: User },
  ];
  return (
    <div className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between rounded-2xl border border-black/5 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur">
      {items.map(({ id, label, Icon }) => (
        <span
          key={id}
          className={`flex flex-col items-center gap-0.5 text-[8px] font-semibold ${
            active === id ? 'text-[#0B0B0E]' : 'text-black/35'
          }`}
        >
          <span
            className={`flex size-6 items-center justify-center rounded-full ${
              active === id ? 'bg-[#FFD400]' : ''
            }`}
          >
            <Icon className="size-3.5" />
          </span>
          {label}
        </span>
      ))}
    </div>
  );
}

function MiniButton({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div
      className={`flex h-9 items-center justify-center rounded-xl text-[10px] font-bold ${
        dark ? 'bg-[#0B0B0E] text-white' : 'bg-[#FFD400] text-[#0B0B0E]'
      }`}
    >
      {children}
    </div>
  );
}

function PreviewHome() {
  return (
    <>
      <MapCanvas route={false} />
      <div className="relative z-10 flex h-full flex-col">
        <StatusBar />
        <div className="mx-3 mt-1 flex items-center justify-between rounded-2xl border border-black/5 bg-white/95 p-3 shadow-sm backdrop-blur">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-full bg-[#0B0B0E] text-[10px] font-bold text-[#FFD400]">
              MA
            </span>
            <div>
              <p className="text-[9px] text-black/45">Good morning</p>
              <p className="text-[11px] font-bold text-[#0B0B0E]">Musa A.</p>
            </div>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-[#0B0B0E] px-2.5 py-1 text-[8px] font-bold text-white">
            <span className="size-1.5 rounded-full bg-[#FFD400]" />
            Online
          </span>
        </div>

        <div className="mt-auto space-y-3 px-3 pb-20">
          <div className="rounded-2xl bg-[#0B0B0E] p-4 text-white shadow-xl">
            <p className="text-[8px] uppercase tracking-[0.14em] text-white/45">Today’s earnings</p>
            <p className="mt-1 text-2xl font-bold tracking-tight">₦18,400</p>
            <div className="mt-3 flex items-center gap-4 border-t border-white/10 pt-2.5 text-[8px] text-white/55">
              <span className="flex items-center gap-1">
                <Package className="size-3 text-[#FFD400]" /> 6 trips
              </span>
              <span className="flex items-center gap-1">
                <Clock className="size-3 text-[#FFD400]" /> 4h 12m online
              </span>
            </div>
          </div>
          <div className="rounded-2xl border border-black/5 bg-white p-3.5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold text-[#0B0B0E]">You’re online</p>
              <span className="flex items-center gap-1 text-[8px] font-semibold text-emerald-600">
                <span className="size-1.5 rounded-full bg-emerald-500" /> Searching
              </span>
            </div>
            <p className="mt-1 text-[9px] leading-relaxed text-black/50">
              Waiting for trip requests near Lekki Phase 1.
            </p>
            <div className="mt-2.5 flex items-center gap-1.5 text-[8px] font-semibold text-black/45">
              <MapPin className="size-3" /> Lagos Island · Lekki · Ikoyi
            </div>
          </div>
        </div>
      </div>
      <BottomNav active="home" />
    </>
  );
}

function PreviewRequest() {
  return (
    <>
      <MapCanvas />
      <div className="relative z-10 flex h-full flex-col">
        <StatusBar />
        <div className="mx-3 mt-1 flex items-center justify-between">
          <span className="flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[9px] font-bold text-[#0B0B0E] shadow-sm">
            <span className="size-1.5 animate-pulse rounded-full bg-[#FFD400]" />
            New request
          </span>
          <span className="rounded-full bg-[#0B0B0E] px-3 py-1.5 text-[9px] font-bold text-white">
            4.2 km away
          </span>
        </div>

        <div className="mt-auto rounded-t-3xl bg-white p-4 shadow-[0_-20px_40px_rgba(0,0,0,0.12)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[8px] uppercase tracking-[0.12em] text-black/40">Trip request</p>
              <p className="text-lg font-bold text-[#0B0B0E]">₦7,500</p>
            </div>
            <span className="rounded-full bg-[#FFD400] px-2 py-1 text-[8px] font-bold text-[#0B0B0E]">
              12s
            </span>
          </div>

          <div className="mt-3 space-y-2 border-t border-black/10 pt-3">
            <div className="flex items-start gap-2">
              <span className="mt-0.5 size-2 rounded-full bg-[#0B0B0E]" />
              <div>
                <p className="text-[8px] text-black/40">Pickup</p>
                <p className="text-[10px] font-semibold text-[#0B0B0E]">12 Adeola Odeku, VI</p>
              </div>
            </div>
            <div className="ml-1 h-3 border-l border-dashed border-black/20" />
            <div className="flex items-start gap-2">
              <span className="mt-0.5 size-2 rounded-full border-2 border-[#0B0B0E]" />
              <div>
                <p className="text-[8px] text-black/40">Destination</p>
                <p className="text-[10px] font-semibold text-[#0B0B0E]">24 Allen Ave, Ikeja</p>
              </div>
            </div>
          </div>

          <div className="mt-3 flex gap-1.5">
            {['3.8 km', '18 min', 'Light cargo'].map((item) => (
              <span
                key={item}
                className="rounded-full bg-black/[0.05] px-2 py-1 text-[8px] font-semibold text-black/55"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
            <MiniButton>Accept trip</MiniButton>
            <div className="flex h-9 items-center justify-center rounded-xl border border-black/15 px-3 text-[10px] font-bold text-black/60">
              Decline
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function PreviewNavigate({ phase }: { phase: 'pickup' | 'dropoff' }) {
  const pickup = phase === 'pickup';
  return (
    <>
      <MapCanvas />
      <div className="relative z-10 flex h-full flex-col">
        <StatusBar />
        <div className="mx-3 mt-1 flex items-center justify-between">
          <span className="flex size-8 items-center justify-center rounded-full bg-white/95 text-[#0B0B0E] shadow-sm">
            <ChevronLeft className="size-4" />
          </span>
          <span className="rounded-full bg-[#0B0B0E] px-3 py-1.5 text-[9px] font-bold text-white">
            {pickup ? '4 min · 1.2 km' : '18 min · 7.4 km'}
          </span>
        </div>

        <div className="mt-auto rounded-t-3xl bg-white p-4 shadow-[0_-20px_40px_rgba(0,0,0,0.12)]">
          <p className="text-[8px] uppercase tracking-[0.12em] text-black/40">
            {pickup ? 'Navigate to pickup' : 'Navigate to destination'}
          </p>
          <p className="mt-1 text-sm font-bold text-[#0B0B0E]">
            {pickup ? '12 Adeola Odeku, VI' : '24 Allen Ave, Ikeja'}
          </p>
          <div className="mt-2 flex items-center gap-1.5 text-[8px] font-semibold text-black/45">
            <Navigation className="size-3" />
            {pickup ? 'Arrive at 09:04' : 'Estimated arrival 10:32'}
          </div>
          <div className="mt-3">
            <MiniButton>{pickup ? 'I’ve arrived' : 'Complete delivery'}</MiniButton>
          </div>
        </div>
      </div>
    </>
  );
}

function PreviewProof({ phase }: { phase: 'pickup' | 'dropoff' }) {
  const pickup = phase === 'pickup';
  return (
    <div className="flex h-full flex-col bg-[#0B0B0E]">
      <StatusBar dark />
      <div className="flex items-center justify-between px-4">
        <span className="flex size-8 items-center justify-center rounded-full bg-white/10 text-white">
          <ChevronLeft className="size-4" />
        </span>
        <p className="text-[10px] font-bold text-white">
          Proof of {pickup ? 'pickup' : 'delivery'}
        </p>
        <span className="size-8" />
      </div>

      <div className="mt-3 flex-1 px-3">
        <div className="relative flex h-[300px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#161916]">
          <div className="absolute inset-5 rounded-xl border border-dashed border-white/25" />
          <span className="absolute left-4 top-4 text-[8px] font-semibold text-white/45">
            {pickup ? 'PICKUP' : 'DESTINATION'}
          </span>
          <Camera className="size-9 text-[#FFD400]" />
          <p className="mt-3 text-[10px] font-semibold text-white">
            Capture proof of {pickup ? 'pickup' : 'delivery'}
          </p>
          <p className="mt-1 max-w-[170px] text-center text-[8px] leading-relaxed text-white/45">
            Center the package and the handover in frame.
          </p>
          <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-[8px] text-white/60">
            <Plus className="size-2.5" /> Add a note
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center">
          <span className="flex size-14 items-center justify-center rounded-full border-4 border-white/20">
            <span className="flex size-11 items-center justify-center rounded-full bg-[#FFD400]">
              <Camera className="size-5 text-[#0B0B0E]" />
            </span>
          </span>
        </div>
        <p className="mt-3 text-center text-[8px] text-white/35">
          Take at least one clear photo to continue
        </p>
      </div>
    </div>
  );
}

function PreviewConfirm({ phase }: { phase: 'pickup' | 'dropoff' }) {
  const pickup = phase === 'pickup';
  return (
    <>
      <MapCanvas route={false} />
      <div className="relative z-10 flex h-full flex-col">
        <StatusBar />
        <div className="mx-3 mt-1 flex items-center justify-between">
          <span className="flex size-8 items-center justify-center rounded-full bg-white/95 text-[#0B0B0E] shadow-sm">
            <ChevronLeft className="size-4" />
          </span>
          <span className="rounded-full bg-[#0B0B0E] px-3 py-1.5 text-[9px] font-bold text-white">
            Step {pickup ? '2 of 4' : '4 of 4'}
          </span>
        </div>

        <div className="mt-auto rounded-t-3xl bg-white p-4 shadow-[0_-20px_40px_rgba(0,0,0,0.12)]">
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-full bg-[#FFD400]">
              <Check className="size-4 text-[#0B0B0E]" />
            </span>
            <div>
              <p className="text-[11px] font-bold text-[#0B0B0E]">
                {pickup ? 'Pickup confirmed?' : 'Delivery complete?'}
              </p>
              <p className="text-[8px] text-black/45">Check the details before confirming.</p>
            </div>
          </div>

          <div className="mt-3 space-y-2 border-t border-black/10 pt-3">
            {[
              pickup ? 'Package matches the trip details' : 'Package handed to the recipient',
              pickup ? 'Pickup photo attached' : 'Delivery photo attached',
              'Address and contact verified',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-[9px] text-black/60">
                <span className="flex size-3.5 items-center justify-center rounded-full bg-[#FFD400]">
                  <Check className="size-2 text-[#0B0B0E]" />
                </span>
                {item}
              </div>
            ))}
          </div>

          <div className="mt-3">
            <MiniButton>{pickup ? 'Confirm pickup' : 'Confirm delivery'}</MiniButton>
          </div>
        </div>
      </div>
    </>
  );
}

function PreviewComplete() {
  return (
    <>
      <StatusBar />
      <div className="flex h-full flex-col px-4 pb-6">
        <div className="mt-8 flex flex-col items-center text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-[#FFD400]">
            <Check className="size-8 text-[#0B0B0E]" strokeWidth={3} />
          </span>
          <p className="mt-4 text-base font-bold text-[#0B0B0E]">Delivery completed</p>
          <p className="mt-1 text-[9px] leading-relaxed text-black/50">
            Proof and trip details have been added to your records.
          </p>
        </div>

        <div className="mt-6 rounded-2xl bg-[#0B0B0E] p-4 text-white">
          <p className="text-[8px] uppercase tracking-[0.14em] text-white/45">Trip earnings</p>
          <p className="mt-1 text-2xl font-bold tracking-tight">₦7,500</p>
          <div className="mt-3 space-y-1.5 border-t border-white/10 pt-2.5 text-[8px]">
            <div className="flex justify-between text-white/55">
              <span>Base fare</span>
              <span className="text-white">₦6,800</span>
            </div>
            <div className="flex justify-between text-white/55">
              <span>Distance bonus</span>
              <span className="text-white">₦700</span>
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-black/10 bg-white p-3">
          <div className="flex items-center gap-2 text-[9px] text-black/55">
            <MapPin className="size-3 text-[#0B0B0E]" />
            12 Adeola Odeku, VI → 24 Allen Ave, Ikeja
          </div>
          <div className="mt-2 flex items-center gap-2 text-[8px] text-black/40">
            <Clock className="size-3" /> 22 min · Delivered 10:28
          </div>
        </div>

        <div className="mt-auto">
          <MiniButton>Back to home</MiniButton>
        </div>
      </div>
    </>
  );
}

function PreviewHistory() {
  const trips = [
    { route: 'VI → Ikeja', amount: '₦7,500', status: 'Delivered', time: 'Today, 10:28' },
    { route: 'Lekki → Ikoyi', amount: '₦4,200', status: 'Delivered', time: 'Today, 08:14' },
    { route: 'Yaba → Surulere', amount: '₦3,800', status: 'Cancelled', time: 'Yesterday' },
  ];
  return (
    <>
      <StatusBar />
      <div className="flex h-full flex-col px-4 pb-6">
        <div className="mt-2 flex items-center justify-between">
          <div>
            <p className="text-[8px] uppercase tracking-[0.12em] text-black/40">Records</p>
            <p className="text-base font-bold text-[#0B0B0E]">Trip history</p>
          </div>
          <span className="flex size-8 items-center justify-center rounded-full bg-black/[0.05]">
            <History className="size-3.5 text-[#0B0B0E]" />
          </span>
        </div>

        <div className="mt-4 flex gap-1.5">
          {['All', 'Delivered', 'Cancelled'].map((filter, i) => (
            <span
              key={filter}
              className={`rounded-full px-2.5 py-1 text-[8px] font-semibold ${
                i === 0 ? 'bg-[#0B0B0E] text-white' : 'border border-black/10 text-black/50'
              }`}
            >
              {filter}
            </span>
          ))}
        </div>

        <div className="mt-4 space-y-2">
          {trips.map((trip) => (
            <div key={trip.route} className="rounded-xl border border-black/10 bg-white p-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-bold text-[#0B0B0E]">{trip.route}</p>
                  <p className="mt-0.5 text-[8px] text-black/40">{trip.time}</p>
                </div>
                <p className="text-[10px] font-bold text-[#0B0B0E]">{trip.amount}</p>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-black/[0.06] pt-2">
                <span
                  className={`rounded-full px-2 py-0.5 text-[7px] font-bold ${
                    trip.status === 'Delivered'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-orange-50 text-orange-700'
                  }`}
                >
                  {trip.status}
                </span>
                <span className="text-[8px] font-semibold text-black/40">View details →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="trips" />
    </>
  );
}

function PreviewTripDetail() {
  return (
    <>
      <StatusBar />
      <div className="flex h-full flex-col px-4 pb-6">
        <div className="mt-2 flex items-center justify-between">
          <span className="flex size-8 items-center justify-center rounded-full bg-black/[0.05]">
            <ChevronLeft className="size-4 text-[#0B0B0E]" />
          </span>
          <p className="text-[10px] font-bold text-[#0B0B0E]">Trip details</p>
          <span className="size-8" />
        </div>

        <div className="mt-3 rounded-2xl border border-black/10 bg-white p-3">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[7px] font-bold text-emerald-700">
              Delivered
            </span>
            <p className="text-sm font-bold text-[#0B0B0E]">₦7,500</p>
          </div>
          <div className="mt-3 space-y-2">
            <div className="flex items-start gap-2 text-[9px]">
              <span className="mt-1 size-1.5 rounded-full bg-[#0B0B0E]" />
              <div>
                <p className="text-[7px] text-black/40">Pickup</p>
                <p className="font-semibold text-[#0B0B0E]">12 Adeola Odeku, VI</p>
              </div>
            </div>
            <div className="ml-1 h-3 border-l border-dashed border-black/20" />
            <div className="flex items-start gap-2 text-[9px]">
              <span className="mt-1 size-1.5 rounded-full border-2 border-[#0B0B0E]" />
              <div>
                <p className="text-[7px] text-black/40">Destination</p>
                <p className="font-semibold text-[#0B0B0E]">24 Allen Ave, Ikeja</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-black/10 bg-white p-3">
          <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-black/40">Timeline</p>
          <div className="mt-2 space-y-2">
            {['Accepted 09:58', 'Pickup confirmed 09:04', 'Delivered 10:28'].map((item, i) => (
              <div key={item} className="flex items-center gap-2 text-[8px] text-black/55">
                <span
                  className={`size-2 rounded-full ${
                    i === 2 ? 'bg-[#FFD400]' : 'bg-black/20'
                  }`}
                />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {['Pickup photo', 'Delivery photo'].map((label) => (
            <div key={label} className="rounded-xl border border-black/10 bg-black/[0.03] p-2">
              <div className="flex h-12 items-center justify-center rounded-lg bg-[#0B0B0E]/90">
                <Camera className="size-4 text-[#FFD400]" />
              </div>
              <p className="mt-1.5 text-center text-[7px] font-semibold text-black/45">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function PreviewDispute() {
  return (
    <>
      <StatusBar />
      <div className="flex h-full flex-col px-4 pb-6">
        <div className="mt-2 flex items-center justify-between">
          <span className="flex size-8 items-center justify-center rounded-full bg-black/[0.05]">
            <ChevronLeft className="size-4 text-[#0B0B0E]" />
          </span>
          <p className="text-[10px] font-bold text-[#0B0B0E]">Dispute</p>
          <span className="size-8" />
        </div>

        <div className="mt-4 rounded-2xl border border-orange-200 bg-orange-50 p-3">
          <div className="flex items-center gap-2">
            <Clock className="size-4 text-orange-700" />
            <p className="text-[10px] font-bold text-orange-800">Under review</p>
          </div>
          <p className="mt-1 text-[8px] leading-relaxed text-orange-800/70">
            Your evidence has been submitted. The operations team usually responds within 24 hours.
          </p>
        </div>

        <div className="mt-3 rounded-2xl border border-black/10 bg-white p-3">
          <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-black/40">Reference</p>
          <p className="mt-1 text-[9px] font-semibold text-[#0B0B0E]">DSP-2048 · Delivery · ₦7,500</p>
          <div className="mt-3 space-y-2 border-t border-black/10 pt-2">
            {[
              'Issue reported · Today, 10:40',
              'Evidence submitted · Today, 10:44',
              'Operations review · In progress',
            ].map((item, i) => (
              <div key={item} className="flex items-center gap-2 text-[8px] text-black/55">
                <span className={`size-2 rounded-full ${i === 2 ? 'bg-[#FFD400]' : 'bg-black/20'}`} />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-black/10 bg-white p-3">
          <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-black/40">Attached</p>
          <div className="mt-2 flex items-center gap-2 text-[8px] text-black/55">
            <FileText className="size-3.5 text-[#0B0B0E]" />
            delivery-photo.jpg
          </div>
        </div>

        <div className="mt-auto">
          <div className="flex h-9 items-center justify-center rounded-xl border border-black/15 text-[10px] font-bold text-[#0B0B0E]">
            Contact support
          </div>
        </div>
      </div>
    </>
  );
}

function PreviewIssueReport() {
  return (
    <>
      <StatusBar />
      <div className="flex h-full flex-col px-4 pb-6">
        <div className="mt-2 flex items-center justify-between">
          <span className="flex size-8 items-center justify-center rounded-full bg-black/[0.05]">
            <ChevronLeft className="size-4 text-[#0B0B0E]" />
          </span>
          <p className="text-[10px] font-bold text-[#0B0B0E]">Report an issue</p>
          <span className="size-8" />
        </div>

        <p className="mt-4 text-[8px] font-bold uppercase tracking-[0.12em] text-black/40">
          What went wrong?
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {['Delivery issue', 'Payment', 'Customer', 'Safety', 'Other'].map((item, i) => (
            <span
              key={item}
              className={`rounded-full px-2.5 py-1 text-[8px] font-semibold ${
                i === 0 ? 'bg-[#0B0B0E] text-white' : 'border border-black/10 text-black/50'
              }`}
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-black/10 bg-white p-3">
          <p className="text-[8px] font-semibold text-black/45">Describe the issue</p>
          <p className="mt-2 text-[8px] leading-relaxed text-black/30">
            The recipient said the package was damaged on arrival. I captured a photo before handover...
          </p>
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-xl border border-dashed border-black/15 p-3 text-[8px] font-semibold text-black/45">
          <Plus className="size-3.5" /> Attach photo or document
        </div>

        <div className="mt-auto">
          <MiniButton>Submit report</MiniButton>
        </div>
      </div>
    </>
  );
}

function PreviewWallet() {
  return (
    <>
      <StatusBar />
      <div className="flex h-full flex-col px-4 pb-6">
        <div className="mt-2">
          <p className="text-[8px] uppercase tracking-[0.12em] text-black/40">Wallet</p>
          <p className="text-base font-bold text-[#0B0B0E]">Balance</p>
        </div>

        <div className="mt-3 rounded-2xl bg-[#0B0B0E] p-4 text-white">
          <p className="text-[8px] uppercase tracking-[0.14em] text-white/45">Available balance</p>
          <p className="mt-1 text-2xl font-bold tracking-tight">₦84,250</p>
          <div className="mt-3 flex items-center gap-2">
            <span className="flex h-8 flex-1 items-center justify-center rounded-lg bg-[#FFD400] text-[9px] font-bold text-[#0B0B0E]">
              Withdraw
            </span>
            <span className="flex h-8 items-center justify-center rounded-lg border border-white/20 px-3 text-[9px] font-semibold text-white">
              History
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-[9px] font-bold text-[#0B0B0E]">Recent transactions</p>
          <span className="text-[8px] font-semibold text-black/40">See all</span>
        </div>
        <div className="mt-2 space-y-2">
          {[
            ['Trip earnings', 'Today, 10:28', '+₦7,500'],
            ['Withdrawal', 'Yesterday, 17:02', '-₦20,000'],
            ['Trip earnings', 'Yesterday, 12:40', '+₦4,200'],
          ].map(([label, time, amount]) => (
            <div
              key={`${label}-${time}`}
              className="flex items-center justify-between rounded-xl border border-black/[0.07] bg-white px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-full bg-[#FFD400]/25">
                  <Wallet className="size-3 text-[#0B0B0E]" />
                </span>
                <div>
                  <p className="text-[8px] font-semibold text-[#0B0B0E]">{label}</p>
                  <p className="text-[7px] text-black/40">{time}</p>
                </div>
              </div>
              <p
                className={`text-[8px] font-bold ${
                  amount.startsWith('+') ? 'text-emerald-600' : 'text-black/55'
                }`}
              >
                {amount}
              </p>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="wallet" />
    </>
  );
}

function PreviewEarnings() {
  const bars = [42, 58, 36, 74, 52, 88, 64];
  return (
    <>
      <StatusBar />
      <div className="flex h-full flex-col px-4 pb-6">
        <div className="mt-2">
          <p className="text-[8px] uppercase tracking-[0.12em] text-black/40">Wallet</p>
          <p className="text-base font-bold text-[#0B0B0E]">Earnings</p>
        </div>

        <div className="mt-3 flex items-end justify-between rounded-2xl border border-black/10 bg-white p-3">
          <div>
            <p className="text-[8px] text-black/40">This week</p>
            <p className="mt-0.5 text-xl font-bold tracking-tight text-[#0B0B0E]">₦46,800</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[7px] font-bold text-emerald-700">
            +12%
          </span>
        </div>

        <div className="mt-3 flex h-28 items-end justify-between gap-1.5 rounded-2xl border border-black/10 bg-white p-3">
          {bars.map((height, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={`w-full rounded-t-md ${i === 5 ? 'bg-[#FFD400]' : 'bg-black/10'}`}
                style={{ height: `${height}%` }}
              />
              <span className="text-[6px] font-semibold text-black/35">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-2xl border border-black/10 bg-white p-3">
          <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-black/40">Breakdown</p>
          <div className="mt-2 space-y-2">
            {[
              ['Trip income', '₦39,500'],
              ['Incentives', '₦5,300'],
              ['Service fees', '-₦2,100'],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between text-[8px]">
                <span className="text-black/50">{label}</span>
                <span className="font-semibold text-[#0B0B0E]">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active="wallet" />
    </>
  );
}

function PreviewExpenses() {
  return (
    <>
      <StatusBar />
      <div className="flex h-full flex-col px-4 pb-6">
        <div className="mt-2 flex items-center justify-between">
          <div>
            <p className="text-[8px] uppercase tracking-[0.12em] text-black/40">Wallet</p>
            <p className="text-base font-bold text-[#0B0B0E]">Expenses</p>
          </div>
          <span className="flex size-8 items-center justify-center rounded-full bg-[#0B0B0E] text-white">
            <Plus className="size-3.5" />
          </span>
        </div>

        <div className="mt-3 rounded-2xl border border-black/10 bg-white p-3">
          <div className="flex items-center justify-between">
            <p className="text-[8px] text-black/40">Approved this month</p>
            <p className="text-sm font-bold text-[#0B0B0E]">₦12,400</p>
          </div>
        </div>

        <div className="mt-3 space-y-2">
          {[
            ['Fuel', 'Today · ₦4,500', 'Pending', 'orange'],
            ['Vehicle repair', 'Yesterday · ₦6,200', 'Approved', 'green'],
            ['Toll', '2 days ago · ₦1,700', 'Approved', 'green'],
          ].map(([label, meta, status, tone]) => (
            <div key={label} className="rounded-xl border border-black/10 bg-white p-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-full bg-black/[0.04]">
                    <Receipt className="size-3 text-[#0B0B0E]" />
                  </span>
                  <div>
                    <p className="text-[9px] font-semibold text-[#0B0B0E]">{label}</p>
                    <p className="text-[7px] text-black/40">{meta}</p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[7px] font-bold ${
                    tone === 'green'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-orange-50 text-orange-700'
                  }`}
                >
                  {status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="wallet" />
    </>
  );
}

function PreviewHelp() {
  return (
    <>
      <StatusBar />
      <div className="flex h-full flex-col px-4 pb-6">
        <div className="mt-2">
          <p className="text-[8px] uppercase tracking-[0.12em] text-black/40">Support</p>
          <p className="text-base font-bold text-[#0B0B0E]">Help centre</p>
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2.5">
          <span className="size-3 rounded-full border-2 border-black/30" />
          <span className="text-[8px] text-black/35">Search help topics</span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            ['Trips', Package],
            ['Payments', CreditCard],
            ['Safety', ShieldCheck],
            ['Account', User],
          ].map(([label, Icon]) => {
            const ItemIcon = Icon as typeof Package;
            return (
              <div key={label as string} className="rounded-xl border border-black/10 bg-white p-3">
                <ItemIcon className="size-4 text-[#0B0B0E]" />
                <p className="mt-2 text-[8px] font-semibold text-[#0B0B0E]">{label as string}</p>
              </div>
            );
          })}
        </div>

        <p className="mt-4 text-[8px] font-bold uppercase tracking-[0.12em] text-black/40">
          Common questions
        </p>
        <div className="mt-2 divide-y divide-black/[0.07] overflow-hidden rounded-xl border border-black/10 bg-white">
          {[
            'How do I confirm a delivery?',
            'When will my payout arrive?',
            'How do I dispute a fare?',
          ].map((item) => (
            <div key={item} className="flex items-center justify-between px-3 py-2.5">
              <span className="text-[8px] font-medium text-[#0B0B0E]">{item}</span>
              <ChevronRight className="size-3 text-black/30" />
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="profile" />
    </>
  );
}

function PreviewChat() {
  return (
    <>
      <StatusBar />
      <div className="flex h-full flex-col">
        <div className="mt-2 flex items-center gap-2 px-4">
          <span className="flex size-8 items-center justify-center rounded-full bg-black/[0.05]">
            <ChevronLeft className="size-4 text-[#0B0B0E]" />
          </span>
          <span className="flex size-8 items-center justify-center rounded-full bg-[#0B0B0E] text-[#FFD400]">
            <MessageCircle className="size-3.5" />
          </span>
          <div>
            <p className="text-[10px] font-bold text-[#0B0B0E]">Support</p>
            <p className="text-[7px] text-emerald-600">Online · replies in ~2 min</p>
          </div>
        </div>

        <div className="mt-4 flex-1 space-y-2 px-4">
          <div className="max-w-[85%] rounded-xl rounded-tl-sm border border-black/10 bg-white p-2.5 text-[8px] leading-relaxed text-black/60">
            Hi Musa, I can see your trip to Ikeja was completed. How can I help?
          </div>
          <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-[#0B0B0E] p-2.5 text-[8px] leading-relaxed text-white/80">
            The delivery photo didn’t upload. Can you check the trip record?
          </div>
          <div className="max-w-[85%] rounded-xl rounded-tl-sm border border-black/10 bg-white p-2.5 text-[8px] leading-relaxed text-black/60">
            Thanks. The photo is attached to your trip. I’ve also noted the issue for review.
          </div>
          <div className="flex items-center gap-1 pl-1 text-[7px] text-black/35">
            <span className="size-1 rounded-full bg-black/25" />
            <span className="size-1 rounded-full bg-black/25" />
            <span className="size-1 rounded-full bg-black/25" />
            Support is typing
          </div>
        </div>

        <div className="p-3">
          <div className="flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2">
            <span className="text-[8px] text-black/30">Write a message...</span>
            <span className="ml-auto flex size-6 items-center justify-center rounded-full bg-[#FFD400]">
              <ArrowRight className="size-3 text-[#0B0B0E]" />
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

function PreviewPreferences() {
  return (
    <>
      <StatusBar />
      <div className="flex h-full flex-col px-4 pb-6">
        <div className="mt-2">
          <p className="text-[8px] uppercase tracking-[0.12em] text-black/40">Account</p>
          <p className="text-base font-bold text-[#0B0B0E]">Profile & preferences</p>
        </div>

        <div className="mt-3 flex items-center gap-3 rounded-2xl border border-black/10 bg-white p-3">
          <span className="flex size-11 items-center justify-center rounded-full bg-[#0B0B0E] text-xs font-bold text-[#FFD400]">
            MA
          </span>
          <div className="flex-1">
            <p className="text-[10px] font-bold text-[#0B0B0E]">Musa Adeyemi</p>
            <p className="text-[7px] text-black/40">Rider · Verified</p>
          </div>
          <span className="flex items-center gap-0.5 rounded-full bg-[#FFD400]/30 px-2 py-0.5 text-[7px] font-bold text-[#0B0B0E]">
            <Star className="size-2 fill-[#0B0B0E]" /> 4.8
          </span>
        </div>

        <div className="mt-3 divide-y divide-black/[0.07] overflow-hidden rounded-2xl border border-black/10 bg-white">
          {[
            ['Notifications', true],
            ['Trip sounds', true],
            ['Location access', true],
            ['Offline mode', false],
          ].map(([label, on]) => (
            <div key={label as string} className="flex items-center justify-between px-3 py-2.5">
              <span className="text-[8px] font-medium text-[#0B0B0E]">{label as string}</span>
              <span
                className={`flex h-4 w-7 items-center rounded-full p-0.5 ${
                  on ? 'justify-end bg-[#0B0B0E]' : 'justify-start bg-black/15'
                }`}
              >
                <span className={`size-3 rounded-full ${on ? 'bg-[#FFD400]' : 'bg-white'}`} />
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3 space-y-2">
          {[
            ['Vehicle details', Smartphone],
            ['Documents', FileText],
            ['Help & support', HelpCircle],
          ].map(([label, Icon]) => {
            const ItemIcon = Icon as typeof Smartphone;
            return (
              <div
                key={label as string}
                className="flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2.5"
              >
                <ItemIcon className="size-3.5 text-[#0B0B0E]" />
                <span className="text-[8px] font-medium text-[#0B0B0E]">{label as string}</span>
                <ChevronRight className="ml-auto size-3 text-black/30" />
              </div>
            );
          })}
        </div>
      </div>
      <BottomNav active="profile" />
    </>
  );
}

function Preview({ screen }: { screen: RiderScreen }) {
  switch (screen.kind) {
    case 'home':
      return <PreviewHome />;
    case 'request':
      return <PreviewRequest />;
    case 'navigate':
      return <PreviewNavigate phase={screen.phase ?? 'pickup'} />;
    case 'proof':
      return <PreviewProof phase={screen.phase ?? 'pickup'} />;
    case 'confirm':
      return <PreviewConfirm phase={screen.phase ?? 'pickup'} />;
    case 'complete':
      return <PreviewComplete />;
    case 'history':
      return <PreviewHistory />;
    case 'trip-detail':
      return <PreviewTripDetail />;
    case 'dispute':
      return <PreviewDispute />;
    case 'issue-report':
      return <PreviewIssueReport />;
    case 'wallet':
      return <PreviewWallet />;
    case 'earnings':
      return <PreviewEarnings />;
    case 'expenses':
      return <PreviewExpenses />;
    case 'help':
      return <PreviewHelp />;
    case 'chat':
      return <PreviewChat />;
    case 'preferences':
      return <PreviewPreferences />;
    default:
      return null;
  }
}

export function RiderGallery() {
  const [workflowIndex, setWorkflowIndex] = useState(0);
  const [screenIndex, setScreenIndex] = useState(0);

  const workflow = WORKFLOWS[workflowIndex];
  const screen = workflow.screens[screenIndex];
  const screenCount = workflow.screens.length;

  const selectWorkflow = (index: number) => {
    setWorkflowIndex(index);
    setScreenIndex(0);
  };

  const next = () => setScreenIndex((current) => (current + 1) % screenCount);
  const previous = () => setScreenIndex((current) => (current - 1 + screenCount) % screenCount);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {WORKFLOWS.map((item, index) => {
          const isActive = index === workflowIndex;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => selectWorkflow(index)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-[#0B0B0E] text-white shadow-sm'
                  : 'border border-black/15 bg-transparent text-[#0B0B0E] hover:bg-[#0B0B0E]/[0.04]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ios-tertiary">{workflow.intro}</p>

      <div className="mt-6 grid gap-8 rounded-3xl border border-black/10 bg-[#F7F7F3] p-5 sm:p-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10">
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[300px]">
            <PhoneShell dark={screen.kind === 'proof'}>
              <Preview screen={screen} />
            </PhoneShell>
          </div>
          <p className="mt-4 text-center text-[11px] leading-relaxed text-black/45">
            Recreated interface state from the Rider App design work. Personal details are
            illustrative.
          </p>
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[11px] text-black/40">
              {String(screenIndex + 1).padStart(2, '0')} / {String(screenCount).padStart(2, '0')}
            </p>
            <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-[10px] font-semibold text-black/50">
              {workflow.label}
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#0B0B0E] sm:text-3xl">
            {screen.title}
          </h3>
          <p className="mt-3 max-w-[52ch] leading-relaxed text-black/60">{screen.body}</p>

          <div className="mt-6 flex items-center gap-2">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous screen"
              className="flex size-10 items-center justify-center rounded-full border border-black/15 bg-transparent text-[#0B0B0E] transition-colors hover:bg-black/[0.04]"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0E] px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              Next screen
              <ChevronRight className="size-4" />
            </button>
          </div>

          <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/40">
            Select a screen
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {workflow.screens.map((item, index) => {
              const isActive = index === screenIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setScreenIndex(index)}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-all ${
                    isActive
                      ? 'border-[#0B0B0E] bg-[#0B0B0E] text-white'
                      : 'border-black/10 bg-white text-black/60 hover:border-black/25'
                  }`}
                >
                  <span
                    className={`flex size-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold ${
                      isActive ? 'bg-[#FFD400] text-[#0B0B0E]' : 'bg-black/[0.05] text-black/45'
                    }`}
                  >
                    {index + 1}
                  </span>
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
