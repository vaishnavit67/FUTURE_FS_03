import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CTA } from "@/components/site/CTA";
import { ArrowUpRight } from "lucide-react";
import bath from "@/assets/portfolio-bath.jpg";
import dining from "@/assets/portfolio-dining.jpg";
import retail from "@/assets/portfolio-retail.jpg";
import kitchen from "@/assets/service-indian-kitchen.jpg";
import bedroom from "@/assets/portfolio-bedroom.jpg";
import pooja from "@/assets/service-pooja.jpg";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Journal — UrbanNest Interiors" },
      { name: "description", content: "Notes on materials, Vastu, modular kitchens, mandirs and modern Indian living from the UrbanNest design studio in Hyderabad." },
    ],
  }),
  component: Blog,
});

const featured = {
  img: pooja,
  cat: "Mandir Design",
  date: "May 02, 2026",
  title: "Designing the modern mandir — Vastu, light, and quiet devotion.",
  excerpt: "How we design pooja rooms that fit a contemporary apartment without losing the soul of an old family puja corner.",
};

const posts = [
  { img: kitchen, cat: "Kitchens", date: "Apr 22, 2026", title: "What an Indian modular kitchen really needs in 2026." },
  { img: bath, cat: "Bathrooms", date: "Apr 08, 2026", title: "The case for the wet room in a Hyderabad summer." },
  { img: retail, cat: "Commercial", date: "Mar 27, 2026", title: "What hospitality design teaches us about home." },
  { img: bedroom, cat: "Residential", date: "Mar 12, 2026", title: "Layered lighting for Indian homes — three acts." },
  { img: dining, cat: "Process", date: "Feb 26, 2026", title: "Why our brief takes three weeks to write." },
  { img: retail, cat: "Materials", date: "Feb 10, 2026", title: "Travertine, kota and tandur — Indian stones, considered." },
];

function Blog() {
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes from the studio."
        description="Materials, Vastu, methods and the small ideas that quietly shape our projects."
      />

      <section className="container-luxe py-16">
        <Link to="/blog" className="group grid md:grid-cols-2 gap-10 items-center">
          <div className="img-zoom aspect-[4/3]">
            <img src={featured.img} alt={featured.title} loading="lazy" width={1280} height={960} className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent">Featured · {featured.cat}</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight text-balance">{featured.title}</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">{featured.excerpt}</p>
            <p className="mt-6 text-sm text-muted-foreground">{featured.date} · 7 min read</p>
            <span className="mt-6 inline-flex items-center gap-2 link-underline">Read article <ArrowUpRight size={16} /></span>
          </div>
        </Link>
      </section>

      <section className="container-luxe pb-24 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {posts.map((p) => (
          <Link to="/blog" key={p.title} className="group">
            <div className="img-zoom aspect-[4/3]">
              <img src={p.img} alt={p.title} loading="lazy" width={1280} height={960} className="w-full h-full object-cover" />
            </div>
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">{p.cat} · {p.date}</p>
            <h3 className="mt-3 font-display text-2xl leading-snug group-hover:text-accent transition">{p.title}</h3>
          </Link>
        ))}
      </section>

      {/* Newsletter */}
      <section className="bg-secondary">
        <div className="container-luxe py-20 max-w-3xl mx-auto text-center">
          <p className="eyebrow">Newsletter</p>
          <h2 className="mt-4 font-display text-3xl md:text-5xl text-balance">Quiet design notes. Once a month. No noise.</h2>
          <form onSubmit={(e) => e.preventDefault()} className="mt-10 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input type="email" required placeholder="your@email.com" className="flex-1 h-12 px-4 bg-background border border-input focus:border-foreground outline-none" />
            <button className="h-12 px-7 bg-primary text-primary-foreground text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors">Subscribe</button>
          </form>
        </div>
      </section>

      <CTA />
    </>
  );
}
