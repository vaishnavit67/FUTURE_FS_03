import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles, Compass, Home, Building2, Flame, Sofa, Leaf } from "lucide-react";
import heroImg from "@/assets/hero-india.jpg";
import kitchenImg from "@/assets/service-indian-kitchen.jpg";
import poojaImg from "@/assets/service-pooja.jpg";
import officeImg from "@/assets/service-office.jpg";
import bedroomImg from "@/assets/portfolio-bedroom.jpg";
import diningImg from "@/assets/portfolio-dining.jpg";
import bathImg from "@/assets/portfolio-bath.jpg";
import retailImg from "@/assets/portfolio-retail.jpg";
import { Stats } from "@/components/site/Stats";
import { CTA } from "@/components/site/CTA";
import { SectionHeader } from "@/components/site/SectionHeader";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UrbanNest Interiors — Luxury Interior Designers in Hyderabad" },
      { name: "description", content: "Award-winning Hyderabad-based interior design studio for luxury homes, modular kitchens, mandirs, smart villas and commercial spaces. Vastu-aligned, end-to-end execution." },
      { property: "og:title", content: "UrbanNest Interiors — Luxury Interior Designers in Hyderabad" },
      { property: "og:description", content: "Vastu-aligned luxury interiors for homes, kitchens, mandirs and workspaces across Hyderabad and India." },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: Home, title: "Luxury Villas & Apartments", desc: "End-to-end interiors for 3 / 4 / 5 BHK homes across Hyderabad." },
  { icon: Sparkles, title: "Modular Kitchens", desc: "Built for Indian cooking — masala drawers, chimney, granite or quartz." },
  { icon: Flame, title: "Pooja Rooms & Mandirs", desc: "Vastu-aligned mandir corners with carved teak and brass detailing." },
  { icon: Compass, title: "Vastu Consulting", desc: "Layout-level Vastu reviews integrated with modern planning." },
  { icon: Building2, title: "Offices & Retail", desc: "Workspaces, clinics, boutiques and showrooms that perform." },
  { icon: Leaf, title: "Smart Homes", desc: "Lighting, climate, curtains and security woven into the design." },
];

const projects = [
  { img: heroImg, title: "Falaknuma Villa", tag: "Residential", location: "Jubilee Hills, Hyderabad" },
  { img: bedroomImg, title: "Aparna Sarovar 4BHK", tag: "Apartment", location: "Nallagandla" },
  { img: kitchenImg, title: "Banjara Modular Kitchen", tag: "Kitchen", location: "Banjara Hills" },
  { img: poojaImg, title: "Reddy Mandir Niche", tag: "Pooja Room", location: "Kondapur" },
  { img: diningImg, title: "Phoenix Penthouse", tag: "Penthouse", location: "Gachibowli" },
  { img: officeImg, title: "Cyberhub HQ", tag: "Commercial", location: "HITEC City" },
];

const styles = [
  { name: "Indo-Contemporary", swatch: ["#EADBC2", "#1C1A17", "#B89A6A"] },
  { name: "Nizami Heritage", swatch: ["#F1E4C9", "#2A1E14", "#C2724A"] },
  { name: "Quiet Luxury", swatch: ["#F4EFE6", "#0F0E0C", "#C7A879"] },
  { name: "Modern Minimal", swatch: ["#EFEDE8", "#1A1A1A", "#9C8C72"] },
  { name: "Tropical Modern", swatch: ["#E4DFD0", "#1F2520", "#8FA37A"] },
  { name: "Modern Heritage", swatch: ["#E6D6BB", "#3B2A1F", "#8B5E3C"] },
];

