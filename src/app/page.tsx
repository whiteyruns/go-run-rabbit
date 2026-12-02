import Link from "next/link";
import { Archivo, Archivo_Narrow } from "next/font/google";
import PulseMark from "@/components/brand/PulseMark";
import CaseSlider, { type Slide } from "@/components/home/CaseSlider";
import WorkRing from "@/components/home/WorkRing";

// Go Run Rabbit design system: https://claude.ai/artifact/5mtuxCkxG4gDisefrMFyyw
// Night theme. Signal orange #FF5B00 is the only brand color; text on orange is always ink.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const archivoNarrow = Archivo_Narrow({ subsets: ["latin"], variable: "--font-archivo-narrow" });

export const metadata = {
  title: "Go Run Rabbit — Events, and the software that runs them",
  description:
    "Las Vegas agency for event production, sponsorship and custom software for hospitality and live events. In a race, the rabbit sets the pace.",
  alternates: { canonical: "https://gorunrabbit.com" },
  openGraph: {
    title: "Go Run Rabbit — Events, and the software that runs them",
    description: "Event production, sponsorship and custom software for hospitality and live events. Las Vegas.",
    images: ["/og-image.png"],
    url: "https://gorunrabbit.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Go Run Rabbit LLC",
      url: "https://gorunrabbit.com",
      logo: "https://gorunrabbit.com/brand/grr-app-icon.svg",
      description: "Event production, sponsorship and custom software for hospitality and live events.",
      address: { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV", addressCountry: "US" },
    },
    {
      "@type": "Person",
      name: "Keith White",
      jobTitle: "Founder",
      worksFor: { "@type": "Organization", name: "Go Run Rabbit LLC" },
      url: "https://gorunrabbit.com",
      image: "https://gorunrabbit.com/keith-white.jpg",
    },
    { "@type": "WebSite", name: "Go Run Rabbit", url: "https://gorunrabbit.com" },
  ],
};

// ── Tokens ──────────────────────────────────────────────────────────
const C = {
  orange: "#FF5B00",
  orangePress: "#FF7A33",
  ink: "#0E0E0E",
  text: "#F4F4F1",
  alt: "#1A1A1A",
  muted: "#A3A39E",
  line: "#333333",
  go: "#4CC27E",
};
const display = "font-[family-name:var(--font-archivo)] font-extrabold uppercase [font-stretch:125%]";
const expanded = "font-[family-name:var(--font-archivo)] font-extrabold [font-stretch:125%]";
const label = "font-[family-name:var(--font-archivo-narrow)] font-bold uppercase tracking-[0.02em]";
const wrap = "mx-auto w-full max-w-[1280px] px-6 md:px-8";
const btnBase = `${label} inline-flex min-h-12 items-center gap-2.5 px-5 py-3 text-base no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5B00]`;
const btnPrimary = `${btnBase} bg-[#FF5B00] text-[#0E0E0E] hover:bg-[#FF7A33]`;
const btnSecondary = `${btnBase} border-2 border-[#F4F4F1] text-[#F4F4F1] hover:bg-[#F4F4F1] hover:text-[#0E0E0E]`;

function Arrow() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

