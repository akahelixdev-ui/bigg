import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  ImageBand,
  AboutVisual,
  ResearchAreas,
  Expertise,
  Methodology,
  WhyCollaborate,
  Academic,
  Faq,
} from "@/components/site/Sections";
import { ArrowRight, ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { getAppUrl } from "@/lib/appLinks";

const DnaHelix = lazy(() => import("@/components/site/DnaHelix"));

const NAV = [
  { id: "about", label: "Institute" },
  { id: "areas", label: "Research" },
  { id: "capabilities", label: "Capabilities" },
  { id: "process", label: "Collaboration" },
  { id: "portal", label: "Portal" },
  { id: "insights", label: "Insights" },
  { id: "faq", label: "FAQs" },
  { id: "contact", label: "Contact" },
];

const CAPABILITIES = [
  { n: "01", title: "Genomic sequencing", body: "Study design support, sample handling and sequencing workflows for whole-genome, exome and targeted panels." },
  { n: "02", title: "Bioinformatics & analysis", body: "Reproducible pipelines for variant calling, annotation, expression analysis and population-level interpretation." },
  { n: "03", title: "Molecular diagnostics research", body: "Assay development and validation studies for genetic markers relevant to clinical and public-health questions." },
  { n: "04", title: "Population & clinical genetics", body: "Cohort-based research design, consented sample collection and ethically governed data management." },
  { n: "05", title: "Biobanking & sample logistics", body: "Chain-of-custody tracking, storage and documentation aligned to the needs of each study protocol." },
  { n: "06", title: "Scientific reporting", body: "Clear, auditable reports and data packages prepared for internal review, regulatory dossiers or publication." },
];

const STEPS = [
  { n: "I", title: "Submit a proposal", body: "Share your research question, scope and timeline through a structured proposal." },
  { n: "II", title: "Scientific review", body: "Our team assesses feasibility, methodology and ethical requirements with you." },
  { n: "III", title: "Protocol & agreement", body: "We align on the protocol, deliverables, governance and a transparent agreement." },
  { n: "IV", title: "Execution", body: "Laboratory and analytical work proceeds with milestone updates throughout." },
  { n: "V", title: "Reporting & handover", body: "You receive documented results, datasets and support for next steps." },
];

const INSIGHT_TOPICS = [
  { tag: "Methods", title: "Notes on study design for genomic research partnerships" },
  { tag: "Perspective", title: "Building genomics capacity for South Asian populations" },
  { tag: "Guidance", title: "Preparing a strong research proposal for a CRO" },
];

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      ctx = gsap.context(() => {
        if (reduce) return;
        gsap.from("[data-hero-line] > span", { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.09, delay: 0.15 });
        gsap.from("[data-hero-fade]", { opacity: 0, y: 16, duration: 1, ease: "power3.out", stagger: 0.08, delay: 0.6 });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, { opacity: 0, y: 40, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
        });
        gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((el) => {
          gsap.from(el.querySelectorAll(".reveal-line > span"), { yPercent: 105, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 85%" } });
        });
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amt = Number(el.dataset["parallax"] ?? 60);
          gsap.to(el, { y: -amt, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-img-reveal]").forEach((el) => {
          gsap.fromTo(el, { clipPath: "inset(12% 8% 12% 8%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%" } });
        });
        gsap.utils.toArray<HTMLElement>("[data-img-parallax]").forEach((el) => {
          gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true } });
        });
        gsap.from("[data-step]", { opacity: 0, x: -30, duration: 0.9, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: "#process", start: "top 65%" } });
        gsap.fromTo("[data-progress]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 70%", end: "bottom 60%", scrub: true } });
        gsap.to("[data-hero-copy]", { y: -80, opacity: 0.2, ease: "none", scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true } });
      }, root);
    })();
    return () => { cancelled = true; ctx?.revert(); };
  }, []);

  return (
    <div ref={root} className="bg-background text-foreground">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">Skip to content</a>

      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a href="#top" className="flex items-baseline gap-3" aria-label="BIGG home">
            <span className="text-lg font-semibold tracking-[0.18em]">BIGG</span>
            <span className="eyebrow hidden text-muted-foreground 2xl:inline">Institute of Genetics &amp; Genomics</span>
          </a>
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-7 text-sm text-muted-foreground">
              {NAV.map((n) => (
                <li key={n.id} className={n.id === "portal" || n.id === "faq" ? "hidden xl:block" : ""}><a href={`#${n.id}`} className="transition-colors hover:text-foreground">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <a href={getAppUrl("/auth")} className="hidden whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary sm:inline-flex">Sign In</a>
            <a href={getAppUrl("/auth?mode=signup")} className="hidden whitespace-nowrap rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary sm:inline-flex">Sign Up</a>
            <a href={getAppUrl("/portal/new")} className="hidden whitespace-nowrap items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-ink-foreground transition-colors hover:bg-primary sm:inline-flex">
              Submit a Proposal <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <button className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {open && (
          <nav aria-label="Mobile" className="border-t border-border bg-background px-5 pb-6 md:hidden">
            <ul className="flex flex-col py-2">
              {NAV.map((n) => (
                <li key={n.id}><a href={`#${n.id}`} onClick={() => setOpen(false)} className="block border-b border-border py-4 text-2xl">{n.label}</a></li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={getAppUrl("/auth")} onClick={() => setOpen(false)} className="flex-1 rounded-full border border-border py-3 text-center text-sm font-medium">Sign In</a>
              <a href={getAppUrl("/auth?mode=signup")} onClick={() => setOpen(false)} className="flex-1 rounded-full border border-border py-3 text-center text-sm font-medium">Sign Up</a>
              <a href={getAppUrl("/portal/new")} onClick={() => setOpen(false)} className="w-full rounded-full bg-ink py-3 text-center text-sm font-medium text-ink-foreground">Submit a Proposal</a>
            </div>
          </nav>
        )}
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="relative min-h-[100svh] overflow-hidden">
          <div className="absolute inset-0 md:left-[35%]">
            <Suspense fallback={null}><DnaHelix /></Suspense>
          </div>
          <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-background via-background/70 to-transparent md:via-background/20" />

          <div data-hero-copy className="relative mx-auto grid min-h-[100svh] max-w-[1440px] grid-cols-12 px-5 pb-28 pt-32 md:px-10">
            <aside className="col-span-2 hidden flex-col justify-center lg:flex" aria-label="Sections">
              <ol className="space-y-3 border-l border-border pl-4 text-xs text-muted-foreground" data-hero-fade>
                {NAV.slice(0, 5).map((n, i) => (
                  <li key={n.id}><a href={`#${n.id}`} className={i === 0 ? "text-foreground" : "hover:text-foreground"}>{n.label}</a></li>
                ))}
              </ol>
            </aside>
            <div className="col-span-12 flex flex-col justify-center md:col-span-8 lg:col-span-6">
              <p className="eyebrow mb-8 text-primary" data-hero-fade>Contract Research Organization — Bangladesh</p>
              <h1 className="text-[clamp(2.75rem,7vw,6.5rem)] font-light leading-[0.95] tracking-[-0.035em]">
                <span data-hero-line className="reveal-line"><span className="block">Genomic research,</span></span>
                <span data-hero-line className="reveal-line"><span className="block">done with <em className="font-serif font-normal italic text-primary">rigour</em></span></span>
                <span data-hero-line className="reveal-line"><span className="block">and care.</span></span>
              </h1>
              <p className="mt-10 max-w-md text-base leading-relaxed text-muted-foreground" data-hero-fade>
                The Bangladesh Institute of Genetics and Genomics partners with researchers, institutions and industry to design, execute and report genetics and genomics studies.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3" data-hero-fade>
                <a href={getAppUrl("/portal/new")} className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-ink">
                  Submit a research proposal <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#capabilities" className="inline-flex items-center rounded-full border border-foreground/20 px-6 py-3.5 text-sm font-medium transition-colors hover:border-foreground">
                  Explore capabilities
                </a>
              </div>
            </div>
          </div>

          <a href="#about" className="absolute bottom-8 right-5 hidden items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-medium text-ink-foreground md:inline-flex md:right-10" data-hero-fade>
            <ArrowDown className="h-3.5 w-3.5" /> Scroll to explore
          </a>
        </section>

        <ImageBand />

        {/* About */}
        <section id="about" className="border-t border-border">
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-y-12 px-5 py-28 md:px-10 md:py-40">
            <div className="col-span-12 md:col-span-3">
              <p className="eyebrow text-muted-foreground">The Institute</p>
            </div>
            <div className="col-span-12 md:col-span-9" data-lines>
              <h2 className="text-[clamp(2rem,4.6vw,4.25rem)] font-light leading-[1.05] tracking-[-0.03em]">
                <span className="reveal-line"><span className="block">A research partner built for</span></span>
                <span className="reveal-line"><span className="block"><em className="font-serif italic">the genomic questions</em> that</span></span>
                <span className="reveal-line"><span className="block">matter to our region and beyond.</span></span>
              </h2>
              <div className="mt-16 grid gap-10 md:grid-cols-2" data-reveal>
                <p className="leading-relaxed text-muted-foreground">
                  BIGG operates as a contract research organization dedicated to genetics and genomics. We work alongside academic groups, healthcare institutions and life-science organisations who need a dependable partner for laboratory work, analysis and reporting.
                </p>
                <p className="leading-relaxed text-muted-foreground">
                  Our approach is collaborative and transparent: every engagement starts with the scientific question, is governed by clear ethical standards, and ends with results you can trust and build upon.
                </p>
              </div>
              <dl className="mt-20 grid border-t border-border sm:grid-cols-3" data-reveal>
                {[["Scientific integrity", "Methods chosen for the question, documented end to end."], ["Ethical governance", "Consent, privacy and data stewardship built into every study."], ["Open collaboration", "Researchers stay close to the work at every stage."]].map(([t, d]) => (
                  <div key={t} className="border-b border-border py-8 sm:border-b-0 sm:border-r sm:pr-8 sm:last:border-r-0 sm:[&:not(:first-child)]:pl-8">
                    <dt className="font-medium">{t}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <AboutVisual />
        <ResearchAreas />
        <Expertise />

        {/* Capabilities */}
        <section id="capabilities" className="bg-secondary/60">
          <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
            <div className="grid grid-cols-12 gap-y-8">
              <p className="eyebrow col-span-12 text-muted-foreground md:col-span-3">Capabilities</p>
              <div className="col-span-12 md:col-span-9 md:flex md:items-end md:justify-between md:gap-10" data-lines>
                <h2 className="max-w-2xl text-[clamp(2rem,4.6vw,4.25rem)] font-light leading-[1.05] tracking-[-0.03em]">
                  <span className="reveal-line"><span className="block">Research services,</span></span>
                  <span className="reveal-line"><span className="block font-serif italic text-primary">end to end.</span></span>
                </h2>
                <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground md:mt-0" data-reveal>Each engagement is scoped to your protocol. Combine services or commission a single stage.</p>
              </div>
            </div>
            <ul className="mt-20 border-t border-foreground/15">
              {CAPABILITIES.map((c) => (
                <li key={c.n} data-reveal className="group grid grid-cols-12 items-baseline gap-4 border-b border-foreground/15 py-8 transition-colors md:py-10">
                  <span className="col-span-2 font-mono text-xs text-muted-foreground md:col-span-3">{c.n}</span>
                  <h3 className="col-span-10 text-2xl font-light tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:col-span-4 md:text-3xl">{c.title}</h3>
                  <p className="col-span-12 text-sm leading-relaxed text-muted-foreground md:col-span-4 md:col-start-8">{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Methodology />
        <WhyCollaborate />

        {/* Process */}
        <section id="process" className="border-t border-border">
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-y-16 px-5 py-28 md:px-10 md:py-40">
            <div className="col-span-12 md:col-span-5">
              <div className="md:sticky md:top-32">
                <p className="eyebrow text-muted-foreground">Collaboration</p>
                <h2 className="mt-8 text-[clamp(2rem,4.2vw,3.75rem)] font-light leading-[1.05] tracking-[-0.03em]" data-lines>
                  <span className="reveal-line"><span className="block">From proposal</span></span>
                  <span className="reveal-line"><span className="block">to <em className="font-serif italic">publication-ready</em></span></span>
                  <span className="reveal-line"><span className="block">results.</span></span>
                </h2>
                <p className="mt-8 max-w-sm leading-relaxed text-muted-foreground" data-reveal>A structured, five-stage process keeps scope, responsibilities and timelines clear for everyone involved.</p>
                <a href="#contact" className="mt-10 inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-medium transition-colors hover:border-primary hover:text-primary" data-reveal>
                  Start with a proposal <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <ol data-steps className="relative col-span-12 md:col-span-6 md:col-start-7">
              <span className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-border" aria-hidden="true" />
              <span data-progress className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-primary" aria-hidden="true" />
              {STEPS.map((s) => (
                <li key={s.n} data-step className="relative pb-16 pl-14 last:pb-0">
                  <span className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-primary bg-background">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  </span>
                  <span className="font-serif text-lg italic text-primary">{s.n}</span>
                  <h3 className="mt-1 text-2xl font-light tracking-tight md:text-3xl">{s.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Portal */}
        <section id="portal" className="bg-ink text-ink-foreground">
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-y-14 px-5 py-28 md:px-10 md:py-40">
            <div className="col-span-12 md:col-span-6">
              <p className="eyebrow text-ink-foreground/60">Researcher Portal</p>
              <h2 className="mt-8 text-[clamp(2rem,4.6vw,4.25rem)] font-light leading-[1.05] tracking-[-0.03em]" data-lines>
                <span className="reveal-line"><span className="block">Your studies,</span></span>
                <span className="reveal-line"><span className="block font-serif italic">in one place.</span></span>
              </h2>
              <p className="mt-8 max-w-md leading-relaxed text-ink-foreground/70" data-reveal>
                A dedicated portal for partner researchers brings proposals, project milestones, documents and results together in a single secure workspace.
              </p>
              <div className="mt-10 flex flex-wrap gap-3" data-reveal>
                <a href={getAppUrl("/auth")} className="inline-flex items-center gap-2 rounded-full bg-ink-foreground px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-primary hover:text-primary-foreground">
                  Sign In
                </a>
                <a href={getAppUrl("/auth?mode=signup")} className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/30 px-6 py-3.5 text-sm font-medium transition-colors hover:border-ink-foreground">
                  Sign Up
                </a>
                <a href={getAppUrl("/portal/new")} className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/30 px-6 py-3.5 text-sm font-medium transition-colors hover:border-ink-foreground">
                  Submit a Proposal <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <ul className="col-span-12 self-end md:col-span-5 md:col-start-8" data-parallax="40">
              {["Track proposal and review status", "Follow study milestones", "Exchange protocols and documents securely", "Access reports and datasets"].map((f, i) => (
                <li key={f} className="flex items-baseline gap-6 border-t border-ink-foreground/15 py-6 last:border-b">
                  <span className="font-mono text-xs text-ink-foreground/50">0{i + 1}</span>
                  <span className="text-lg font-light">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Academic />

        {/* Insights */}
        <section id="insights" className="border-b border-border">
          <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
            <div className="grid grid-cols-12 gap-y-8">
              <p className="eyebrow col-span-12 text-muted-foreground md:col-span-3">Publications &amp; Insights</p>
              <div className="col-span-12 md:col-span-9" data-lines>
                <h2 className="max-w-3xl text-[clamp(2rem,4.6vw,4.25rem)] font-light leading-[1.05] tracking-[-0.03em]">
                  <span className="reveal-line"><span className="block">Research output and</span></span>
                  <span className="reveal-line"><span className="block font-serif italic">perspectives, coming soon.</span></span>
                </h2>
                <p className="mt-8 max-w-lg leading-relaxed text-muted-foreground" data-reveal>
                  Peer-reviewed publications and editorial insights from the institute will be listed here as they are released. Below are topics we plan to cover.
                </p>
              </div>
            </div>
            <ul className="mt-20 grid gap-px border border-border bg-border md:grid-cols-3">
              {INSIGHT_TOPICS.map((p) => (
                <li key={p.title} data-reveal className="flex min-h-64 flex-col justify-between bg-background p-8">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-primary">{p.tag}</span>
                    <span className="eyebrow text-muted-foreground">Upcoming</span>
                  </div>
                  <h3 className="mt-12 text-2xl font-light leading-snug tracking-tight">{p.title}</h3>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Faq />

        {/* Contact */}
        <section id="contact">
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-y-14 px-5 py-28 md:px-10 md:py-40">
            <div className="col-span-12 md:col-span-8" data-lines>
              <p className="eyebrow text-muted-foreground">Contact</p>
              <h2 className="mt-8 text-[clamp(2.5rem,7vw,6.5rem)] font-light leading-[0.95] tracking-[-0.04em]">
                <span className="reveal-line"><span className="block">Have a research</span></span>
                <span className="reveal-line"><span className="block">question? <em className="font-serif italic text-primary">Let's talk.</em></span></span>
              </h2>
            </div>
            <div className="col-span-12 flex flex-col justify-end gap-6 md:col-span-4" data-reveal>
              <p className="leading-relaxed text-muted-foreground">Tell us about your study. Our scientific team will review your proposal and follow up to discuss scope and next steps.</p>
              <a href={getAppUrl("/portal/new")} className="group inline-flex items-center justify-between gap-3 rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-ink">
                Submit a Proposal <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 md:px-10">
          <div className="grid grid-cols-12 gap-y-10">
            <div className="col-span-12 md:col-span-6">
              <p className="text-lg font-semibold tracking-[0.18em]">BIGG</p>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">Bangladesh Institute of Genetics and Genomics — Contract Research Organization.</p>
            </div>
            <nav aria-label="Footer" className="col-span-6 md:col-span-3">
              <p className="eyebrow text-muted-foreground">Explore</p>
              <ul className="mt-4 space-y-2 text-sm">
                {NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} className="hover:text-primary">{n.label}</a></li>)}
              </ul>
            </nav>
            <div className="col-span-6 md:col-span-3">
              <p className="eyebrow text-muted-foreground">Researchers</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li><a href={getAppUrl("/auth")} className="hover:text-primary">Sign In</a></li>
                <li><a href={getAppUrl("/auth?mode=signup")} className="hover:text-primary">Sign Up</a></li>
                <li><a href={getAppUrl("/portal/new")} className="hover:text-primary">Submit a Proposal</a></li>
              </ul>
            </div>
          </div>
          <p aria-hidden="true" className="mt-20 select-none text-[clamp(5rem,22vw,20rem)] font-light leading-[0.8] tracking-[-0.06em] text-foreground/[0.06]" data-parallax="30">BIGG</p>
          <div className="mt-8 flex flex-col justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
            <p>© {new Date().getFullYear()} Bangladesh Institute of Genetics and Genomics</p>
            <p>Bangladesh</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
