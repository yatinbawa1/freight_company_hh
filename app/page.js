"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  MapPin,
  Menu,
  Network as NetworkIcon,
  PackageSearch,
  Phone,
  RadioTower,
  Route,
  Thermometer,
  Truck,
  UserCheck,
  Warehouse,
  X,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Stage narrative data                                               */
/* ------------------------------------------------------------------ */

const STAGES = [
  {
    id: "first-mile",
    icon: UserCheck,
    node: "01",
    kicker: "Origin & Pickup",
    tag: "Local Freight",
    headline: "First Mile: Local Courier Pickup",
    body: "The journey begins with optimized metro collection. Rapid response dispatch secures your goods for the network.",
    keywords: ["Couriers", "Taxi Trucks"],
    nodeLabel: "Pickup",
    specs: [
      { k: "Service", v: "Local Courier" },
      { k: "Module", v: "Taxi Truck" },
      { k: "Status", v: "En Route" },
    ],
  },
  {
    id: "hub",
    icon: Warehouse,
    node: "02",
    kicker: "Sorting & Consolidation",
    tag: "3PL Warehousing",
    headline: "Hub Injection & Warehousing",
    body: "Your shipment enters our certified sorting facility. Cross-docking and inventory management consolidate goods efficiently.",
    keywords: ["3PL", "Pick & Pack", "Distribution"],
    nodeLabel: "Hub",
    specs: [
      { k: "Service", v: "3PL Warehousing" },
      { k: "Mode", v: "Cross-Dock" },
      { k: "Status", v: "Consolidating" },
    ],
  },
  {
    id: "line-haul",
    icon: Route,
    node: "03",
    kicker: "Line Haul Transit",
    tag: "Interstate Freight",
    headline: "Long-Haul Interstate Transit",
    body: "The backbone of the operation. Connecting major hubs (VIC, NSW, QLD) with continuous 24/7 Line Haul logistics.",
    keywords: ["Interstate Freight", "Line Haul", "Tri States Focus"],
    nodeLabel: "State Line",
    specs: [
      { k: "Service", v: "Interstate Freight" },
      { k: "Route", v: "VIC - NSW - QLD" },
      { k: "Status", v: "On Schedule" },
    ],
  },
  {
    id: "hot-shot",
    icon: Clock,
    node: "04",
    kicker: "Express Priority",
    tag: "Hot Shots",
    headline: "Direct 'Hot Shots' Connection",
    body: "When precision timing is non-negotiable. Point-to-point, fast, and direct delivery to any location nationally.",
    keywords: ["Hot Shots"],
    nodeLabel: "Express",
    specs: [
      { k: "Service", v: "Express / Hot Shots" },
      { k: "Mode", v: "Point-to-Point" },
      { k: "Status", v: "Priority" },
    ],
  },
  {
    id: "cold-chain",
    icon: Thermometer,
    node: "05",
    kicker: "Specialized Fulfillment",
    tag: "Temperature-Controlled",
    headline: "Certified Food & Organic Handling",
    body: "Meeting strict compliance requirements for premium organic and dairy products during storage and transport.",
    keywords: ["Food Storage & Transport", "Certified organic and dairy"],
    nodeLabel: "Cold Chain",
    specs: [
      { k: "Service", v: "Temp-Controlled" },
      { k: "Temp", v: "-18C" },
      { k: "Status", v: "Compliant" },
    ],
  },
  {
    id: "final-mile",
    icon: MapPin,
    node: "06",
    kicker: "Final Mile",
    tag: "Handover",
    headline: "The Final Mile: Delivered",
    body: "Precision fulfillment complete. Direct communication and real-time tracking confirm arrival.",
    keywords: ["Pallet Management", "Product Launches & Recalls"],
    nodeLabel: "Delivered",
    specs: [
      { k: "Service", v: "Final Mile" },
      { k: "Mode", v: "Pallet Mgmt" },
      { k: "Status", v: "Delivered" },
    ],
  },
];

const METRICS = [
  { icon: RadioTower, value: "24/7", label: "Live Dispatch" },
  { icon: BadgeCheck, value: "100%", label: "Certified" },
  { icon: NetworkIcon, value: "03", label: "State Hubs" },
];

const TRUCK_W = 30;
const VH_PER_STAGE = 100;

/* ------------------------------------------------------------------ */
/*  Hooks                                                              */
/* ------------------------------------------------------------------ */