function SectionHead({ split, title, sub }: { split: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <div>
        <span className={`${label} text-sm text-[#FF5B00]`}>{split}</span>
        <h2 className={`${display} mt-2.5 text-[clamp(2.5rem,5vw,4rem)] leading-[0.95] text-[#F4F4F1]`}>{title}</h2>
        {sub && <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#A3A39E]">{sub}</p>}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/tracks-trail-orange.svg" alt="" className="block h-7 w-auto" />
    </div>
  );
}

// ── Content ─────────────────────────────────────────────────────────
type Case = {
  category: string;
  title: string;
  body: string;
  slides: Slide[];
  tag?: { text: string; kind: "target" | "live" | "status" };
  link?: { href: string; text: string };
};

const CASES: Case[] = [
  {
    category: "Production",
    title: "Feed the Block",
    body: "Concert series with Marshmello, Gryffin and Diplo, backed by a $400K municipal sponsorship.",
    slides: [{ src: "/projects/feed-the-block.jpg", alt: "Feed the Block concert" }],
    tag: { text: "2026 target · 100K+ attendees", kind: "target" },
  },
  {
    category: "Hospitality ops platform + SEO",
    title: "Corner Bar",
    body: "The back office for Corner Bar's nine Downtown venues: press, sales pipeline, SEO, reviews, menus and reservations in one dashboard, run by about 10 agents with a person approving every send. In one month, Doberman went from 4 to 10 page-one Google rankings, four of them #1.",
    slides: [
      { src: "/projects/cornerbar-home-2026.jpg", alt: "cornerbar.ai homepage", position: "top" },
      { src: "/projects/cornerbar-overview-2026.jpg", alt: "cornerbar.ai team dashboard overview, lead and guest names blurred", position: "top left" },
      { src: "/projects/cornerbar-ops-2026.jpg", alt: "cornerbar.ai Operations: press, sales, SEO, reviews, venues, reports and agents", position: "top" },
    ],
    link: { href: "https://cornerbar.ai", text: "cornerbar.ai" },
  },
  {
    category: "B2B sales platform",
    title: "F.E.E.D. — East Fremont District",
    body: '"Book the Block." 13 venues, one contract, 20 to 10,000+ guests. Landing pages built around CES, SEMA, NFR, F1 and re:Invent feed every inquiry into the cornerbar.ai pipeline, with a daily follow-up sequence and planner outreach behind it.',
    slides: [
      { src: "/projects/efd-ways-2026.jpg", alt: "eastfremontdistrict.com: three ways to book the block", position: "top" },
      { src: "/projects/efd-home-2026.jpg", alt: "eastfremontdistrict.com homepage: Book the Block", position: "top" },
      { src: "/projects/efd-rooms-2026.jpg", alt: "eastfremontdistrict.com: find a room by guest count", position: "top" },
    ],
    link: { href: "https://eastfremontdistrict.com", text: "eastfremontdistrict.com" },
  },
  {
    category: "Website + mobile stage",
    title: "ForestHouse",
    body: "The two-story art car stage of Fremont East: 25 ft tall, 30,000 live-mapped LED pixels, 30 kW onboard power. Main stage at Feed the Block, with a new website to book it.",
    slides: [
      { src: "/projects/forest-house-site.jpg", alt: "foresthou.se homepage", position: "top" },
      { src: "/projects/forest-house-team.jpg", alt: "foresthou.se team page", position: "top" },
      { src: "/projects/forest-house.jpg", alt: "ForestHouse art car" },
    ],
    link: { href: "https://www.foresthou.se", text: "foresthou.se" },
  },
  {
    category: "Website + camp operating system",
    title: "Swan Forest",
    body: "A full platform for a Burning Man theme camp with two art cars and 120+ members: member portal, Stripe, ACH and PayPal dues, a merch store with live UPS rates, a QuickBooks-synced budget, shift and transport scheduling with SMS reminders, and an Instagram scheduler.",
    slides: [
      { src: "/projects/swan-forest-home.jpg", alt: "swanforestcamp.com homepage", position: "center 30%" },
      { src: "/projects/swan-forest-portal.jpg", alt: "Swan Forest members portal dashboard", position: "top" },
      { src: "/projects/swan-forest-ops-blurred.jpg", alt: "Swan Forest Ops Center dashboard, member details blurred", position: "top left" },
      { src: "/projects/swan-forest-admin.jpg", alt: "Swan Forest camp map and admin view" },
    ],
    link: { href: "https://www.swanforestcamp.com", text: "swanforestcamp.com" },
  },
  {
    category: "Website + fabrication",
    title: "Prodigal Swan",
    body: "Fire-breathing, LED-lit art car: design, fabrication, playa logistics and a booking site.",
    slides: [
      { src: "/projects/prodigal-swan-home-2026.jpg", alt: "prodigalswan.com homepage", position: "top" },
      { src: "/projects/prodigal-swan-engineering-2026.jpg", alt: "prodigalswan.com engineering page with fire and propane schematics", position: "top" },
      { src: "/projects/prodigal-swan.jpg", alt: "Prodigal Swan art car" },
    ],
    link: { href: "https://prodigalswan.com", text: "prodigalswan.com" },
  },
  {
    category: "Brand system + taproom platform",
    title: "The Annex",
    body: "Brand system and website for Ninkasi Brewing's Eugene taproom, steps from the University of Oregon, pouring Ninkasi, Ecliptic and Incline. Behind it: Toast sales reporting, rebranded newsletters, a social media scheduler, event and private-event booking pages, and local SEO.",
    slides: [
      { src: "/projects/annex-home.jpg", alt: "The Annex website", position: "top" },
      { src: "/projects/annex-private-events.jpg", alt: "The Annex private events page", position: "top" },
    ],
    link: { href: "https://annexeugene.com", text: "annexeugene.com" },
  },
  {
    category: "Website rebuild",
    title: "Pacwest Consulting Group",
    body: "A rebuilt site for a construction and real estate risk firm serving lenders, investors and developers from Alaska to the Pacific Northwest.",
    slides: [{ src: "/projects/pacwest-home.jpg", alt: "Pacwest Consulting Group website", position: "top" }],
    tag: { text: "Launching soon", kind: "status" },
  },
  {
    category: "Website redesign",
    title: "The Vegas Venues",
    body: "One inquiry, 21 Las Vegas venues on and off the Strip: guests pick their event size and get real availability and pricing within 24 hours.",
    slides: [
      { src: "/projects/vegas-venues.jpg", alt: "The Vegas Venues homepage", position: "top" },
      { src: "/venues/commonwealth.jpg", alt: "Commonwealth, one of The Vegas Venues" },
    ],
    tag: { text: "Pre-launch", kind: "status" },
  },
];

// Homepage shows these six, in this order. The rest stay in CASES so they can be swapped back in.
const FEATURED = ["F.E.E.D. — East Fremont District", "Corner Bar", "Feed the Block", "Swan Forest", "ForestHouse", "The Annex"];
const WORK = FEATURED.map((t) => {
  const c = CASES.find((x) => x.title === t);
  if (!c) throw new Error(`Featured case not found: ${t}`);
  return c;
});

// White, single-color client logos (public/clients), sized by eye so each carries similar weight.
const CLIENTS = [
  { name: "El Bandido Yankee", src: "/clients/el-bandido-yankee.png", h: 52 },
  { name: "Experiential House", src: "/clients/experiential-house.png", h: 24 },
  { name: "Corner Bar", src: "/clients/corner-bar.png", h: 26 },
  { name: "F.E.E.D. — East Fremont District", src: "/clients/feed.png", h: 22 },
  { name: "ForestHouse", src: "/clients/forest-house.png", h: 21 },
  { name: "The Annex", src: "/clients/the-annex.png", h: 38 },
  { name: "Pacwest Consulting Group", src: "/clients/pacwest.png", h: 30 },
  { name: "The Vegas Venues", src: "/clients/vegas-venues.png", h: 38 },
];

const SERVICES = [
  ["01", "Brand activations", "Brands in front of people in the venues where they drink: booth design, product demos, staff training, setup and breakdown, with our partner Experiential House.", "El Bandido Yankee"],
  ["02", "Event production", "Concerts, festivals and activations, from concept to load-out: permits, staging, vendors, crowd plans.", "Feed the Block · ForestHouse"],
  ["03", "Sponsorship + revenue", "Venue and event sponsorship strategy, pitch decks, and the reporting that keeps sponsors renewing.", "Feed the Block · Corner Bar"],
  ["04", "Custom software", "Dashboards, operations platforms and member systems built around how your team already works.", "Swan Forest · Corner Bar · F.E.E.D."],
  ["05", "Assistants + automation", "Voice and text assistants that take notes, answer questions and book reservations. A person approves what goes out.", "Jack · Rabbit Vault"],
  ["06", "Websites + brand", "Sites and brand systems for venues, events and the companies behind them.", "The Annex · Pacwest · Vegas Venues"],
];

const ASSISTANTS = [
  ["A1", "Voice to notes", "Jack", "Talk through what's on your mind; Jack turns it into organized notes and to-dos in your inbox."],
  ["A2", "Personal voice agent", "Talk to my agent", "A voice agent on your laptop and phone that holds a conversation, books reservations and keeps notes."],
  ["A3", "Second brain", "Rabbit Vault", "A private vault for notes, research and decisions, with an assistant that remembers the context."],
  ["A4", "Sponsorship pitches", "Pitch generator", "Drafts brand sponsorship pitches from real venue sales data, inside the Corner Bar dashboard."],
];

const STATS: [string, string, string][] = [
  ["20", "", "Years in events"],
  ["13", "", "District venues"],
  ["150K", "+", "Festival attendees"],
  ["$400K", "", "Sponsorship secured"],
];

function Tag({ tag }: { tag: NonNullable<Case["tag"]> }) {
  const styles =
    tag.kind === "live"
      ? "border-2 border-solid border-[#4CC27E] text-[#4CC27E]"
      : "border-2 border-dashed border-[#F4F4F1] text-[#F4F4F1]";
  return <span className={`${label} mt-3 self-start rounded-[2px] px-2 py-1 text-[13px] ${styles}`}>{tag.text}</span>;
}

// ── Page ────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div className={`${archivo.variable} ${archivoNarrow.variable} min-h-screen bg-[#0E0E0E] font-[family-name:var(--font-archivo)] text-[#F4F4F1] selection:bg-[#FF5B00] selection:text-[#0E0E0E]`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* NAV */}
      <nav aria-label="Main" className="sticky top-0 z-50 border-b border-[#333333] bg-[#0E0E0E]">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-5 py-4`}>
          <Link href="/" className="block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/grr-lockup-white-on-dark.svg" alt="Go Run Rabbit" className="block h-[34px] w-auto" />
          </Link>
          <div className="flex flex-wrap items-center gap-6 md:gap-7">
            {[["#activations", "Activations"], ["#work", "Work"], ["#services", "Services"], ["#assistants", "Assistants"], ["#about", "About"]].map(([href, text]) => (
              <a key={href} href={href} className={`${label} hidden text-[15px] text-[#F4F4F1] no-underline hover:text-[#FF7A33] sm:inline`}>
                {text}
              </a>
            ))}
            <a href="#contact" className={btnPrimary}>Let&apos;s talk</a>
          </div>
        </div>
      </nav>

      <main>
        {/* HERO — Keith's Red Rock photo, toned ink to signal orange */}
        <div className="relative overflow-hidden bg-[#0E0E0E]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero/red-rock-storm.jpg"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[62%_45%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(14,14,14,0.94)_0%,rgba(14,14,14,0.78)_40%,rgba(14,14,14,0.3)_100%),linear-gradient(180deg,rgba(14,14,14,0.35)_0%,rgba(14,14,14,0)_25%,rgba(14,14,14,0)_60%,#0E0E0E_100%)] max-md:bg-[linear-gradient(180deg,rgba(14,14,14,0.82)_0%,rgba(14,14,14,0.72)_70%,#0E0E0E_100%)]"
          />
        <header className={`${wrap} relative flex flex-wrap items-center gap-14 pb-24 pt-20 md:pt-28`}>
          <div className="min-w-0 flex-[999_1_560px]">
            <span className={`${label} text-sm text-[#FF5B00]`}>Las Vegas · Events + software</span>
            <h1 className={`${display} mt-4 text-[clamp(3.5rem,8vw,6.5rem)] leading-[0.92]`}>
              We set
              <br />
              the pace.
            </h1>
            <p className="mb-10 mt-7 max-w-xl text-xl leading-relaxed text-[#C9C9C4]">
              Go Run Rabbit produces events for hospitality groups and live brands, then builds the software that keeps them selling. In a race, the rabbit is the pacer. That&apos;s the job.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#contact" className={btnPrimary}>Start a project <Arrow /></a>
              <a href="#work" className={btnSecondary}>See the work</a>
            </div>
          </div>
          <div className="flex min-w-0 flex-[1_1_320px] justify-center md:translate-y-[76px]">
            <PulseMark width={460} animate />
          </div>
        </header>
        </div>

        {/* CLIENTS */}
        <section aria-label="Clients" className="border-y border-[#333333] bg-[#1A1A1A]">
          <div className={`${wrap} flex flex-wrap items-center gap-6 py-7`}>
            <span className={`${label} flex-none text-sm text-[#A3A39E]`}>On the start line with</span>
            <div className="grr-marquee relative min-w-0 flex-[1_1_600px] overflow-hidden">
              <div className="grr-marquee-track flex w-max items-center">
                {[0, 1].map((copy) => (
                  <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="m-0 flex list-none items-center gap-x-16 p-0 pr-16">
                    {CLIENTS.map((c) => (
                      <li key={c.name} className="flex h-16 shrink-0 items-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.src} alt={copy === 0 ? c.name : ""} style={{ height: c.h }} className="block w-auto opacity-80 transition-opacity hover:opacity-100" />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ACTIVATIONS — brand activations with Experiential House */}
        <section id="activations" className={`${wrap} pt-24`}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="flex flex-col justify-between gap-10 bg-[#FF5B00] p-8 text-[#0E0E0E] md:p-10">
              <div>
                <span className={`${label} text-sm`}>New · with Experiential House</span>
                <h2 className={`${display} mt-3 break-words text-[clamp(1.75rem,6.4vw,2.5rem)] leading-[0.98] lg:text-[clamp(1.9rem,2.5vw,2.6rem)]`}>
                  Brand activations, start to finish.
                </h2>
                <p className="mb-0 mt-6 text-lg leading-relaxed">
                  We put brands in front of people in the venues where they drink. Booth design, product demos, staff training, setup and breakdown, handled with our partner Experiential House.
                </p>
              </div>
              <a href="#contact" className={`${label} inline-flex min-h-12 items-center gap-2.5 self-start bg-[#0E0E0E] px-5 py-3 text-base text-[#F4F4F1] no-underline hover:bg-[#1A1A1A]`}>
                Plan an activation <Arrow />
              </a>
            </div>
            <div className="flex min-w-0 flex-col border-t-2 border-[#F4F4F1] pt-6">
              <span className={`${label} text-sm text-[#FF5B00]`}>Partner</span>
              <h3 className={`${expanded} mb-3 mt-2 text-[28px] leading-[1.1]`}>Experiential House</h3>
              <p className="m-0 max-w-2xl text-lg leading-relaxed text-[#A3A39E]">
                Experiential House builds and runs the activation. Go Run Rabbit finds the venue and sets the run of show.
              </p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                {[
                  ["Go Run Rabbit", ["Finds the right Las Vegas venue", "Sets the run of show"]],
                  ["Experiential House", ["Booth and activation design", "Product demos and staff training", "Storage, setup and breakdown"]],
                ].map(([who, items]) => (
                  <div key={who as string} className="border-t border-[#333333] pt-3">
                    <div className={`${label} text-[13px] text-[#A3A39E]`}>{who as string}</div>
                    <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0 text-base">
                      {(items as string[]).map((it) => (
                        <li key={it} className="flex gap-2.5">
                          <span aria-hidden="true" className="text-[#FF5B00]">—</span>
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-6 border-t-2 border-[#F4F4F1] pt-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/clients/el-bandido-yankee.png" alt="El Bandido Yankee" className="block h-14 w-auto" />
                <p className="m-0 min-w-0 flex-[1_1_280px] text-base leading-relaxed">
                  <span className={`${label} mr-2 text-[13px] text-[#FF5B00]`}>Example</span>
                  El Bandido Yankee tequila, placed in Las Vegas venues by Go Run Rabbit and activated with Experiential House.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className={`${wrap} py-24`}>
          <SectionHead split="Results" title="Recent work" />
          <WorkRing items={WORK.map((c) => ({ title: c.title, category: c.category, src: c.slides[0].src }))} />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-x-8 gap-y-14">
            {WORK.map((c, i) => (
              <article key={c.title} id={`case-${i}`} className="flex min-w-0 flex-col">
                <CaseSlider slides={c.slides} />
                <div className={`${label} flex justify-between gap-3 border-b-2 border-[#F4F4F1] py-2.5 text-[13px]`}>
                  <span className="text-[#FF5B00]">Split {String(i + 1).padStart(2, "0")}</span>
                  <span className="text-right text-[#A3A39E]">{c.category}</span>
                </div>
                <h3 className={`${expanded} mb-2 mt-4 text-[26px] leading-[1.1]`}>{c.title}</h3>
                <p className="m-0 text-base leading-relaxed text-[#A3A39E]">{c.body}</p>
                {c.tag && <Tag tag={c.tag} />}
                {c.link && (
                  <a
                    href={c.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${label} mt-3.5 self-start text-[15px] text-[#F4F4F1] underline decoration-[#FF5B00] decoration-2 underline-offset-4 hover:text-[#FF7A33]`}
                  >
                    Visit {c.link.text}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* SERVICES — results-board list */}
        <section id="services" className="bg-[#1A1A1A]">
          <div className={`${wrap} py-24`}>
            <SectionHead split="Disciplines" title="What you can hire us for" sub="Six ways in. Most clients start with one and end up using three." />
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse">
                <thead>
                  <tr>
                    {["#", "Discipline", "Proof"].map((h, i) => (
                      <th key={h} scope="col" className={`${label} border-b-2 border-[#F4F4F1] pb-2.5 text-[13px] text-[#A3A39E] ${i === 2 ? "text-right" : "text-left"}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SERVICES.map(([n, t, d, p]) => (
                    <tr key={n}>
                      <td className="w-16 border-b border-[#333333] py-5 align-top font-[family-name:var(--font-archivo-narrow)] text-[22px] font-bold text-[#FF5B00] tabular-nums">{n}</td>
                      <td className="border-b border-[#333333] py-5 pr-6 align-top">
                        <div className={`${expanded} text-2xl`}>{t}</div>
                        <div className="mt-1.5 max-w-2xl text-base leading-normal text-[#A3A39E]">{d}</div>
                      </td>
                      <td className="border-b border-[#333333] py-5 text-right align-top font-[family-name:var(--font-archivo-narrow)] text-base font-semibold">{p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ASSISTANTS — orange band, ink text */}
        <section id="assistants" className="bg-[#FF5B00] text-[#0E0E0E]">
          <div className={`${wrap} py-24`}>
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className={`${label} text-sm`}>Assistants + automation</span>
                <h2 className={`${display} mt-2.5 text-[clamp(2.5rem,5vw,4rem)] leading-[0.95]`}>
                  Assistants that work
                  <br />
                  the night shift.
                </h2>
              </div>
              <p className="m-0 max-w-md text-lg leading-normal">Built for operators who think out loud between shifts. A person approves anything that goes out.</p>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-8">
              {ASSISTANTS.map(([n, kind, t, d]) => (
                <div key={n} className="flex min-w-0 flex-col gap-2 border-t-2 border-[#0E0E0E] pt-3.5">
                  <span className={`${label} text-[13px]`}>{n} · {kind}</span>
                  <h3 className={`${expanded} m-0 text-[26px] leading-[1.05]`}>{t}</h3>
                  <p className="m-0 text-base leading-normal">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className={`${wrap} py-24`}>
          <div className="flex flex-wrap items-start gap-14">
            <div className="min-w-0 max-w-[440px] flex-[1_1_320px]">
              <div className="aspect-[4/5] overflow-hidden bg-[#1A1A1A]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/keith-white.jpg" alt="Keith White" className="h-full w-full object-cover" />
              </div>
              <div className={`${label} flex justify-between border-b-2 border-[#F4F4F1] py-2.5 text-[13px]`}>
                <span className="text-[#FF5B00]">Pacer</span>
                <span className="text-[#A3A39E]">Keith White · Founder</span>
              </div>
            </div>
            <div className="min-w-0 flex-[999_1_480px]">
              <span className={`${label} text-sm text-[#FF5B00]`}>About</span>
              <h2 className={`${display} mb-7 mt-2.5 text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[0.95]`}>
                Production floor.
                <br />
                Codebase. Same guy.
              </h2>
              <div className="flex max-w-[680px] flex-col gap-4 text-lg leading-relaxed text-[#A3A39E]">
                <p className="m-0">
                  I&apos;m Keith White. Twenty years in hospitality and live events: Executive Director of Marketing at Wynn Resorts, VP of Marketing at Life is Beautiful, artist ops and venue launches at Hakkasan Group, national production at the Super Bowl, NBA All-Star and EDC.
                </p>
                <p className="m-0">
                  The tools I needed didn&apos;t exist, so I started building them. Go Run Rabbit is where the two meet. I&apos;m also a distance runner, which is where the name comes from.
                </p>
              </div>
              <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-8">
                {STATS.map(([num, suffix, text]) => (
                  <div key={text} className="flex min-w-0 flex-col gap-1.5 border-t-2 border-[#F4F4F1] pt-3">
                    <span className="font-[family-name:var(--font-archivo-narrow)] text-[clamp(3rem,5vw,4.5rem)] font-bold leading-none tabular-nums">
                      {num}
                      <span className="text-[#FF5B00]">{suffix}</span>
                    </span>
                    <span className={`${label} text-sm text-[#A3A39E]`}>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIAL — drafted for Jess Larsen; confirm her approval before deploying */}
        <section aria-label="Testimonial" className="bg-[#1A1A1A]">
          <div className={`${wrap} py-20`}>
            <figure className="m-0 flex flex-wrap justify-between gap-8 border-t-2 border-[#F4F4F1] pt-6">
              <blockquote className={`${expanded} m-0 flex-[999_1_560px] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15]`}>
                &ldquo;Keith knows the Las Vegas nightlife scene inside out. He turned our marketing budget into Las Vegas events people actually showed up for, and handled the production side so we didn&apos;t have to.&rdquo;
              </blockquote>
              <figcaption className={`${label} flex-[1_1_220px] text-sm text-[#A3A39E]`}>
                Jess Larsen
                <br />
                El Bandido Yankee
              </figcaption>
            </figure>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className={`${wrap} py-28`}>
          <div className="flex flex-wrap items-center justify-between gap-14">
            <div className="min-w-0 flex-[999_1_520px]">
              <span className={`${label} text-sm text-[#FF5B00]`}>Start line</span>
              <h2 className={`${display} mb-6 mt-3 text-[clamp(3rem,7vw,6rem)] leading-[0.92]`}>
                Let&apos;s
                <br />
                load in.
              </h2>
              <p className="mb-8 mt-0 max-w-[520px] text-xl leading-normal text-[#A3A39E]">
                A night, a venue, a sponsor deck or a platform. Tell us where the finish line is.
              </p>
              <a href="mailto:keith@gorunrabbit.com" className={btnPrimary}>
                {/* Label is a word, not the address: Cloudflare's email obfuscation swaps a visible address
                    for a <span>, which breaks hydration (React #418). */}
                Contact <Arrow />
              </a>
            </div>
            <div className="flex min-w-0 flex-[0_1_340px] justify-center" aria-hidden="true">
              <div className="relative w-[320px] max-w-full bg-white text-[#0E0E0E]">
                <div className="flex h-16 items-center justify-between bg-[#FF5B00] px-[18px]">
                  <PulseMark width={70} color={C.ink} title="" />
                  <span className={`${label} text-sm`}>Pacer</span>
                </div>
                <div className={`${expanded} px-[18px] pb-1.5 pt-[22px] text-center text-8xl leading-none tabular-nums`}>2027</div>
                <div className={`${label} px-[18px] pb-3.5 text-center text-sm text-[#55555A]`}>Your event · Las Vegas</div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/tracks-trail-ink.svg" alt="" className="mx-auto mb-[18px] block h-auto w-[70%] opacity-20" />
                {["left-2.5 top-[78px]", "right-2.5 top-[78px]", "bottom-2.5 left-2.5", "bottom-2.5 right-2.5"].map((p) => (
                  <i key={p} className={`absolute ${p} block h-3 w-3 rounded-full bg-[#D4D4CF]`} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER — /terms, /privacy, /sms must stay exactly as linked (Twilio review) */}
      <footer className="border-t border-[#333333]">
        <div className={`${wrap} flex flex-wrap justify-between gap-8 py-12`}>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/grr-lockup-white-on-dark.svg" alt="Go Run Rabbit" className="block h-7 w-auto" />
            <p className="mb-0 mt-3.5 text-sm text-[#A3A39E]">Event Production · Hospitality Technology · Las Vegas</p>
            <p className="mb-0 mt-1.5 text-sm text-[#A3A39E]">&copy; 2026 Go Run Rabbit LLC</p>
          </div>
          <div className="flex flex-wrap gap-14">
            <div className="flex flex-col gap-2.5 text-[15px]">
              <span className={`${label} text-[13px] text-[#A3A39E]`}>Projects</span>
              <a href="https://www.swanforestcamp.com" target="_blank" rel="noopener noreferrer" className="text-[#F4F4F1] hover:text-[#FF7A33]">Swan Forest Camp</a>
              <a href="https://www.foresthou.se" target="_blank" rel="noopener noreferrer" className="text-[#F4F4F1] hover:text-[#FF7A33]">ForestHouse</a>
              <a href="https://eastfremontdistrict.com" target="_blank" rel="noopener noreferrer" className="text-[#F4F4F1] hover:text-[#FF7A33]">F.E.E.D. — East Fremont District</a>
            </div>
            <div className="flex flex-col gap-2.5 text-[15px]">
              <span className={`${label} text-[13px] text-[#A3A39E]`}>Links</span>
              <a href="mailto:keith@gorunrabbit.com" className="text-[#F4F4F1] hover:text-[#FF7A33]">Contact</a>
              <a href="/terms" className="text-[#F4F4F1] hover:text-[#FF7A33]">Terms</a>
              <a href="/privacy" className="text-[#F4F4F1] hover:text-[#FF7A33]">Privacy</a>
              <a href="/sms" className="text-[#F4F4F1] hover:text-[#FF7A33]">SMS Program</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
