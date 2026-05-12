import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Stats } from "@/components/site/Stats";
import { CTA } from "@/components/site/CTA";
import bedroom from "@/assets/portfolio-bedroom.jpg";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import team4 from "@/assets/team-4.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — UrbanNest Interiors Hyderabad" },
      { name: "description", content: "Meet UrbanNest, a Hyderabad-based luxury interior design studio led by principal designer Aarya Reddy." },
    ],
  }),
  component: AboutPage,
});

const team = [
  { name: "Aarya Reddy", role: "Founder & Principal Designer", img: team1 },
  { name: "Vikram Iyer", role: "Studio Director", img: team2 },
  { name: "Ananya Kapoor", role: "Senior Designer, Residential", img: team3 },
  { name: "Rahul Verma", role: "Head of Joinery, Medchal Workshop", img: team4 },
];

const values = [
  { n: "01", t: "Listen first", d: "We begin every brief with a long sit-down — chai, floor plans, and conversations about how you actually live." },
  { n: "02", t: "Vastu, quietly applied", d: "We respect Vastu principles, but never force them where they break good design. Balance over dogma." },
  { n: "03", t: "Honest materials", d: "BWP ply, real veneer, Indian marble, brass and teak. No shortcuts that won't survive a Hyderabad summer." },
  { n: "04", t: "Built to last", d: "We design for 15 years, not Instagram. Every spec is signed off by our Medchal joinery team." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the studio"
        title="A small Hyderabad studio with an obsession for detail."
        description="Founded in 2012 by Aarya Reddy in Jubilee Hills, UrbanNest is a boutique interior design practice working on a deliberately small number of homes and commercial projects each year."
      />

      <section className="container-luxe py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="img-zoom aspect-[4/5]">
          <img src={bedroom} alt="Studio work" loading="lazy" width={1280} height={960} className="w-full h-full object-cover" />
        </div>
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight text-balance">
            Designed in Jubilee Hills. Delivered across India.
          </h2>
          <div className="mt-6 space-y-5 text-muted-foreground leading-relaxed">
            <p>
              What began as a single 2BHK renovation in Banjara Hills has grown
              into an 18-person studio with a 14,000 sft joinery workshop in
              Medchal — and projects from Hyderabad to Bengaluru, Vizag and Goa.
            </p>
            <p>
              We still cap our intake at 24 homes a year. Aarya personally
              walks every site, and our principals stay involved from the first
              chai to the final styling shoot.
            </p>
            <p className="border-l-2 border-accent pl-5 italic font-display text-2xl text-foreground">
              "A good home is one that quietly does its job — for years."
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container-luxe py-24">
          <div className="max-w-2xl">
            <p className="eyebrow">Values</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">What guides our work.</h2>
          </div>
          <div className="mt-14 grid md:grid-cols-2 gap-px bg-border">
            {values.map((v) => (
              <div key={v.n} className="bg-secondary p-10 hover:bg-background transition-colors">
                <span className="font-display text-accent text-2xl">{v.n}</span>
                <h3 className="mt-4 font-display text-2xl">{v.t}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Stats />

      <section className="container-luxe py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">The team</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">People behind the work.</h2>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((m) => (
            <div key={m.name} className="group">
              <div className="aspect-[4/5] bg-secondary img-zoom">
                <img
                  src={m.img}
                  alt={m.name}
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-700"
                />
              </div>
              <h3 className="mt-5 font-display text-xl">{m.name}</h3>
              <p className="text-sm text-muted-foreground">{m.role}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link to="/contact" className="inline-flex items-center gap-2 link-underline text-foreground">
            Want to join the studio? Get in touch →
          </Link>
        </div>
      </section>

      <CTA />
    </>
  );
}