function HomePage() {
  const intro = useReveal<HTMLDivElement>();
  const split = useReveal<HTMLDivElement>();
  return (
    <>
      {/* Hero */}
      <section className="relative h-screen min-h-[640px] w-full overflow-hidden">
        <img
          src={heroImg}
          alt="Luxury Hyderabad villa living room with brass jaali screen and golden hour light"
          className="absolute inset-0 w-full h-full object-cover scale-105"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-charcoal/45" />
        <div className="absolute inset-0 shimmer pointer-events-none opacity-40" />
        <div className="relative h-full container-luxe flex flex-col justify-end pb-20 md:pb-28 text-primary-foreground">
          <p className="eyebrow text-primary-foreground/70 reveal">Hyderabad · Interior design studio · Est. 2012</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl lg:text-8xl max-w-5xl leading-[1.02] text-balance reveal reveal-delay-1">
            Quiet luxury,<br />
            <span className="italic text-accent">crafted</span> for Indian homes.
          </h1>
          <p className="mt-6 max-w-xl text-primary-foreground/80 text-lg reveal reveal-delay-2">
            Vastu-aligned villas, kitchens and mandirs — designed in Jubilee Hills,
            delivered across Hyderabad, Bengaluru and Vizag.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 reveal reveal-delay-3">
            <Link
              to="/consultation"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-7 h-13 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold transition-all hover:-translate-y-0.5"
            >
              Free Consultation <ArrowUpRight size={16} />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 border border-primary-foreground/40 px-7 py-4 text-xs uppercase tracking-[0.2em] hover:bg-primary-foreground/10 transition-colors"
            >
              Explore our work
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl reveal reveal-delay-3">
            {[
              ["320+", "Homes delivered"],
              ["13 yrs", "In Hyderabad"],
              ["45 day", "Avg. handover*"],
              ["10 yr", "Warranty on joinery"],
            ].map(([n, l]) => (
              <div key={l} className="border-l border-primary-foreground/25 pl-4">
                <p className="font-display text-2xl text-accent">{n}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-primary-foreground/60 mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-background border-y border-border overflow-hidden">
        <div className="flex whitespace-nowrap marquee py-6">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center gap-16 px-8 shrink-0">
              {["Architectural Digest India", "Elle Decor India", "Better Interiors", "GoodHomes", "The Hindu Property+", "Beautiful Homes"].map((b) => (
                <span key={b + k} className="font-display text-2xl text-muted-foreground">{b}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Intro */}
      <section ref={intro.ref} className={`container-luxe py-28 grid md:grid-cols-12 gap-12 items-end scroll-reveal ${intro.shown ? "is-visible" : ""}`}>
        <div className="md:col-span-5">
          <p className="eyebrow">Our philosophy</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight text-balance">
            Spaces that age with grace, not trends.
          </h2>
        </div>
        <div className="md:col-span-6 md:col-start-7 text-muted-foreground text-lg leading-relaxed space-y-5">
          <p>
            UrbanNest is a Hyderabad-based studio led by principal designer
            Aarya Reddy. We work with families, builders and brands who
            value considered detail, honest materials and a calm, livable
            elegance — anchored in Vastu and Indian living rituals.
          </p>
          <p>
            From a single pooja niche to a 12,000 sft villa, every project
            begins the same way — by listening, sketching, and walking
            the space at sunrise.
          </p>
          <Link to="/about" className="inline-flex items-center gap-2 mt-2 text-foreground link-underline">
            Meet the studio <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="bg-secondary">
        <div className="container-luxe py-24">
          <SectionHeader
            eyebrow="What we do"
            title="A full-service design practice."
            description="From concept to keys — design, joinery, civil, MEP, Vastu, styling and handover. One dedicated team, one quote, one timeline."
          />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {services.map((s, i) => (
              <div
                key={s.title}
                className="bg-secondary p-8 hover:bg-background transition-all duration-500 group"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="w-12 h-12 grid place-items-center bg-background/60 group-hover:bg-accent/15 transition-colors">
                  <s.icon size={22} className="text-accent" strokeWidth={1.4} />
                </div>
                <h3 className="mt-7 font-display text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <Link to="/services" className="mt-6 inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-foreground/70 group-hover:text-accent transition-colors">
                  Discover <ArrowUpRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="container-luxe py-28">
        <div className="flex items-end justify-between gap-8 flex-wrap">
          <SectionHeader
            eyebrow="Selected work"
            title="Recent projects across Hyderabad."
          />
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm link-underline">
            View all projects <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="mt-16 grid md:grid-cols-2 gap-8 lg:gap-12">
          {projects.slice(0, 4).map((p, i) => (
            <Link
              to="/portfolio"
              key={p.title}
              className={`group ${i % 2 === 1 ? "md:mt-16" : ""}`}
            >
              <div className="img-zoom aspect-[4/5] bg-muted">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={1280}
                  height={960}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{p.tag}</p>
                  <h3 className="mt-2 font-display text-2xl">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.location}</p>
                </div>
                <ArrowUpRight className="text-foreground/40 group-hover:text-accent group-hover:rotate-45 transition-all duration-500" size={20} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Split image + service */}
      <section ref={split.ref} className={`container-luxe pb-28 grid md:grid-cols-2 gap-8 lg:gap-16 items-center scroll-reveal ${split.shown ? "is-visible" : ""}`}>
        <div className="img-zoom aspect-[4/5] order-2 md:order-1">
          <img src={kitchenImg} alt="Modular kitchen for an Indian home" loading="lazy" width={1280} height={960} className="w-full h-full object-cover" />
        </div>
        <div className="order-1 md:order-2">
          <p className="eyebrow">Featured discipline</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight text-balance">
            Modular kitchens, built for Indian cooking.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Tall masala drawers, soft-close hardware, granite or quartz
            counters, integrated chimneys engineered for tadka, and storage
            for the pressure cooker, kadai and mixer-grinder you actually own.
            Bespoke cabinetry by our in-house joinery in Medchal.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "Hettich / Hafele German hardware",
              "BWP marine ply, anti-termite",
              "10-year warranty on cabinetry",
              "Free 3D design walkthrough",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm border-b border-border py-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                {t}
              </li>
            ))}
          </ul>
          <Link to="/services" className="mt-8 inline-flex items-center gap-2 text-foreground link-underline">
            Explore the service <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* Design styles strip */}
      <section className="bg-charcoal text-primary-foreground">
        <div className="container-luxe py-24">
          <div className="flex items-end justify-between gap-8 flex-wrap mb-14">
            <div className="max-w-xl">
              <p className="eyebrow text-primary-foreground/60">Design vocabulary</p>
              <h2 className="mt-4 font-display text-4xl md:text-5xl">A style for every family.</h2>
            </div>
            <Link to="/styles" className="inline-flex items-center gap-2 text-sm link-underline text-primary-foreground/80">
              Explore all styles <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-primary-foreground/10">
            {styles.map((s) => (
              <div key={s.name} className="bg-charcoal p-7 hover:bg-primary-foreground/5 transition-colors group">
                <div className="flex gap-2 mb-5">
                  {s.swatch.map((c) => (
                    <span key={c} className="w-8 h-8 rounded-full ring-1 ring-primary-foreground/20 group-hover:scale-110 transition-transform" style={{ backgroundColor: c }} />
                  ))}
                </div>
                <h3 className="font-display text-2xl">{s.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Stats />

      {/* Packages */}
      <section className="container-luxe py-28">
        <SectionHeader
          eyebrow="Transparent pricing"
          title="Packages designed around real Indian homes."
          description="Indicative starting prices. We build a custom quote after the free consultation — no hidden costs, no last-minute surprises."
        />
        <div className="mt-14 grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Essential",
              price: "₹3.5 L",
              unit: "onwards · 2BHK",
              features: [
                "Living + dining + 2 bedrooms",
                "Modular kitchen base unit",
                "BWR ply, mid-tier laminates",
                "5-year warranty",
                "45-day handover",
              ],
            },
            {
              name: "Signature",
              price: "₹7.5 L",
              unit: "onwards · 3BHK",
              features: [
                "Full home with pooja niche",
                "Modular kitchen + wardrobes",
                "BWP ply, premium laminates / veneer",
                "Smart lighting starter",
                "10-year warranty",
              ],
              featured: true,
            },
            {
              name: "Bespoke",
              price: "On request",
              unit: "Villas & penthouses",
              features: [
                "End-to-end villa interiors",
                "Custom joinery & stone work",
                "Vastu + lighting + AV design",
                "Art & accessories curation",
                "Dedicated project manager",
              ],
            },
          ].map((p) => (
            <div
              key={p.name}
              className={`p-10 border ${p.featured ? "bg-charcoal text-primary-foreground border-charcoal -translate-y-2" : "bg-card border-border"} hover-lift`}
            >
              <p className={`eyebrow ${p.featured ? "text-primary-foreground/60" : ""}`}>{p.name}</p>
              <p className="mt-5 font-display text-5xl">{p.price}</p>
              <p className={`mt-1 text-sm ${p.featured ? "text-primary-foreground/60" : "text-muted-foreground"}`}>{p.unit}</p>
              <ul className={`mt-8 space-y-3 text-sm ${p.featured ? "text-primary-foreground/85" : ""}`}>
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="text-accent">✦</span> {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/consultation"
                className={`mt-10 w-full inline-flex items-center justify-center h-12 text-xs uppercase tracking-[0.2em] transition-colors ${
                  p.featured
                    ? "bg-accent text-accent-foreground hover:bg-gold"
                    : "border border-foreground hover:bg-foreground hover:text-background"
                }`}
              >
                Get this quote
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-secondary">
        <div className="container-luxe py-28">
          <figure className="max-w-4xl mx-auto text-center">
            <p className="eyebrow">Client</p>
            <blockquote className="mt-6 font-display text-3xl md:text-5xl leading-snug text-balance">
              "They understood our family — the joint dinners, the daily aarti,
              the kids' homework chaos — and designed a home that holds all of it
              with grace."
            </blockquote>
            <figcaption className="mt-8 text-sm text-muted-foreground">
              Sneha &amp; Rohan Reddy — Falaknuma Villa, Jubilee Hills
            </figcaption>
          </figure>
        </div>
      </section>

      <CTA />
    </>
  );
}