function useJourney(railRef, sectionCount, onFrame) {
  const [stageIndex, setStageIndex] = useState(0);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    let raf = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let smooth = 0;
    let lastStage = -1;

    const tick = () => {
      const el = railRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const total = Math.max(1, rect.height - window.innerHeight);
        const raw = Math.min(1, Math.max(0, -rect.top / total));
        const now = performance.now();
        const dt = Math.max(8, now - lastT);
        lastY = window.scrollY;
        lastT = now;

        smooth += (raw - smooth) * (reduced.current ? 1 : 0.14);

        const stage = Math.min(sectionCount - 1, Math.floor(smooth * sectionCount));
        const stageProgress = smooth * sectionCount - stage;
        if (stage !== lastStage) {
          lastStage = stage;
          setStageIndex(stage);
        }
        onFrame(smooth, stageProgress);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [railRef, sectionCount, onFrame]);

  return stageIndex;
}

/* ------------------------------------------------------------------ */
/*  Industrial building blocks                                         */
/* ------------------------------------------------------------------ */

function RegMarks({ className = "text-signal-500" }) {
  return (
    <>
      <span className={`absolute -top-[5px] -left-[5px] h-2.5 w-2.5 border-t-2 border-l-2 ${className}`} />
      <span className={`absolute -top-[5px] -right-[5px] h-2.5 w-2.5 border-t-2 border-r-2 ${className}`} />
      <span className={`absolute -bottom-[5px] -left-[5px] h-2.5 w-2.5 border-b-2 border-l-2 ${className}`} />
      <span className={`absolute -bottom-[5px] -right-[5px] h-2.5 w-2.5 border-b-2 border-r-2 ${className}`} />
    </>
  );
}

const BARCODE = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 2, 2, 1, 3];

function Barcode() {
  return (
    <div className="flex h-6 items-stretch gap-[2px]" aria-hidden>
      {BARCODE.map((w, i) => (
        <span key={i} className="bg-concrete-100" style={{ width: `${w}px` }} />
      ))}
    </div>
  );
}

function DataPlate({ stage }) {
  return (
    <div className="relative border-2 border-graphite-700 bg-graphite-950 shadow-[12px_12px_0_0_rgba(10,13,22,0.6)]">
      <RegMarks className="text-signal-500" />
      <div className="flex items-center justify-between border-b-2 border-graphite-700 px-4 py-2">
        <span className="font-mono text-[10px] tracking-[0.3em] text-concrete-500">
          HH TRANSPORT // SPEC SHEET
        </span>
        <span className="font-mono text-[10px] font-semibold tracking-[0.25em] text-signal-400">
          NODE {stage.node}
        </span>
      </div>

      <div className="flex items-center justify-between px-6 py-6">
        <stage.icon size={56} strokeWidth={1.4} className="text-steel-400" />
        <span className="font-display text-6xl font-bold text-concrete-100">{stage.node}</span>
      </div>

      <div className="border-t-2 border-graphite-700">
        {stage.specs.map((s, i) => (
          <div
            key={s.k}
            className={`flex items-baseline justify-between px-4 py-2 font-mono text-[11px] ${
              i !== stage.specs.length - 1 ? "border-b border-graphite-800" : ""
            }`}
          >
            <span className="tracking-[0.25em] text-concrete-500">{s.k}</span>
            <span className="font-semibold tracking-widest text-concrete-100">{s.v}</span>
          </div>
        ))}
      </div>

      <div className="flex items-end justify-between px-4 py-3">
        <Barcode />
        <span className="font-mono text-[10px] tracking-[0.2em] text-concrete-500">
          SHT-{stage.node}-{new Date().getFullYear()}
        </span>
      </div>

      <div className="h-1.5 hazard-stripes" />
    </div>
  );
}

