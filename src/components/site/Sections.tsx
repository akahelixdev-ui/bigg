import { ArrowRight, Plus } from "lucide-react";

const labWide = { url: "/photos/lab-wide.jpg" };
const sequencer = { url: "/photos/sequencer.jpg" };
const pipette = { url: "/photos/pipette.jpg" };
const microscopy = { url: "/photos/microscopy.jpg" };
const researchers = { url: "/photos/researchers.jpg" };
const gel = { url: "/photos/gel.jpg" };
const biobank = { url: "/photos/biobank.jpg" };
const bench = { url: "/photos/bench.jpg" };
const molecule = { url: "/photos/molecule.jpg" };

/** Image with scroll reveal (clip) and inner parallax. Images are illustrative, not BIGG facilities. */
export function Photo({ src, alt, className = "", ratio = "aspect-[4/5]", caption, eager = false }: {
  src: string; alt: string; className?: string; ratio?: string; caption?: string; eager?: boolean;
}) {
  return (
    <figure className={className}>
      <div data-img-reveal className={`relative overflow-hidden bg-secondary ${ratio}`}>
        <img
          data-img-parallax
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-[115%] w-full -translate-y-[7%] object-cover"
        />
      </div>
      {caption && <figcaption className="eyebrow mt-3 text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}

const H2 = "text-[clamp(2rem,4.6vw,4.25rem)] font-light leading-[1.05] tracking-[-0.03em]";
const Line = ({ children }: { children: React.ReactNode }) => (
  <span className="reveal-line"><span className="block">{children}</span></span>
);

export function ImageBand() {
  return (
    <section aria-label="Laboratory" className="px-5 md:px-10">
      <div className="mx-auto max-w-[1440px]">
        <Photo src={labWide.url} alt="A scientist working in a modern genomics laboratory" ratio="aspect-[4/3] md:aspect-[21/9]" caption="Illustrative image — genomics laboratory" />
      </div>
    </section>
  );
}

export function AboutVisual() {
  return (
    <section aria-label="Research in practice" className="mx-auto grid max-w-[1440px] grid-cols-12 items-end gap-y-10 px-5 pb-28 md:px-10 md:pb-40">
      <Photo className="col-span-12 md:col-span-7" src={researchers.url} alt="Two researchers reviewing genomic data together on a monitor" ratio="aspect-[16/10]" caption="Illustrative image" />
      <div className="col-span-12 md:col-span-4 md:col-start-9" data-reveal>
        <p className="font-serif text-3xl italic leading-tight md:text-4xl">“The scientific question comes first. Everything else follows from it.”</p>
        <p className="eyebrow mt-6 text-muted-foreground">Our working principle</p>
      </div>
    </section>
  );
}

const AREAS = [
  { title: "Human genetics & genomics", body: "Germline and somatic variation studies, from rare disease to complex traits.", img: sequencer, alt: "Gloved hands loading a flow cell into a DNA sequencer" },
  { title: "Cellular & molecular biology", body: "Imaging, expression and functional work that connects genotype to phenotype.", img: microscopy, alt: "Fluorescence microscopy of cells with blue nuclei" },
  { title: "Molecular epidemiology", body: "Genetic markers studied across populations to inform public-health research.", img: gel, alt: "Researcher examining DNA bands on an illuminated gel" },
  { title: "Biobanking & sample science", body: "Long-term sample stewardship designed around study protocols and consent.", img: biobank, alt: "Rack of cryovials lifted from a liquid nitrogen freezer" },
];

export function ResearchAreas() {
  return (
    <section id="areas" className="border-t border-border">
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
        <div className="grid grid-cols-12 gap-y-8">
          <p className="eyebrow col-span-12 text-muted-foreground md:col-span-3">Research Areas</p>
          <h2 className={`col-span-12 md:col-span-9 ${H2}`} data-lines>
            <Line>Where our work</Line>
            <Line><em className="font-serif italic text-primary">is focused.</em></Line>
          </h2>
        </div>
        <div className="mt-20 space-y-24 md:space-y-36">
          {AREAS.map((a, i) => (
            <article key={a.title} className="grid grid-cols-12 items-center gap-y-8">
              <Photo
                className={`col-span-12 md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""} ${i % 2 ? "" : "md:col-span-7"}`}
                src={a.img.url} alt={a.alt} ratio={i % 2 ? "aspect-[4/5]" : "aspect-[4/3]"}
              />
              <div className={`col-span-12 md:col-span-4 ${i % 2 ? "md:order-1 md:col-start-2" : "md:col-start-9"}`} data-reveal>
                <span className="font-mono text-xs text-muted-foreground">0{i + 1} / 0{AREAS.length}</span>
                <h3 className="mt-4 text-3xl font-light tracking-tight md:text-4xl">{a.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{a.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Expertise() {
  const items = ["Molecular biology", "Next-generation sequencing", "Bioinformatics", "Statistical genetics", "Laboratory quality systems", "Research ethics & data governance"];
  return (
    <section id="expertise" className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="absolute inset-0 opacity-45" aria-hidden="true">
        <img data-img-parallax src={bench.url} alt="" loading="lazy" className="absolute inset-0 h-[120%] w-full -translate-y-[10%] object-cover" />
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/70 to-ink/30" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[90svh] max-w-[1440px] grid-cols-12 content-end gap-y-12 px-5 py-28 md:px-10">
        <div className="col-span-12 md:col-span-6">
          <p className="eyebrow text-ink-foreground/60">Scientific Expertise</p>
          <h2 className={`mt-8 ${H2}`} data-lines>
            <Line>Disciplines that</Line>
            <Line><em className="font-serif italic">work as one team.</em></Line>
          </h2>
        </div>
        <ul className="col-span-12 grid sm:grid-cols-2 md:col-span-5 md:col-start-8" data-reveal>
          {items.map((t) => (
            <li key={t} className="border-t border-ink-foreground/20 py-4 pr-4 text-lg font-light">{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Methodology() {
  const steps = [
    ["Design", "Hypothesis, power and sampling strategy defined before any sample is touched."],
    ["Collect", "Consent, sample handling and chain of custody documented at every transfer."],
    ["Generate", "Validated laboratory workflows with controls built into each run."],
    ["Analyse", "Version-controlled pipelines so every result can be reproduced."],
    ["Validate", "Independent checks on key findings before they are reported."],
  ];
  return (
    <section id="methodology">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-y-14 px-5 py-28 md:px-10 md:py-40">
        <div className="col-span-12 md:col-span-5">
          <p className="eyebrow text-muted-foreground">Research Methodology</p>
          <h2 className={`mt-8 ${H2}`} data-lines>
            <Line>Reproducible</Line>
            <Line><em className="font-serif italic text-primary">by design.</em></Line>
          </h2>
          <Photo className="mt-14 md:w-4/5" src={pipette.url} alt="Multichannel pipette dispensing into a 96-well plate" caption="Illustrative image" />
        </div>
        <ol className="col-span-12 self-end md:col-span-6 md:col-start-7">
          {steps.map(([t, d], i) => (
            <li key={t} data-reveal className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-t border-border py-8 last:border-b">
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              <div>
                <h3 className="text-2xl font-light tracking-tight">{t}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WhyCollaborate() {
  const reasons = [
    ["Regional context", "Research rooted in Bangladesh and the populations of South Asia, which remain under-represented in genomic data."],
    ["Scientific partnership", "You work directly with the scientists running your study, not through layers of account management."],
    ["Transparent governance", "Ethics, consent and data ownership agreed in writing before work begins."],
    ["Flexible scope", "Commission one stage or an end-to-end study; the engagement fits the question."],
  ];
  return (
    <section id="why" className="bg-secondary/60">
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
        <div className="grid grid-cols-12 gap-y-8">
          <p className="eyebrow col-span-12 text-muted-foreground md:col-span-3">Why Collaborate With BIGG</p>
          <h2 className={`col-span-12 md:col-span-9 ${H2}`} data-lines>
            <Line>A partner, not</Line>
            <Line><em className="font-serif italic text-primary">just a provider.</em></Line>
          </h2>
        </div>
        <dl className="mt-20 grid gap-x-16 md:grid-cols-2 md:pl-[25%]">
          {reasons.map(([t, d]) => (
            <div key={t} data-reveal className="border-t border-foreground/15 py-8">
              <dt className="text-xl font-medium">{t}</dt>
              <dd className="mt-3 leading-relaxed text-muted-foreground">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Academic() {
  return (
    <section id="academic" className="border-t border-border">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 items-center gap-y-12 px-5 py-28 md:px-10 md:py-40">
        <div className="col-span-12 md:col-span-5" data-reveal>
          <p className="eyebrow text-muted-foreground">Academic Collaboration</p>
          <h2 className={`mt-8 ${H2}`} data-lines>
            <Line>Supporting</Line>
            <Line><em className="font-serif italic">academic science.</em></Line>
          </h2>
          <p className="mt-8 max-w-md leading-relaxed text-muted-foreground">
            We welcome collaborations with universities, research groups and graduate researchers — from grant-funded projects to thesis work that needs laboratory or analytical support.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            {["Co-designed grant-funded studies", "Laboratory and analysis support for theses", "Shared authorship agreed up front"].map((t) => (
              <li key={t} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{t}</li>
            ))}
          </ul>
          <a href="#contact" className="mt-10 inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-medium hover:border-primary hover:text-primary">
            Discuss a collaboration <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <Photo className="col-span-12 md:col-span-6 md:col-start-7" src={molecule.url} alt="A physical DNA double-helix model on a desk in a university office" ratio="aspect-[4/5]" caption="Illustrative image" />
      </div>
    </section>
  );
}

const FAQS = [
  ["What kinds of organisations can work with BIGG?", "Academic groups, healthcare institutions, public-health bodies and life-science companies with a genetics or genomics research question."],
  ["How do I start a project?", "Submit a research proposal outlining your question, scope and timeline. Our scientific team reviews it and follows up to discuss feasibility."],
  ["Can you support only part of a study?", "Yes. You can commission a single stage, such as sequencing or analysis, or an end-to-end study."],
  ["Who owns the data and results?", "Data ownership, authorship and publication rights are agreed in writing before work begins."],
  ["How is ethical approval handled?", "We discuss ethical requirements during scientific review and work with you to ensure the necessary approvals and consent are in place."],
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-border">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-y-12 px-5 py-28 md:px-10 md:py-40">
        <div className="col-span-12 md:col-span-4">
          <p className="eyebrow text-muted-foreground">FAQs</p>
          <h2 className={`mt-8 ${H2}`} data-lines>
            <Line>Common</Line>
            <Line><em className="font-serif italic text-primary">questions.</em></Line>
          </h2>
        </div>
        <div className="col-span-12 md:col-span-7 md:col-start-6">
          {FAQS.map(([q, a]) => (
            <details key={q} data-reveal className="group border-t border-border last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {q}
                <Plus className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="max-w-xl pb-6 leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
