import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Cpu,
  Database,
  FileText,
  Layers,
  MapPin,
  Menu,
  Plane,
  ShieldCheck,
  Thermometer,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useSubmitInquiry } from "./hooks/useQueries";

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        }
      },
      { threshold: 0.08 },
    );
    for (const c of el.querySelectorAll(".section-reveal")) observer.observe(c);
    if (el.classList.contains("section-reveal")) observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// ─── Floating Label Input ─────────────────────────────────────────────────────
function FloatInput({
  label,
  type = "text",
  value,
  onChange,
  required,
  ocid,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  ocid?: string;
}) {
  const [focused, setFocused] = useState(false);
  const inputId = useId();
  const active = focused || value.length > 0;
  return (
    <div className="relative">
      <label
        htmlFor={inputId}
        className={cn(
          "absolute left-3 transition-all duration-200 pointer-events-none select-none z-10",
          active
            ? "top-1.5 text-[10px] text-teal font-mono tracking-wider uppercase"
            : "top-3.5 text-sm text-muted-foreground",
        )}
      >
        {label}
        {required && <span className="text-teal ml-0.5">*</span>}
      </label>
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        data-ocid={ocid}
        className={cn(
          "w-full pt-5 pb-2 px-3 bg-card border border-border text-foreground rounded-md text-sm",
          "focus:border-teal focus:ring-1 focus:ring-teal/30 transition-colors outline-none",
        )}
      />
    </div>
  );
}

// ─── Sticky Floating CTA ──────────────────────────────────────────────────────
function StickyBookButton() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button
      type="button"
      data-ocid="sticky.book_inspection.button"
      onClick={() =>
        document
          .getElementById("contact")
          ?.scrollIntoView({ behavior: "smooth" })
      }
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-teal text-background font-bold text-sm px-5 py-3 rounded-full shadow-lg hover:opacity-90 transition-all duration-200"
      style={{ boxShadow: "0 4px 24px oklch(0.72 0.18 185 / 0.4)" }}
    >
      <Plane size={15} />
      Book Inspection
    </button>
  );
}

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// ─── NAV ──────────────────────────────────────────────────────────────────────
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Services", id: "services" },
    { label: "How It Works", id: "technology" },
    { label: "Industries", id: "industries" },
    { label: "Case Study", id: "case-study" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "backdrop-blur-md bg-background/90 border-b border-border/50 shadow-md"
          : "bg-transparent",
      )}
      data-ocid="nav.panel"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-12 py-4">
        {/* Logo */}
        <a
          href="https://droneasaservice.com"
          className="flex items-center gap-2 group"
          data-ocid="nav.logo.link"
        >
          <div className="p-1.5 rounded-lg bg-teal/10 border border-teal/20 group-hover:bg-teal/20 transition-colors">
            <Plane className="text-teal" size={18} strokeWidth={1.8} />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">
            Drone-as-a-<span className="text-teal">Service (DaaS)</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          {links.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => scrollTo(l.id)}
                data-ocid={`nav.${l.id}.link`}
                className="hover:text-foreground transition-colors font-medium"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            data-ocid="nav.sample_report.button"
            onClick={() => scrollTo("contact")}
            className="border-teal/50 text-teal hover:bg-teal/10 text-xs"
          >
            Request Sample Report
          </Button>
          <Button
            size="sm"
            data-ocid="nav.book_inspection.button"
            onClick={() => scrollTo("contact")}
            className="bg-teal text-background hover:opacity-90 font-semibold text-xs"
          >
            Book Inspection
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden text-foreground p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          data-ocid="nav.mobile_menu.button"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-card border-b border-border px-6 py-5 flex flex-col gap-4">
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => {
                scrollTo(l.id);
                setOpen(false);
              }}
              className="text-left text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
            >
              {l.label}
            </button>
          ))}
          <Button
            data-ocid="nav.mobile_book.button"
            onClick={() => {
              scrollTo("contact");
              setOpen(false);
            }}
            className="bg-teal text-background font-semibold"
          >
            Book Inspection
          </Button>
        </div>
      )}
    </nav>
  );
}

