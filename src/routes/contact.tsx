import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { createServerFn } from "@tanstack/react-start";
import { pool } from "@/lib/db";

const submitContactForm = createServerFn({ method: "POST" })
  .inputValidator((data: { name: string; email: string; message: string }) => data)
  .handler(async ({ data }) => {
    const { name, email, message } = data;
    await pool.query(
      "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)",
      [name, email, message]
    );
    return { success: true };
  });
import { PageHero } from "@/components/site/PageHero";
import { Mail, Phone, MapPin, Check, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — UrbanNest Interiors Hyderabad" },
      { name: "description", content: "Get in touch with UrbanNest Interiors. Studio in Jubilee Hills, Hyderabad. We work across India." },
    ],
  }),
  component: Contact,
});

const testimonials = [
  { quote: "From the first call we knew. Calm, exacting, and entirely on our family's side.", author: "Sneha & Rohan Reddy", role: "Falaknuma Villa, Jubilee Hills" },
  { quote: "They handled our 4BHK handover in 47 days. The mandir corner is a poem.", author: "Dr. Lakshmi Rao", role: "Aparna Sarovar, Nallagandla" },
  { quote: "We've worked with three studios. UrbanNest is on a different plane — and the BoQ was honest.", author: "Karan Mehta", role: "Phoenix Penthouse, Gachibowli" },
];

function Contact() {
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("msg");

    try {
      await submitContactForm({ data: { name: name as string, email: email as string, message: message as string } });
      setSent(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Begin a conversation."
        description="Whether it's a single mandir niche or a 12,000 sft villa, we'd love to hear about your project."
      />

      <section className="container-luxe py-20 grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5 space-y-10">
          {[
            { icon: Mail, label: "Email", value: "studio@urbannest.in", href: "mailto:studio@urbannest.in" },
            { icon: Phone, label: "Telephone", value: "+91 40 2355 6677", href: "tel:+914023556677" },
            { icon: MessageCircle, label: "WhatsApp", value: "+91 98765 43210", href: "https://wa.me/919876543210" },
            { icon: MapPin, label: "Studio", value: "Plot 14, Road No. 36, Jubilee Hills, Hyderabad 500033" },
          ].map((c) => (
            <div key={c.label} className="flex gap-5">
              <div className="shrink-0 w-12 h-12 grid place-items-center bg-secondary">
                <c.icon size={18} strokeWidth={1.5} />
              </div>
              <div>
                <p className="eyebrow">{c.label}</p>
                {c.href ? (
                  <a href={c.href} className="mt-2 font-display text-xl link-underline">{c.value}</a>
                ) : (
                  <p className="mt-2 font-display text-xl">{c.value}</p>
                )}
              </div>
            </div>
          ))}

          <div className="border-t border-border pt-8">
            <p className="eyebrow">Studio hours</p>
            <p className="mt-3 text-muted-foreground">Monday — Saturday · 10:00 — 19:00 IST<br />Visits by appointment</p>
          </div>

          <div className="jaali-divider" />

          <div>
            <p className="eyebrow">Service area</p>
            <p className="mt-3 text-muted-foreground">
              Hyderabad · Secunderabad · Bengaluru · Vizag · Vijayawada · Goa.<br />
              Pan-India for villas and bespoke commissions.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="border border-border bg-card p-12 text-center">
              <div className="w-14 h-14 rounded-full bg-accent text-accent-foreground grid place-items-center mx-auto">
                <Check size={28} />
              </div>
              <h2 className="mt-6 font-display text-3xl">Message received.</h2>
              <p className="mt-3 text-muted-foreground">A member of the studio will be in touch within two working days.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-card border border-border p-8 md:p-12 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Name" name="name" required placeholder="e.g. Priya Sharma" />
                <Field label="Email" name="email" type="email" required />
                <Field label="WhatsApp / Phone" name="phone" placeholder="+91 ..." />
                <Field label="Project type" name="type" placeholder="3BHK, kitchen, mandir, office…" />
              </div>
              <div>
                <label className="eyebrow" htmlFor="msg">Tell us about your project</label>
                <textarea id="msg" name="msg" rows={6} required placeholder="Location, possession date, scope, references..." className="mt-3 w-full px-4 py-3 bg-background border border-input focus:border-foreground outline-none resize-none" />
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full md:w-auto inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-all hover:-translate-y-0.5 disabled:opacity-50">
                {isSubmitting ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary">
        <div className="container-luxe py-24">
          <div className="max-w-2xl">
            <p className="eyebrow">Testimonials</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">In our clients' words.</h2>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <figure key={t.author} className="bg-background p-8 hover-lift">
                <p className="text-accent text-2xl mb-4 font-display">"</p>
                <p className="font-display text-2xl leading-snug">{t.quote}</p>
                <figcaption className="mt-8 text-sm">
                  <p className="font-medium">{t.author}</p>
                  <p className="text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="container-luxe py-20">
        <div className="aspect-[16/7] bg-secondary border border-border relative overflow-hidden img-zoom">
          <iframe
            title="UrbanNest Studio Map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=78.395%2C17.420%2C78.430%2C17.450&amp;layer=mapnik&amp;marker=17.4350%2C78.4090"
            className="w-full h-full grayscale"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="eyebrow" htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} required={required} placeholder={placeholder} className="mt-3 w-full h-12 px-4 bg-background border border-input focus:border-foreground outline-none" />
    </div>
  );
}
