import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CTA } from "@/components/site/CTA";
import hero from "@/assets/hero-india.jpg";
import bedroom from "@/assets/portfolio-bedroom.jpg";
import dining from "@/assets/portfolio-dining.jpg";
import bath from "@/assets/portfolio-bath.jpg";
import retail from "@/assets/portfolio-retail.jpg";
import office from "@/assets/service-office.jpg";
import kitchen from "@/assets/service-indian-kitchen.jpg";
import pooja from "@/assets/service-pooja.jpg";

export const Route = createFileRoute("/styles")({
  head: () => ({
    meta: [
      { title: "Design Styles — UrbanNest Interiors" },
      { name: "description", content: "Indo-Contemporary, Nizami Heritage, Quiet Luxury, Modern Minimal, Tropical Modern and Modern Heritage — design languages we work in across Indian homes." },
    ],
  }),
  component: Styles,
});

const styles = [
  { img: hero, name: "Indo-Contemporary", desc: "Brass jaali, warm beige, Indian art on clean modern canvas.", palette: ["#EADBC2", "#1C1A17", "#B89A6A"], best: "City villas & 4 BHK flats" },
  { img: bedroom, name: "Modern Minimal", desc: "Quiet lines, soft greys, hidden storage. Less, but better.", palette: ["#EFEDE8", "#1A1A1A", "#9C8C72"], best: "Compact apartments" },
  { img: dining, name: "Nizami Heritage", desc: "Hyderabadi arches, mirror work, deep teak and pista green.", palette: ["#F1E4C9", "#2A1E14", "#557F5A"], best: "Old-city homes & farmhouses" },
  { img: bath, name: "Quiet Luxury", desc: "Whispered opulence — Italian marble, brass, soft layered light.", palette: ["#F4EFE6", "#0F0E0C", "#C7A879"], best: "Penthouses & master suites" },
  { img: kitchen, name: "Modern Heritage", desc: "Lime plaster, terracotta, warm oak — a contemporary South Indian feel.", palette: ["#E6D6BB", "#3B2A1F", "#C2724A"], best: "Independent houses" },
  { img: retail, name: "Industrial Loft", desc: "Honest materials, exposed structure, urban poise.", palette: ["#D6CDBE", "#191614", "#7A6A55"], best: "Studios & lofts" },
  { img: office, name: "Tropical Modern", desc: "Indoor planting, rattan, soft greens — built for Indian humidity.", palette: ["#E4DFD0", "#1F2520", "#8FA37A"], best: "Coastal & garden homes" },
  { img: pooja, name: "Devotional Calm", desc: "Marble, brass diyas, carved wood — for mandir-led homes.", palette: ["#F5EBD7", "#2C1A0A", "#C29A4A"], best: "Pooja-centric living" },
];

function Styles() {
  return (
    <>
      <PageHero
        eyebrow="Design Styles"
        title="A vocabulary of styles, never a formula."
        description="We don't impose a house style. Every project speaks the design language that fits the architecture, the city's light and the family who'll live there."
      />

      <section className="container-luxe py-20 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {styles.map((s) => (
          <article key={s.name} className="group hover-lift bg-card">
            <div className="img-zoom aspect-[4/5]">
              <img src={s.img} alt={s.name} loading="lazy" width={1280} height={960} className="w-full h-full object-cover" />
            </div>
            <div className="p-7">
              <h3 className="font-display text-2xl">{s.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-accent">Best for · {s.best}</p>
              <div className="mt-5 flex gap-2">
                {s.palette.map((c) => (
                  <span key={c} className="w-8 h-8 rounded-full border border-border transition-transform group-hover:scale-110" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>

      <CTA />
    </>
  );
}