// ─── SECTION 1: HERO ─────────────────────────────────────────────────────────
function HeroSection() {
  const ref = useScrollReveal();
  return (
    <header
      className="relative min-h-screen flex flex-col overflow-hidden bg-background"
      data-ocid="hero.section"
    >
      {/* Grid bg */}
      {/* Real aerial background image */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <img
          src="/assets/generated/hero-roof-aerial-bg.dim_1600x900.jpg"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,0,0,0.85) 40%, rgba(0,0,0,0.5) 100%)",
          }}
        />
      </div>
      {/* Teal radial halo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 25% 55%, oklch(0.72 0.18 185 / 0.07) 0%, transparent 65%)",
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" />

      {/* Hero body */}
      <div
        ref={ref}
        className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto w-full px-6 lg:px-12 pt-32 pb-20"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Left: copy */}
          <div className="section-reveal">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-teal/30 bg-teal/8 text-xs font-mono tracking-wider text-teal mb-7">
              <ShieldCheck size={12} />
              FAA Part 107 Certified · All Roof Types
            </div>

            {/* H1 */}
            <h1 className="font-display font-bold leading-[1.05] tracking-tight mb-6">
              <span className="block text-5xl lg:text-6xl xl:text-7xl text-foreground">
                Drone Roof Inspection
                <br />
                for Every Property
              </span>
              <span
                className="block text-5xl lg:text-6xl xl:text-7xl mt-2"
                style={{ color: "oklch(var(--teal))" }}
              >
                Built on Centimeter Precision.
              </span>
            </h1>

            {/* Pain-point sub-copy */}
            <p className="text-lg text-foreground/75 leading-relaxed mb-3 max-w-xl">
              Manual inspections miss 40% of defects and put your crew at risk.
            </p>
            <p className="text-lg text-foreground/75 leading-relaxed mb-8 max-w-xl">
              Drone-as-a-Service (DaaS) eliminates guesswork with AI-powered
              aerial data —
              <strong className="text-foreground font-semibold">
                {" "}
                80% faster, zero crew on roof
              </strong>
              , reports delivered within 24 hours.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-10">
              <Button
                size="lg"
                data-ocid="hero.primary_button"
                onClick={() => scrollTo("contact")}
                className="bg-teal text-background hover:opacity-90 font-bold text-base px-7 py-3"
                style={{ boxShadow: "0 4px 20px oklch(0.72 0.18 185 / 0.35)" }}
              >
                Get My Aerial Assessment
                <ArrowRight size={16} className="ml-2" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                data-ocid="hero.secondary_button"
                onClick={() => scrollTo("contact")}
                className="border-teal/50 text-teal hover:bg-teal/10 font-semibold text-base px-7 py-3"
              >
                View Sample Report
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { val: "±2cm", label: "GSD Accuracy" },
                { val: "0.05°C", label: "Thermal Sensitivity" },
                { val: "80%", label: "Time Saved" },
                { val: "24hr", label: "Report Delivery" },
              ].map((s) => (
                <div
                  key={s.val}
                  className="text-center p-3 rounded-xl border border-border/50 bg-card/50"
                >
                  <div
                    className="font-mono font-bold text-xl"
                    style={{ color: "oklch(var(--amber-stat))" }}
                  >
                    {s.val}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5 font-medium">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: image with HUD overlay */}
          <div className="section-reveal stagger-2 relative">
            <div
              className="relative rounded-2xl overflow-hidden border border-teal/25"
              style={{
                boxShadow:
                  "0 0 60px oklch(0.72 0.18 185 / 0.2), 0 20px 60px rgba(0,0,0,0.5)",
              }}
            >
              <img
                src="/assets/generated/hero-orthomosaic-aerial.dim_1400x800.jpg"
                alt="Aerial orthomosaic roof survey showing annotated inspection data"
                className="w-full h-auto block"
              />
              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none" />

              {/* HUD chips */}
              {/* Top-left: thermal anomaly */}
              <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-background/80 border border-red-500/40 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                </span>
                <span className="text-xs font-mono text-red-400 font-medium">
                  THERMAL ANOMALY · 38.4°C
                </span>
              </div>

              {/* Top-right: GSD */}
              <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-background/80 border border-teal/40 backdrop-blur-sm">
                <span
                  className="h-2 w-2 rounded-full bg-teal"
                  style={{ boxShadow: "0 0 6px oklch(0.72 0.18 185 / 0.8)" }}
                />
                <span className="text-xs font-mono text-teal font-medium">
                  ±1.8cm GSD · Calibrated
                </span>
              </div>

              {/* Bottom-right: moisture */}
              <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-background/80 border border-amber-500/40 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
                </span>
                <span className="text-xs font-mono text-amber-400 font-medium">
                  MOISTURE DETECTED · Sector 4B
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

// ─── SECTION 2: VALIDATION STRIP ─────────────────────────────────────────────
function ValidationStrip() {
  const items = [
    "FAA Part 107 Certified",
    "ISO 9001 Compliant",
    "OSHA Safety Standard",
    "Residential Roofing",
    "Commercial Buildings",
    "Insurance & Claims",
    "Solar & Renewable Energy",
    "Municipal Infrastructure",
  ];
  return (
    <aside
      aria-label="Client industries and certifications"
      className="relative bg-card border-y border-border/60 overflow-hidden py-16"
      style={{ borderTop: "2px solid oklch(0.72 0.18 185 / 0.4)" }}
      data-ocid="validation.section"
    >
      <div className="text-center mb-8 px-6">
        <h2 className="font-display font-bold text-3xl lg:text-4xl text-foreground mb-3">
          Stop Sending Crews Up.{" "}
          <span style={{ color: "oklch(var(--teal))" }}>
            Start Sending Data Down.
          </span>
        </h2>
        <p className="text-base text-foreground/65 max-w-xl mx-auto">
          Trusted by homeowners, contractors, property managers, and insurers
          across North America.
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="flex gap-6 animate-scroll-left whitespace-nowrap">
          {[
            ...items.map((it) => ({ key: `a-${it}`, label: it })),
            ...items.map((it) => ({ key: `b-${it}`, label: it })),
          ].map(({ key, label }) => (
            <div
              key={key}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border/60 bg-background/40 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-default text-sm font-medium flex-shrink-0"
            >
              <ShieldCheck size={13} className="text-teal flex-shrink-0" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

// ─── SECTION 3: COMPARISON ───────────────────────────────────────────────────
function ComparisonSection() {
  const ref = useScrollReveal();
  const rows = [
    {
      problem: "Crew on roof — OSHA liability, $150/hr",
      solution: "Zero crew on roof — fully remote operations",
    },
    {
      problem: "Subjective visual — 40% defects missed",
      solution: "4K RGB + AI detection — 94% accuracy rate",
    },
    {
      problem: "Hand sketches — not CAD-compatible",
      solution: "CAD/DWG/GeoTIFF exports — ready to ingest",
    },
    {
      problem: "3–5 day report turnaround",
      solution: "24-hour report delivery — guaranteed",
    },
    {
      problem: "No thermal data — moisture stays hidden",
      solution: "Radiometric thermal — 0.05°C sensitivity",
    },
    {
      problem: "No record — rebid every single time",
      solution: "Permanent cloud record — every flight logged",
    },
  ];

  return (
    <section
      id="services"
      aria-label="Manual inspection vs Drone-as-a-Service (DaaS) comparison"
      className="py-24 px-6 lg:px-12 max-w-7xl mx-auto"
      data-ocid="comparison.section"
    >
      <div ref={ref}>
        <div className="section-reveal text-center mb-16">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-teal mb-4">
            The Precision Difference
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-400 text-sm font-semibold mb-6">
            <span>⚠</span>
            <span>
              The Cost of Not Knowing: $50K in Undetected Moisture Damage Per
              Year
            </span>
          </div>
          <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-5">
            Stop Guessing.{" "}
            <span style={{ color: "oklch(var(--teal))" }}>Start Knowing.</span>
          </h2>
          <p className="text-lg text-foreground/65 max-w-2xl mx-auto">
            Every dollar you spend on a manual inspection is a dollar spent on
            incomplete data.
          </p>
        </div>

        <div className="section-reveal stagger-1 relative rounded-2xl border border-border/60 bg-card overflow-hidden">
          {/* Column headers */}
          <div className="grid grid-cols-[1fr_auto_1fr] border-b border-border/60">
            <div className="flex items-center gap-3 px-8 py-5 border-r border-border/40">
              <AlertTriangle
                size={18}
                className="text-orange-400 flex-shrink-0"
              />
              <span className="font-display font-bold text-base text-orange-400">
                Manual Inspection
              </span>
            </div>
            <div className="flex items-center justify-center px-4 py-5">
              <div className="p-2 rounded-full bg-teal/10 border border-teal/20">
                <ArrowLeftRight size={16} className="text-teal" />
              </div>
            </div>
            <div className="flex items-center gap-3 px-8 py-5 border-l border-border/40">
              <CheckCircle2 size={18} className="text-teal flex-shrink-0" />
              <span className="font-display font-bold text-base text-teal">
                Drone-as-a-Service (DaaS) Aerial Survey
              </span>
            </div>
          </div>

          {/* Rows */}
          {rows.map((row) => (
            <div
              key={row.problem}
              className="grid grid-cols-[1fr_auto_1fr] border-b border-border/30 last:border-0 group hover:bg-background/30 transition-colors duration-200"
            >
              <div className="flex items-start gap-3 px-8 py-5 border-r border-border/30">
                <span className="text-orange-400/60 text-xs font-mono mt-0.5 flex-shrink-0">
                  ⚠
                </span>
                <span className="text-sm text-orange-300/80 leading-relaxed">
                  {row.problem}
                </span>
              </div>
              <div className="flex items-center justify-center px-4 py-5">
                <div className="w-px h-full bg-border/40" />
              </div>
              <div className="flex items-start gap-3 px-8 py-5 border-l border-border/30">
                <CheckCircle2
                  size={14}
                  className="text-teal flex-shrink-0 mt-0.5"
                />
                <span className="text-sm text-foreground/85 leading-relaxed">
                  {row.solution}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="section-reveal stagger-2 text-center mt-10">
          <Button
            variant="outline"
            data-ocid="comparison.casestudy.button"
            onClick={() => scrollTo("case-study")}
            className="border-teal/50 text-teal hover:bg-teal/10 font-semibold"
          >
            See the Difference in Action
            <ArrowRight size={15} className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 4: CORE TECHNOLOGY ──────────────────────────────────────────────
function TechnologySection() {
  const ref = useScrollReveal();
  const cards = [
    {
      icon: MapPin,
      stat: "±2cm GSD",
      buyer: "For: Engineers & PMs",
      image: "/assets/generated/tech-rgb-orthomosaic.dim_800x500.jpg",
      title: "RGB Orthomosaic Mapping",
      tagline:
        "1cm/pixel georeferenced maps your CAD software ingests directly.",
      body: "We stitch hundreds of overlapping aerial frames into a single, millimeter-accurate 2D map of your entire roof envelope. Every drainage point, HVAC unit, and surface anomaly — mapped to a real-world coordinate.",
      deliverables: [
        "GeoTIFF",
        "DWG/DXF Export",
        "Georeferenced PNG",
        "Measurement Report",
      ],
    },
    {
      icon: Thermometer,
      stat: "0.05°C Sensitivity",
      buyer: "For: Facility Managers & Insurance",
      image: "/assets/generated/tech-thermal-imaging.dim_800x500.jpg",
      title: "Radiometric Thermal Imaging",
      tagline:
        "Moisture trapped under your membrane shows up as heat — before it costs $40,000.",
      body: "Our thermal sensors capture calibrated temperature data for every pixel. Wet insulation retains heat differently than dry membrane. We find it, map it, and tell you exactly where to cut.",
      deliverables: [
        "Thermal GeoTIFF",
        "Annotated PDF",
        "Moisture Zone Map",
        "Repair Priority List",
      ],
    },
    {
      icon: Cpu,
      stat: "94% Accuracy",
      buyer: "For: Adjusters & Asset Managers",
      image: "/assets/generated/tech-ai-detection.dim_800x500.jpg",
      title: "AI Anomaly Detection",
      tagline:
        "Every crack, rust bloom, and hail strike — scored, mapped, and prioritized.",
      body: "Our computer vision model is trained on thousands of roof defects across residential, commercial, and industrial properties. It doesn't just flag problems — it classifies severity, assigns a repair urgency score, and plots each finding on your roof map.",
      deliverables: [
        "Anomaly Report PDF",
        "Severity Score Matrix",
        "Coordinate Map",
        "Insurance-Ready Docs",
      ],
    },
  ];

  const steps = [
    { num: "01", label: "Site Flight", sub: "48hr deployment" },
    { num: "02", label: "Data Processing", sub: "Overnight stitching" },
    { num: "03", label: "AI Analysis", sub: "Anomaly detection" },
    { num: "04", label: "Your Report", sub: "24hr cloud delivery" },
  ];

  return (
    <section
      id="technology"
      aria-label="Core aerial inspection technologies"
      className="py-24 bg-card/40"
      data-ocid="technology.section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={ref}>
          <div className="section-reveal text-center mb-16">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-teal mb-4">
              Core Technology
            </p>
            <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-5">
              Your Roof Is Telling You
              <br />
              <span style={{ color: "oklch(var(--teal))" }}>
                Something. Are You Listening?
              </span>
            </h2>
            <p className="text-lg text-foreground/65 max-w-2xl mx-auto">
              Each technology solves a distinct failure mode. Together, they
              give you the full picture.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-14">
            {cards.map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={cn(
                    "section-reveal rounded-2xl border border-border/60 bg-card p-7 flex flex-col gap-5 hover:-translate-y-1 transition-all duration-300",
                    `stagger-${i + 1}`,
                  )}
                  style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.25)" }}
                >
                  {/* Card image */}
                  <div className="relative overflow-hidden rounded-xl mb-2 -mx-1">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-44 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent pointer-events-none" />
                    <span
                      className="absolute top-3 right-3 text-xs font-mono font-bold px-3 py-1.5 rounded-full border backdrop-blur-sm"
                      style={{
                        color: "oklch(var(--amber-stat))",
                        borderColor: "oklch(var(--amber-stat) / 0.4)",
                        backgroundColor: "oklch(0.12 0.02 185 / 0.85)",
                      }}
                    >
                      {card.stat}
                    </span>
                    <div className="absolute bottom-3 left-3 p-2.5 rounded-xl bg-teal/10 border border-teal/25 backdrop-blur-sm">
                      <Icon size={20} className="text-teal" />
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-mono text-muted-foreground bg-muted/40 px-2 py-1 rounded-md">
                      {card.buyer}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-xl mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm font-semibold text-teal/90 italic mb-3">
                      {card.tagline}
                    </p>
                    <p className="text-sm text-foreground/70 leading-relaxed">
                      {card.body}
                    </p>
                  </div>

                  <div className="mt-auto">
                    <p className="text-xs font-mono tracking-wider uppercase text-muted-foreground mb-2">
                      Deliverables
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {card.deliverables.map((d) => (
                        <span
                          key={d}
                          className="text-xs px-2.5 py-1 rounded-md bg-background/60 border border-border/50 text-foreground/70"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Delivery timeline */}
          <div className="section-reveal stagger-3 bg-card border border-teal/15 rounded-2xl p-8">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-teal mb-8 text-center">
              How Your Data Is Delivered
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, i) => (
                <div
                  key={step.num}
                  className="relative flex flex-col items-center text-center"
                >
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-6 left-[calc(50%+28px)] right-0 border-t border-dashed border-teal/30" />
                  )}
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-mono font-bold text-sm mb-4 border-2 border-teal/50 bg-teal/10"
                    style={{ color: "oklch(var(--teal))" }}
                  >
                    {step.num}
                  </div>
                  <p className="font-display font-bold text-base mb-1">
                    {step.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{step.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 5: INTEGRATION ECOSYSTEM ───────────────────────────────────────
function IntegrationSection() {
  const ref = useScrollReveal();
  const integrations = [
    { icon: Building2, label: "Autodesk / AutoCAD", type: "CAD/DWG Export" },
    { icon: FileText, label: "Procore", type: "Project Documentation" },
    { icon: Layers, label: "Bluebeam", type: "PDF Markup & Review" },
    { icon: Database, label: "Excel / CSV", type: "Data Tables" },
    { icon: MapPin, label: "GIS / QGIS", type: "Georeferenced Layers" },
    { icon: FileText, label: "Insurance Portal", type: "Claims Documentation" },
  ];

  return (
    <section
      id="integrations"
      aria-label="Software integrations"
      className="py-24 px-6 lg:px-12"
      data-ocid="integrations.section"
    >
      <div className="max-w-7xl mx-auto">
        <div ref={ref}>
          <div className="section-reveal text-center mb-16">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-teal mb-4">
              Workflow Integration
            </p>
            <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-5">
              Your Data Doesn't Sit in a Folder.
              <br />
              <span style={{ color: "oklch(var(--teal))" }}>
                It Flows Into Your Stack.
              </span>
            </h2>
            <p className="text-lg text-foreground/65 max-w-2xl mx-auto">
              Professional buyers need data that works with their existing
              tools. Here's what we deliver.
            </p>
          </div>

          {/* Hub card */}
          <div className="flex flex-col items-center gap-8">
            <div
              className="flex items-center gap-3 px-8 py-4 rounded-2xl border-2 border-teal/40 bg-card"
              style={{ boxShadow: "0 0 40px oklch(0.72 0.18 185 / 0.15)" }}
            >
              <div className="p-2 rounded-lg bg-teal/15">
                <Plane size={20} className="text-teal" />
              </div>
              <div>
                <div className="font-display font-bold text-base">
                  DaaS Report
                </div>
                <div className="text-xs text-muted-foreground font-mono">
                  Secure cloud delivery
                </div>
              </div>
            </div>

            {/* Dashed line */}
            <div className="w-px h-8 border-l-2 border-dashed border-teal/30" />

            {/* Integration grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-3xl">
              {integrations.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="section-reveal flex items-center gap-3 px-5 py-4 rounded-xl border border-border/60 bg-card hover:-translate-y-0.5 hover:border-teal/30 transition-all duration-200"
                  >
                    <div className="p-2.5 rounded-lg bg-background/60 border border-border/40 flex-shrink-0">
                      <Icon size={16} className="text-teal" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{item.label}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.type}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="section-reveal text-center mt-10">
            <p className="text-sm text-muted-foreground">
              All formats delivered via secure cloud link —
              <strong className="text-foreground">
                {" "}
                no software install required.
              </strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 6: CASE STUDY ───────────────────────────────────────────────────
function CaseStudySection() {
  const ref = useScrollReveal();
  return (
    <section
      id="case-study"
      aria-label="Case study"
      className="py-24 bg-card/40"
      data-ocid="casestudy.section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={ref}>
          <div className="section-reveal text-center mb-14">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-teal mb-4">
              Evidence in Action
            </p>
            <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight">
              How We Caught a
              <span style={{ color: "oklch(var(--teal))" }}> $50,000 Leak</span>
              <br />
              Before It Became a Claim
            </h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-10 items-start">
            {/* Left: image */}
            <div className="section-reveal lg:col-span-3">
              <div
                className="relative rounded-2xl overflow-hidden border border-teal/25"
                style={{
                  boxShadow:
                    "0 0 50px oklch(0.72 0.18 185 / 0.18), 0 20px 50px rgba(0,0,0,0.5)",
                }}
              >
                <img
                  src="/assets/generated/casestudy-thermal-heatmap.dim_1200x700.jpg"
                  alt="Thermal heatmap showing moisture anomaly detection in aerial roof survey"
                  className="w-full h-auto block"
                />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 px-4 py-2 rounded-lg bg-background/85 border border-amber-500/50 backdrop-blur-sm">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
                  </span>
                  <span className="text-xs font-mono font-bold text-amber-400">
                    MOISTURE ANOMALY DETECTED · Sector 7C · 38.4°C
                  </span>
                </div>
              </div>
            </div>

            {/* Right: details */}
            <div className="section-reveal stagger-2 lg:col-span-2 flex flex-col gap-6">
              <div>
                <Badge className="bg-teal/10 text-teal border-teal/30 text-xs font-mono mb-3">
                  Large Residential Complex · Chicago, IL
                </Badge>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  A 180,000 sqft flat roof with suspected membrane failure.
                  Manual inspection had cleared it two months prior.
                </p>
              </div>

              {/* Outcome stats */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { val: "6", label: "Anomaly zones identified" },
                  { val: "$50K+", label: "In damage caught pre-claim" },
                  { val: "2 days", label: "Flight to full report" },
                ].map((s) => (
                  <div
                    key={s.val}
                    className="text-center p-3 rounded-xl bg-card border border-border/50"
                  >
                    <div
                      className="font-mono font-bold text-lg mb-1"
                      style={{ color: "oklch(var(--amber-stat))" }}
                    >
                      {s.val}
                    </div>
                    <div className="text-xs text-muted-foreground leading-tight">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Outcomes */}
              <div className="flex flex-col gap-2.5">
                {[
                  "Moisture entrapment found in 3 quadrants — invisible to visual inspection",
                  "Insurance claim filed with georeferenced evidence package",
                  "Targeted repair reduced remediation cost by 64%",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={14}
                      className="text-teal flex-shrink-0 mt-0.5"
                    />
                    <p className="text-sm text-foreground/80">{item}</p>
                  </div>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="border-l-2 border-teal pl-4">
                <p className="text-sm italic text-foreground/80 leading-relaxed">
                  "The thermal map showed us exactly where to cut. We didn't
                  have to guess — and we saved $50,000 in emergency repairs."
                </p>
                <footer className="mt-2 text-xs text-muted-foreground font-mono">
                  Marcus T., Property Manager — Midwest Asset Group
                </footer>
              </blockquote>

              <Button
                data-ocid="casestudy.contact.button"
                onClick={() => scrollTo("contact")}
                className="bg-teal text-background hover:opacity-90 font-bold"
                style={{ boxShadow: "0 4px 20px oklch(0.72 0.18 185 / 0.3)" }}
              >
                Get the Same for My Property
                <ArrowRight size={15} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 7: INDUSTRIES TABS ──────────────────────────────────────────────
function IndustriesSection() {
  const ref = useScrollReveal();
  const tabs = [
    {
      id: "property",
      label: "Property Managers",
      icon: Building2,
      headline: "Know Your Roof Before Your Tenant Calls.",
      description:
        "Proactive aerial inspections give property managers a documented, timestamped record of every roof surface — preventing emergency repairs and strengthening lease renewal positions.",
      workflow: [
        "Annual inspection flight scheduled around tenant schedule",
        "AI anomaly report flags drainage issues before winter",
        "GeoTIFF + PDF delivered to your facilities team",
        "Cloud archive builds a 5-year maintenance history",
      ],
      stats: [
        { val: "73%", label: "Fewer emergency calls" },
        { val: "5yr", label: "Data continuity" },
      ],
    },
    {
      id: "solar",
      label: "Solar Installers",
      icon: Zap,
      headline: "Pre-Survey Precision Before You Set a Single Panel.",
      description:
        "Solar installation teams use our orthomosaic maps to plan panel layout, identify load-bearing zones, and flag roof penetrations — reducing rework costs by up to 60%.",
      workflow: [
        "Orthomosaic map exported directly to PV design software",
        "Thermal scan identifies pre-existing moisture — no post-install surprises",
        "Obstruction and slope analysis automated",
        "Deliverables formatted for permitting documentation",
      ],
      stats: [
        { val: "60%", label: "Less rework" },
        { val: "48hr", label: "Pre-survey delivery" },
      ],
    },
    {
      id: "insurance",
      label: "Insurance Adjusters",
      icon: FileText,
      headline: "Georeferenced Evidence. Defensible Claims.",
      description:
        "Insurance adjusters receive a court-ready, GPS-anchored damage report — no ladder, no subjectivity, no liability. Every anomaly has a coordinate, a temperature, and a severity score.",
      workflow: [
        "Post-storm flight dispatched within 48 hours",
        "AI model classifies hail, impact, and ponding damage",
        "Severity score matrix mapped to coverage zones",
        "Full report package ready for claim submission",
      ],
      stats: [
        { val: "94%", label: "Detection accuracy" },
        { val: "24hr", label: "Claim-ready report" },
      ],
    },
  ];

  return (
    <section
      id="industries"
      aria-label="Industry solutions"
      className="py-24 px-6 lg:px-12"
      data-ocid="industries.section"
    >
      <div className="max-w-7xl mx-auto">
        <div ref={ref}>
          <div className="section-reveal text-center mb-14">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-teal mb-4">
              Industry Solutions
            </p>
            <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-5">
              Built for How Your Team
              <span style={{ color: "oklch(var(--teal))" }}>
                {" "}
                Actually Works.
              </span>
            </h2>
            <p className="text-lg text-foreground/65 max-w-xl mx-auto">
              Different industries. Different pressures. One platform that
              adapts to your workflow.
            </p>
          </div>

          <div className="section-reveal stagger-1">
            <Tabs defaultValue="property" data-ocid="industries.tab">
              <TabsList className="w-full max-w-lg mx-auto grid grid-cols-3 mb-10 bg-card border border-border/60">
                {tabs.map((t) => (
                  <TabsTrigger
                    key={t.id}
                    value={t.id}
                    data-ocid={`industries.${t.id}.tab`}
                    className="text-xs sm:text-sm font-semibold data-[state=active]:bg-teal data-[state=active]:text-background"
                  >
                    {t.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {tabs.map((tab) => {
                const TabIcon = tab.icon;
                return (
                  <TabsContent key={tab.id} value={tab.id}>
                    <div className="grid lg:grid-cols-2 gap-10 items-start bg-card rounded-2xl border border-border/60 p-8">
                      <div>
                        <div className="flex items-center gap-3 mb-5">
                          <div className="p-2.5 rounded-xl bg-teal/10 border border-teal/20">
                            <TabIcon size={20} className="text-teal" />
                          </div>
                          <h3 className="font-display font-bold text-2xl">
                            {tab.headline}
                          </h3>
                        </div>
                        <p className="text-foreground/70 leading-relaxed mb-6">
                          {tab.description}
                        </p>
                        <div className="flex gap-5 mb-6">
                          {tab.stats.map((s) => (
                            <div
                              key={s.val}
                              className="text-center p-3 rounded-xl bg-background/50 border border-border/40 flex-1"
                            >
                              <div
                                className="font-mono font-bold text-2xl"
                                style={{ color: "oklch(var(--amber-stat))" }}
                              >
                                {s.val}
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                {s.label}
                              </div>
                            </div>
                          ))}
                        </div>
                        <Button
                          data-ocid={`industries.${tab.id}.cta.button`}
                          onClick={() => scrollTo("contact")}
                          className="bg-teal text-background hover:opacity-90 font-bold"
                        >
                          Get a Quote for {tab.label}
                          <ArrowRight size={15} className="ml-2" />
                        </Button>
                      </div>
                      <div>
                        <p className="text-xs font-mono tracking-[0.15em] uppercase text-muted-foreground mb-4">
                          Your Workflow with DaaS
                        </p>
                        <div className="flex flex-col gap-3">
                          {tab.workflow.map((step, i) => (
                            <div key={step} className="flex items-start gap-4">
                              <div
                                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold flex-shrink-0 border border-teal/40"
                                style={{
                                  color: "oklch(var(--teal))",
                                  backgroundColor: "oklch(var(--teal) / 0.08)",
                                }}
                              >
                                {i + 1}
                              </div>
                              <p className="text-sm text-foreground/75 leading-relaxed pt-1">
                                {step}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                );
              })}
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 8: CONTACT / CTA ────────────────────────────────────────────────
function ContactSection() {
  const ref = useScrollReveal();
  const { mutate, isPending, isSuccess, isError } = useSubmitInquiry();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [need, setNeed] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutate({
      industry: need || "General Inquiry",
      assetSize: location || "Not specified",
      name,
      email,
      phone,
    });
  }

  return (
    <section
      id="contact"
      aria-label="Book a discovery session"
      className="py-24 bg-card/40"
      data-ocid="contact.section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={ref}>
          <div className="section-reveal text-center mb-14">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-teal mb-4">
              No Obligation. No Ladder. Just Data.
            </p>
            <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight mb-5">
              Stop Guessing the Health
              <span style={{ color: "oklch(var(--teal))" }}>
                {" "}
                of Your Assets.
              </span>
            </h2>
            <p className="text-lg text-foreground/65 max-w-xl mx-auto">
              Get a technical consultation and a complimentary sample data set —
              at no cost.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-10 items-start">
            {/* Left: trust panel */}
            <div className="section-reveal lg:col-span-2">
              <div className="bg-card rounded-2xl border border-border/60 p-8 flex flex-col gap-7">
                {/* Label + headline */}
                <div>
                  <p className="font-mono text-xs tracking-[0.2em] uppercase text-teal mb-3">
                    Discovery Session
                  </p>
                  <h3 className="font-display font-bold text-2xl text-foreground mb-3 leading-snug">
                    Get the Full Picture —{" "}
                    <span style={{ color: "oklch(var(--teal))" }}>
                      Before You Commit to Anything.
                    </span>
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Most clients discover at least one critical issue in their
                    complimentary report walkthrough. Zero commitment required.
                  </p>
                </div>

                {/* Included items */}
                <div className="flex flex-col">
                  {[
                    {
                      title: "30-Min Technical Scope Call",
                      desc: "A certified pilot + data analyst reviews your roof asset and defines the exact flight parameters.",
                    },
                    {
                      title: "Sample Orthomosaic Report",
                      desc: "A real deliverable from a comparable property — so you know exactly what you're getting.",
                    },
                    {
                      title: "Thermal Anomaly Walkthrough",
                      desc: "We explain every heat signature and moisture zone in plain language, no jargon.",
                    },
                    {
                      title: "Custom Quote — Your Asset Size",
                      desc: "Transparent pricing based on square footage, not a generic number from a price sheet.",
                    },
                  ].map((item, idx, arr) => (
                    <div
                      key={item.title}
                      className={`flex items-start gap-4 py-4 ${idx < arr.length - 1 ? "border-b border-border/30" : ""}`}
                    >
                      <div className="p-1.5 rounded-full bg-teal/10 border border-teal/20 flex-shrink-0 mt-0.5">
                        <CheckCircle2 size={14} className="text-teal" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground mb-0.5">
                          {item.title}
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Trust footer strip */}
                <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2 border-t border-border/30">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar size={12} className="text-teal flex-shrink-0" />
                    Replied within 4 hours
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <ShieldCheck
                      size={12}
                      className="text-teal flex-shrink-0"
                    />
                    FAA Part 107 · Zero Commitment
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CheckCircle2
                      size={12}
                      className="text-teal flex-shrink-0"
                    />
                    No Sales Pressure
                  </div>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="section-reveal stagger-2 lg:col-span-3">
              <div
                className="bg-card rounded-2xl border border-border/60 p-8"
                style={{ borderTop: "2px solid oklch(0.72 0.18 185 / 0.6)" }}
                data-ocid="contact.form.panel"
              >
                {isSuccess ? (
                  <div
                    className="flex flex-col items-center justify-center py-12 gap-4"
                    data-ocid="contact.success_state"
                  >
                    <div className="p-4 rounded-full bg-teal/10 border border-teal/30">
                      <CheckCircle2 size={32} className="text-teal" />
                    </div>
                    <h3 className="font-display font-bold text-xl">
                      We're on it.
                    </h3>
                    <p className="text-center text-foreground/70 max-w-xs">
                      We'll reach out within 4 business hours with your
                      discovery session details.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4"
                    data-ocid="contact.modal"
                  >
                    {/* Form header */}
                    <div className="mb-2">
                      <p className="font-mono text-xs tracking-[0.2em] uppercase text-teal mb-2">
                        Request Your Free Discovery Session
                      </p>
                      <h3 className="font-display font-bold text-xl text-foreground mb-1.5">
                        Ready to See What Your Roof Is Hiding?
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Fill in below and a certified DaaS analyst will reach
                        out within 4 business hours.
                      </p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FloatInput
                        label="Full Name"
                        value={name}
                        onChange={setName}
                        required
                        ocid="contact.name.input"
                      />
                      <FloatInput
                        label="Work Email"
                        type="email"
                        value={email}
                        onChange={setEmail}
                        required
                        ocid="contact.email.input"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FloatInput
                        label="Phone Number"
                        type="tel"
                        value={phone}
                        onChange={setPhone}
                        required
                        ocid="contact.phone.input"
                      />
                      <FloatInput
                        label="Property Location / City (optional)"
                        value={location}
                        onChange={setLocation}
                        ocid="contact.location.input"
                      />
                    </div>

                    <div>
                      <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1.5">
                        What best describes your need?
                      </p>
                      <Select onValueChange={setNeed}>
                        <SelectTrigger
                          className="bg-card border-border text-foreground focus:border-teal focus:ring-1 focus:ring-teal/30"
                          data-ocid="contact.need.select"
                        >
                          <SelectValue placeholder="What best describes your need?" />
                        </SelectTrigger>
                        <SelectContent>
                          {[
                            "Damage Assessment",
                            "Insurance Claim",
                            "Pre-Sale Inspection",
                            "Preventive Maintenance",
                            "Solar Planning",
                            "Other",
                          ].map((opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {isError && (
                      <p
                        className="text-sm text-red-400 text-center"
                        data-ocid="contact.error_state"
                      >
                        Something went wrong. Please try again or email us
                        directly.
                      </p>
                    )}

                    <Button
                      type="submit"
                      disabled={isPending}
                      data-ocid="contact.submit_button"
                      className="w-full bg-teal text-background hover:opacity-90 font-bold text-base py-3 mt-2"
                      style={{
                        boxShadow: "0 4px 20px oklch(0.72 0.18 185 / 0.35)",
                      }}
                    >
                      {isPending
                        ? "Sending..."
                        : "Request My Free Consultation"}
                    </Button>
                    <p className="text-xs text-muted-foreground text-center mt-1">
                      ⚡ Typically responded to within 4 business hours
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  return (
    <footer
      className="bg-card border-t border-border/60 py-12 px-6 lg:px-12"
      data-ocid="footer.section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 rounded-lg bg-teal/10 border border-teal/20">
                <Plane className="text-teal" size={16} />
              </div>
              <span className="font-display font-bold text-base">
                Drone-as-a-<span className="text-teal">Service (DaaS)</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Aerial Roof Intelligence · FAA Part 107 Certified
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-mono tracking-[0.15em] uppercase text-muted-foreground mb-4">
              Navigation
            </p>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "Services", id: "services" },
                { label: "How It Works", id: "technology" },
                { label: "Industries", id: "industries" },
                { label: "Case Study", id: "case-study" },
                { label: "Contact", id: "contact" },
              ].map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => scrollTo(l.id)}
                  data-ocid={`footer.${l.id}.link`}
                  className="text-left text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <p className="text-xs font-mono tracking-[0.15em] uppercase text-muted-foreground mb-4">
              Certifications
            </p>
            <div className="flex flex-wrap gap-2">
              {["FAA Part 107", "ISO 9001", "OSHA Compliant"].map((cert) => (
                <span
                  key={cert}
                  className="text-xs px-3 py-1.5 rounded-full border border-teal/30 bg-teal/8 text-teal font-mono"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {year} Drone-as-a-Service (DaaS). All rights reserved.</span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Built with ❤ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <HeroSection />
        <ValidationStrip />
        <ComparisonSection />
        <TechnologySection />
        <IntegrationSection />
        <CaseStudySection />
        <IndustriesSection />
        <ContactSection />
      </main>
      <Footer />
      <StickyBookButton />
    </div>
  );
}
