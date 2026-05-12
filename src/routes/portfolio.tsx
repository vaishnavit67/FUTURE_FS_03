import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { CTA } from "@/components/site/CTA";
import bedroom from "@/assets/portfolio-bedroom.jpg";
import dining from "@/assets/portfolio-dining.jpg";
import bath from "@/assets/portfolio-bath.jpg";
import retail from "@/assets/portfolio-retail.jpg";
import kitchen from "@/assets/service-indian-kitchen.jpg";
import office from "@/assets/service-office.jpg";
import hero from "@/assets/hero-india.jpg";
import pooja from "@/assets/service-pooja.jpg";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — UrbanNest Interiors Hyderabad" },
      { name: "description", content: "Selected interior design projects across Hyderabad — villas, apartments, modular kitchens, pooja rooms and commercial spaces." },
    ],
  }),
  component: Portfolio,
});

const projects = [
  { img: hero, title: "Falaknuma Villa", cat: "Villa", year: "2025", loc: "Jubilee Hills, Hyderabad", area: "8,400 sft" },
  { img: bedroom, title: "Aparna Sarovar 4BHK", cat: "Apartment", year: "2024", loc: "Nallagandla", area: "3,150 sft" },
  { img: kitchen, title: "Banjara Modular Kitchen", cat: "Kitchen", year: "2024", loc: "Banjara Hills", area: "260 sft" },
  { img: pooja, title: "Reddy Mandir Niche", cat: "Pooja Room", year: "2024", loc: "Kondapur", area: "85 sft" },
  { img: dining, title: "Phoenix Penthouse", cat: "Apartment", year: "2024", loc: "Gachibowli", area: "5,600 sft" },
  { img: bath, title: "Lotus Spa Suite", cat: "Hospitality", year: "2023", loc: "Kompally", area: "1,200 sft" },
  { img: office, title: "Cyberhub HQ", cat: "Commercial", year: "2024", loc: "HITEC City", area: "12,000 sft" },
  { img: retail, title: "Atelier Hyderabad", cat: "Commercial", year: "2024", loc: "Jubilee Hills", area: "1,800 sft" },
];

const cats = ["All", "Villa", "Apartment", "Kitchen", "Pooja Room", "Commercial", "Hospitality"];

function Portfolio() {
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? projects : projects.filter((p) => p.cat === filter);

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Work we're proud of."
        description="A selection of recent projects from across Hyderabad — villas, apartments, mandirs, kitchens and commercial environments."
      />

      <section className="container-luxe py-16">
        <div className="flex flex-wrap gap-2 mb-12 border-b border-border pb-6">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-5 py-2 text-xs uppercase tracking-[0.18em] border transition-all ${
                filter === c
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border hover:border-foreground hover:-translate-y-0.5"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
          {list.map((p, i) => (
            <article key={p.title + i} className="group">
              <div className="img-zoom aspect-[4/5] bg-muted relative">
                <img src={p.img} alt={p.title} loading="lazy" width={1280} height={960} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <span className="text-xs uppercase tracking-[0.2em] text-primary-foreground border border-primary-foreground/40 px-3 py-1.5">
                    {p.area}
                  </span>
                </div>
              </div>
              <div className="mt-5 flex justify-between items-start">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{p.cat} · {p.year}</p>
                  <h3 className="mt-2 font-display text-2xl">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.loc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