function MetricsPlate() {
  return (
    <div className="relative border-2 border-graphite-950 bg-concrete-300 shadow-[12px_12px_0_0_rgba(13,17,26,0.55)]">
      <RegMarks className="text-graphite-950" />
      <div className="flex items-center justify-between border-b-2 border-graphite-950 px-5 py-3">
        <span className="font-mono text-[10px] tracking-[0.3em] text-graphite-700">
          OPERATIONS READOUT
        </span>
        <span className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.25em] text-graphite-950">
          <span className="inline-block h-1.5 w-1.5 animate-blink bg-graphite-950" />
          LIVE
        </span>
      </div>
      {METRICS.map((m) => (
        <div
          key={m.label}
          className="flex items-center justify-between gap-4 border-t-2 border-graphite-950 px-5 py-5"
        >
          <div className="flex items-center gap-3">
            <m.icon size={22} strokeWidth={2} className="text-steel-600" />
            <span className="font-mono text-[10px] font-medium tracking-[0.25em] text-graphite-700">
              {m.label.toUpperCase()}
            </span>
          </div>
          <span className="font-display text-3xl font-bold text-graphite-950">{m.value}</span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [trackNo, setTrackNo] = useState("");
  const [trackResult, setTrackResult] = useState(false);

  const railRef = useRef(null);
  const viewportRef = useRef(null);
  const sizeRef = useRef({ w: 0, h: 0 });

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      sizeRef.current = { w: rect.width, h: rect.height };
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const panelsRef = useRef([]);
  const truckRef = useRef(null);
  const fillRef = useRef(null);
  const counterRef = useRef(null);
  const percentRef = useRef(null);
  const hintRef = useRef(null);

  const onFrame = useCallback((progress, stageProgress) => {
    const n = STAGES.length;

    panelsRef.current.forEach((el, i) => {
      if (!el) return;
      el.style.transform = `translate3d(0, ${((i - progress * n) * VH_PER_STAGE).toFixed(3)}vh, 0)`;
    });

    if (fillRef.current) {
      fillRef.current.style.width = `${(progress * 100).toFixed(2)}%`;
    }

    const { w } = sizeRef.current;
    if (truckRef.current && w) {
      const range = Math.max(1, w - TRUCK_W);
      truckRef.current.style.transform = `translate3d(${(progress * range).toFixed(2)}px, 0, 0)`;
    }

    if (counterRef.current) {
      counterRef.current.textContent = String(Math.min(n, Math.floor(progress * n) + 1)).padStart(2, "0");
    }
    if (percentRef.current) {
      percentRef.current.textContent = `${Math.round(progress * 100)}%`;
    }
    if (hintRef.current) {
      hintRef.current.style.opacity = Math.max(0, 1 - progress * 5).toFixed(3);
    }
  }, []);

  const stageIndex = useJourney(railRef, STAGES.length, onFrame);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  const handleTrack = (e) => {
    e.preventDefault();
    if (trackNo.trim()) setTrackResult(true);
  };

  return (
    <>
      {/* ------------------------------------------------ Header */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="border-b border-graphite-800 bg-graphite-900">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 font-mono text-[9px] tracking-[0.3em] text-concrete-500 sm:text-[10px]">
            <span className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 animate-blink bg-signal-400" />
              AUTHORISED NATIONAL CARRIER
            </span>
            <span className="hidden sm:block">DISPATCH 24/7</span>
          </div>
        </div>

        <div className="border-b border-graphite-800 bg-graphite-950 px-4 py-3 sm:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <a href="#journey" className="inline-flex items-center">
              <img src="/logo.png" alt="HH Transport" className="h-10 w-auto rounded-[14px] sm:h-12" />
            </a>

            <nav className="hidden items-center gap-7 font-mono text-xs font-medium tracking-[0.2em] text-concrete-400 lg:flex">
              {[
                { label: "Our Journey", href: "#journey" },
                { label: "Services", href: "#services" },
                { label: "Network", href: "#network" },
                { label: "Track", href: "#track" },
              ].map((link) => (
                <a key={link.label} href={link.href} className="group relative py-1 transition-colors hover:text-signal-400">
                  {link.label.toUpperCase()}
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-signal-400 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <a
                href="tel:0491722679"
                className="hidden items-center gap-2 font-mono text-xs tracking-[0.2em] text-signal-400 transition-colors hover:text-signal-300 md:flex"
              >
                <Phone size={14} />
                0491 722 679
              </a>
              <button
                type="button"
                aria-label="Toggle menu"
                onClick={() => setMenuOpen((v) => !v)}
                className="grid h-9 w-9 place-items-center border-2 border-graphite-700 text-concrete-100 transition-colors hover:border-signal-500 lg:hidden"
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className="border-b border-graphite-800 bg-graphite-950 px-5 py-5 lg:hidden">
            <img src="/logo-mark.png" alt="HH Transport" className="mb-5 h-8 w-auto rounded-[10px]" />
            <nav className="flex flex-col gap-4 font-mono text-sm tracking-[0.2em] text-concrete-300">
              {[
                { label: "Our Journey", href: "#journey" },
                { label: "Services", href: "#services" },
                { label: "Network", href: "#network" },
                { label: "Track", href: "#track" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-l-2 border-graphite-700 pl-3 transition-colors hover:border-signal-500 hover:text-signal-400"
                >
                  {link.label.toUpperCase()}
                </a>
              ))}
              <a href="tel:0491722679" className="flex items-center gap-2 pl-3 text-signal-400">
                <Phone size={14} />
                0491 722 679
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* ------------------------------------------- False-scroll journey */}
      <section id="journey" ref={railRef} className="relative" style={{ height: `${STAGES.length * 100}vh` }}>
        <div ref={viewportRef} className="sticky top-0 h-screen overflow-hidden bg-graphite-950">
          <div className="pointer-events-none absolute inset-0 z-0 bg-noise opacity-[0.05]" />

          {/* ----- solid stage panels ----- */}
          <div className="absolute inset-0 z-0">
            {STAGES.map((stage, i) => (
              <div
                key={stage.id}
                ref={(el) => {
                  panelsRef.current[i] = el;
                  if (el) el.style.transform = `translate3d(0, ${i * VH_PER_STAGE}vh, 0)`;
                }}
                className="absolute inset-0 bg-graphite-950 will-change-transform"
              >
                <div className="blueprint-grid pointer-events-none absolute inset-0" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-signal-500 via-signal-500 to-transparent" />

                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-4 bottom-0 select-none font-display text-[38vh] font-bold leading-[0.8] text-graphite-800/50"
                >
                  {stage.node}
                </span>

                <div className="relative z-10 mx-auto grid h-full max-w-7xl items-center gap-12 px-6 pt-24 pb-32 lg:grid-cols-12 lg:px-12">
                  <div className="lg:col-span-6">
                    <div className="mb-6 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.3em] text-signal-400 sm:text-xs">
                      <span className="grid h-7 w-7 place-items-center border-2 border-signal-500 text-graphite-950">
                        <span className="grid h-5 w-5 place-items-center bg-signal-500 font-bold">{stage.node}</span>
                      </span>
                      <span className="text-concrete-500">//</span>
                      <span>{stage.kicker.toUpperCase()}</span>
                      <span className="hidden text-concrete-500 sm:inline">- {stage.tag.toUpperCase()}</span>
                    </div>

                    <h2 className="mb-6 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-concrete-100 md:text-6xl lg:text-7xl">
                      {stage.headline}
                    </h2>

                    <p className="mb-8 max-w-lg text-base leading-relaxed text-concrete-400 md:text-lg">
                      {stage.body}
                    </p>

                    <div className="flex flex-wrap gap-2.5">
                      {stage.keywords.map((k) => (
                        <span
                          key={k}
                          className="inline-flex items-center gap-2 border border-graphite-600 bg-graphite-900 px-3 py-1.5 font-mono text-[11px] tracking-[0.15em] text-concrete-200 transition-colors hover:border-signal-500"
                        >
                          <span className="h-1.5 w-1.5 bg-signal-500" />
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="hidden lg:col-span-5 lg:col-start-8 lg:block lg:translate-y-8">
                    <DataPlate stage={stage} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ----- gauge timeline + truck ----- */}
          <div className="absolute inset-x-0 bottom-[6vh] z-30 px-4 sm:px-8">
            <div className="relative">
              <div className="relative" style={{ marginInline: `${TRUCK_W / 2}px` }}>
                <div className="ruler-ticks absolute left-0 right-0 top-[0px] h-[13px] opacity-50" />
                <div className="absolute left-0 right-0 top-[6px] h-[3px] bg-graphite-700" />
                <div
                  ref={fillRef}
                  className="absolute left-0 top-[6px] h-[3px] bg-gradient-to-r from-steel-500 to-signal-500 shadow-[0_0_10px_rgba(246,101,0,0.5)]"
                />
                <div className="relative flex justify-between">
                  {STAGES.map((stage, i) => (
                    <div key={stage.id} className="flex flex-col items-center gap-2">
                      <span
                        className={`h-3 w-3 rotate-45 border-2 transition-colors ${
                          i <= stageIndex ? "border-signal-400 bg-signal-400" : "border-concrete-500 bg-graphite-950"
                        } ${i === stageIndex ? "animate-node-pulse" : ""}`}
                      />
                      <span
                        className={`font-mono text-[9px] font-semibold tracking-widest sm:text-[10px] ${
                          i <= stageIndex ? "text-signal-300" : "text-concrete-500/60"
                        }`}
                      >
                        {stage.nodeLabel.toUpperCase()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                ref={truckRef}
                className="absolute left-0 z-10 will-change-transform"
                style={{ top: "-22px", width: `${TRUCK_W}px`, height: "28px" }}
              >
                <Truck size={28} strokeWidth={2.2} className="text-signal-400 drop-shadow-[0_4px_8px_rgba(246,101,0,0.45)]" />
              </div>
            </div>
          </div>

          {/* ----- HUD ----- */}
          <div className="absolute bottom-[19vh] right-6 z-30 text-right sm:right-10">
            <div className="flex items-baseline justify-end gap-3 font-display text-5xl font-bold text-concrete-100 md:text-6xl">
              <span ref={counterRef}>01</span>
              <span className="text-2xl text-concrete-500">/06</span>
            </div>
            <div className="mt-2 flex items-center justify-end gap-2 font-mono text-[10px] tracking-[0.3em] text-concrete-500">
              <span className="inline-block h-1.5 w-1.5 animate-blink bg-signal-400" />
              JOURNEY <span ref={percentRef}>0%</span>
            </div>
          </div>

          {/* ----- scroll hint ----- */}
          <div
            ref={hintRef}
            className="pointer-events-none absolute inset-x-0 bottom-[16vh] z-30 hidden flex-col items-center gap-2 lg:flex"
          >
            <span className="font-mono text-[10px] font-semibold tracking-[0.4em] text-concrete-500">
              SCROLL TO BEGIN TRANSIT
            </span>
            <span className="h-9 w-[2px] animate-pulse-glow bg-signal-400" />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Track section */}
      <section id="track" className="border-t-2 border-graphite-800 bg-graphite-900">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md">
              <div className="mb-4 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.3em] text-signal-400">
                <span className="grid h-7 w-7 place-items-center border-2 border-signal-500 text-graphite-950">
                  <span className="grid h-5 w-5 place-items-center bg-signal-500 font-bold">
                    <PackageSearch size={13} />
                  </span>
                </span>
                TRACK // LIVE CONSIGNMENTS
              </div>
              <h2 className="font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight text-concrete-100 md:text-5xl">
                Where is my freight?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-concrete-400 md:text-base">
                Enter your consignment number for a live node-by-node readout of your shipment&apos;s
                journey across the network.
              </p>
            </div>

            <div className="w-full max-w-xl">
              {trackResult ? (
                <div className="relative border-2 border-graphite-700 bg-graphite-950 p-5">
                  <RegMarks className="text-signal-500" />
                  <div className="flex items-center justify-between border-b-2 border-graphite-700 pb-3 font-mono text-[10px] tracking-[0.25em] text-concrete-500">
                    <span>CONSIGNMENT {trackNo.toUpperCase()}</span>
                    <span className="flex items-center gap-2 text-signal-400">
                      <span className="inline-block h-1.5 w-1.5 animate-blink bg-signal-400" /> LIVE
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-4 text-center font-mono text-[10px] tracking-[0.2em]">
                    <div className="border border-graphite-800 bg-signal-500 p-3 font-bold text-graphite-950">
                      NODE 03
                      <br />
                      LINE HAUL
                    </div>
                    <div className="border border-graphite-800 bg-graphite-900 p-3 text-concrete-400">
                      NODE 04
                      <br />
                      EXPRESS
                    </div>
                    <div className="border border-graphite-800 bg-graphite-900 p-3 text-concrete-400">
                      NODE 05
                      <br />
                      COLD CHAIN
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between font-mono text-[11px] tracking-[0.2em]">
                    <span className="text-concrete-500">STATUS</span>
                    <span className="font-semibold text-signal-400">IN TRANSIT // ETA 18:00</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleTrack} className="flex flex-col gap-3 sm:flex-row">
                  <div className="flex-1">
                    <span className="mb-1 block font-mono text-[10px] tracking-[0.3em] text-concrete-500">
                      CONSIGNMENT NO. // REQUIRED
                    </span>
                    <input
                      value={trackNo}
                      onChange={(e) => setTrackNo(e.target.value)}
                      placeholder="SHT-04-2026"
                      className="w-full border-2 border-graphite-700 bg-graphite-950 px-4 py-3 font-mono text-sm tracking-widest text-concrete-100 placeholder:text-concrete-500 focus:border-signal-500 focus:outline-none focus:ring-2 focus:ring-signal-500/30"
                    />
                  </div>
                  <button
                    type="submit"
                    className="self-end border-2 border-signal-500 bg-signal-500 px-6 py-3 font-mono text-sm font-bold tracking-[0.15em] text-graphite-950 transition-all hover:bg-signal-400 active:translate-y-0.5"
                  >
                    TRACK SHIPMENT
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Quote CTA (light) */}
      <section id="services" className="relative bg-concrete-100">
        <div className="h-1.5 hazard-stripes" />
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.3em] text-signal-700">
              <span className="inline-grid h-7 place-items-center border-2 border-signal-700 px-1 text-graphite-950">
                <span className="bg-signal-500 px-1.5 py-0.5 text-[9px] font-bold leading-none tracking-tight text-graphite-950">
                  RFQ
                </span>
              </span>
              REQUEST A RATE // 60-SECOND RESPONSE
            </div>

            <h2 className="mb-6 font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight text-graphite-950 md:text-7xl">
              Ready to
              <br />
              move faster?
            </h2>
            <p className="mb-8 max-w-lg text-base leading-relaxed text-graphite-700 md:text-lg">
              From first-mile pickup to certified cold-chain and national line haul — one connected
              network, one point of contact. Drop your business email and our dispatch team will
              build you a rate in minutes.
            </p>

            {submitted ? (
              <div className="inline-flex items-center gap-3 border-2 border-graphite-950 bg-concrete-300 px-5 py-4 text-graphite-950">
                <CheckCircle2 size={20} strokeWidth={2.5} />
                <span className="font-mono text-sm font-semibold tracking-widest">
                  RECEIVED // DISPATCH WILL CONTACT YOU WITHIN 1 BUSINESS HOUR
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex w-full max-w-xl flex-col gap-4 sm:flex-row">
                <label htmlFor="business-email" className="sr-only">
                  Business email address
                </label>
                <div className="flex-1">
                  <span className="mb-1 block font-mono text-[10px] tracking-[0.3em] text-graphite-600">
                    BUSINESS EMAIL // REQUIRED
                  </span>
                  <input
                    id="business-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full border-2 border-graphite-950 bg-concrete-200 px-4 py-3 text-graphite-950 placeholder:text-graphite-500 focus:bg-concrete-100 focus:outline-none focus:ring-4 focus:ring-signal-400/60"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 self-end border-2 border-graphite-950 bg-signal-500 px-6 py-3 font-mono text-sm font-bold tracking-[0.15em] text-graphite-950 shadow-[6px_6px_0_0_rgba(13,17,26,0.85)] transition-all hover:bg-signal-400 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_rgba(13,17,26,0.85)] active:translate-y-1 active:shadow-none"
                >
                  OPTIMIZE YOUR LOGISTICS
                  <ArrowRight size={18} strokeWidth={2.5} />
                </button>
              </form>
            )}

          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:-translate-y-6">
            <MetricsPlate />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Footer */}
      <footer id="network" className="border-t-2 border-graphite-800 bg-graphite-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-12 md:flex-row md:items-start md:justify-between">
          <div>
            <img src="/logo.png" alt="HH Transport" className="mb-4 h-9 w-auto rounded-[12px]" />
            <p className="font-mono text-[10px] tracking-[0.2em] text-concrete-500">
              &copy; {new Date().getFullYear()} HH TRANSPORT - ALL RIGHTS RESERVED
            </p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-concrete-500">
              <a
                href="tel:0491722679"
                className="inline-flex items-center gap-1.5 text-concrete-400 transition-colors hover:text-signal-400"
              >
                <Phone size={11} />
                0491 722 679
              </a>
              <span className="ml-2">// AUSTRALIA WIDE</span>
            </p>
          </div>

          <div className="font-mono text-[10px] tracking-[0.25em] text-concrete-500">
            <p className="flex items-center gap-2 text-signal-400">
              <span className="inline-block h-1.5 w-1.5 animate-blink bg-signal-400" />
              SUPPORT
            </p>
            <p className="mt-2 text-sm text-concrete-300">HH Transport</p>
            <a
              href="mailto:hasibhamidi769@gmail.com"
              className="mt-1 block text-concrete-300 transition-colors hover:text-signal-400"
            >
              hasibhamidi769@gmail.com
            </a>
            <a
              href="tel:0491722679"
              className="mt-1 block text-concrete-300 transition-colors hover:text-signal-400"
            >
              0491 722 679
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=4+Usher+Ct+Dandenong+VIC+3175"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block max-w-[220px] text-concrete-300 transition-colors hover:text-signal-400"
            >
              4 Usher CT, Dandenong VIC 3175
            </a>
          </div>
        </div>
        <div className="h-1 hazard-stripes" />
      </footer>
    </>
  );
}
