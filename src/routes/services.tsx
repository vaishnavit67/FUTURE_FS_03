import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CTA } from "@/components/site/CTA";
import kitchen from "@/assets/service-indian-kitchen.jpg";
import office from "@/assets/service-office.jpg";
import bedroom from "@/assets/portfolio-bedroom.jpg";
import bath from "@/assets/portfolio-bath.jpg";
import retail from "@/assets/portfolio-retail.jpg";
import pooja from "@/assets/service-pooja.jpg";
import hero from "@/assets/hero-india.jpg";
import { Check } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Interior Design Services in Hyderabad — UrbanNest" },
      { name: "description", content: "Luxury home interiors, modular kitchens, pooja rooms, Vastu consulting, smart homes and commercial design across Hyderabad." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    img: hero,
    eyebrow: "01",
    title: "Luxury Home Interiors",
    desc: "Full-service interior design for villas, penthouses and 3/4/5 BHK apartments — from layout planning to final styling. Includes joinery, false ceilings, lighting, FF&E and Vastu review.",
    items: ["Layout & spatial planning", "Living, dining, bedrooms, study", "Bespoke wardrobes & TV units", "On-site project management"],
  },
  {
    img: kitchen,
    eyebrow: "02",
    title: "Modular Kitchens",
    desc: "Engineered for Indian cooking — masala drawers, tall units, pull-out pantries, integrated chimneys and granite or quartz counters. Hettich and Hafele hardware, BWP ply.",
    items: ["3D design walkthrough", "Granite / quartz / Italian marble counters", "U / L / Island / Parallel layouts", "10-year cabinetry warranty"],
  },
  {
    img: pooja,
    eyebrow: "03",
    title: "Pooja Rooms & Mandirs",
    desc: "Carved teak mandirs, marble bases, brass diya niches, hidden storage for puja samagri and acoustic-soft lighting — designed in line with Vastu directions.",
    items: ["Carved teak / rosewood units", "Vastu-aligned placement (NE / E)", "Hidden storage for samagri", "Diya niche + soft warm lighting"],
  },
  {
    img: bath,
    eyebrow: "04",
    title: "Smart Homes",
    desc: "Lighting, AC, curtains, music, security and intercom — controlled from a single app. We work with Crestron, Lutron, Schneider Wiser and Apple Home.",
    items: ["Scene-based lighting", "Motorised curtains & blinds", "AV & home cinema integration", "CCTV, intercom, smart locks"],
  },
  {
    img: office,
    eyebrow: "05",
    title: "Offices, Clinics & Retail",
    desc: "Workspaces, clinics, boutiques, jewellery showrooms and restaurants. Branded environments designed for footfall, focus and an unmistakable guest experience.",
    items: ["Workspace strategy", "Branded interiors", "Acoustics & lighting design", "Civil + MEP coordination"],
  },
  {
    img: retail,
    eyebrow: "06",
    title: "Vastu Consulting",
    desc: "Standalone Vastu reviews of your floor plan or villa, with practical, design-friendly recommendations. We balance shastra with modern living — never blind compliance.",
    items: ["Floor plan review", "Direction & energy mapping", "Mandir, kitchen, master placement", "Remedies without demolition"],
  },
];

const process = [
  { n: "01", t: "Discover", d: "Free 45-min consultation, site visit, brief & budget alignment." },
  { n: "02", t: "Concept", d: "Mood boards, layouts, Vastu review and material direction." },
  { n: "03", t: "Design", d: "Detailed 3D walkthroughs, joinery drawings, BoQ and final quote." },
  { n: "04", t: "Execute", d: "Civil, joinery, MEP, painting — managed by one project lead." },
  { n: "05", t: "Handover", d: "Snag list, deep clean, styling, photography and warranty kit." },
];

const addons = [
  "Vastu walkthrough",
  "False ceiling & cove lighting",
  "Wallpaper & wall panelling",
  "Imported veneers & lacquers",
  "Stone & marble cladding",
  "Smart-home automation",
  "Art curation & framing",
  "Soft furnishings & drapery",
  "Outdoor & balcony landscaping",
  "Home theatre acoustics",
];

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Six disciplines, one studio."
        description="Engage us for a single mandir niche or a full villa — the level of care never changes. Hyderabad-based, executing across India."
      />

      <section className="container-luxe py-24 space-y-28">
        {services.map((s, i) => (
          <article key={s.title} className="grid md:grid-cols-12 gap-10 items-center">
            <div className={`md:col-span-7 img-zoom aspect-[4/3] ${i % 2 ? "md:order-2" : ""}`}>
              <img src={s.img} alt={s.title} loading="lazy" width={1280} height={960} className="w-full h-full object-cover" />
            </div>
            <div className={`md:col-span-5 ${i % 2 ? "md:order-1" : ""}`}>
              <p className="eyebrow text-accent">{s.eyebrow}</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl leading-tight">{s.title}</h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">{s.desc}</p>
              <ul className="mt-8 grid grid-cols-1 gap-3">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-3 text-sm border-b border-border py-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      {/* Add-ons grid */}
      <section className="bg-secondary">
        <div className="container-luxe py-24">
          <div className="max-w-2xl">
            <p className="eyebrow">Add-on services</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">Customise as deeply as you'd like.</h2>
            <p className="mt-5 text-muted-foreground">Pick and choose what you need — we price every line item separately on the BoQ.</p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {addons.map((a) => (
              <div key={a} className="bg-background border border-border px-5 py-4 text-sm flex items-center gap-3 hover:border-accent transition-colors">
                <Check size={14} className="text-accent shrink-0" />
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal text-primary-foreground">
        <div className="container-luxe py-24">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary-foreground/60">Our process</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">Five phases, one team.</h2>
          </div>
          <div className="mt-14 grid md:grid-cols-5 gap-px bg-primary-foreground/10">
            {process.map((p) => (
              <div key={p.n} className="bg-charcoal p-8 hover:bg-primary-foreground/5 transition-colors">
                <span className="font-display text-accent text-3xl">{p.n}</span>
                <h3 className="mt-4 font-display text-2xl">{p.t}</h3>
                <p className="mt-3 text-sm text-primary-foreground/70 leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
