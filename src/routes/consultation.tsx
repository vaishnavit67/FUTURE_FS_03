import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { createServerFn } from "@tanstack/react-start";
import { pool } from "@/lib/db";

const submitConsultationForm = createServerFn({ method: "POST" })
  .inputValidator((data: { name: string; email: string; phone: string; service_type: string; preferred_date: string }) => data)
  .handler(async ({ data }) => {
    const { name, email, phone, service_type, preferred_date } = data;
    await pool.query(
      "INSERT INTO consultations (name, email, phone, service_type, preferred_date) VALUES (?, ?, ?, ?, ?)",
      [name, email, phone, service_type, preferred_date || null]
    );
    return { success: true };
  });
import { PageHero } from "@/components/site/PageHero";
import { Calendar, Clock, Video, Check, IndianRupee, Home } from "lucide-react";

export const Route = createFileRoute("/consultation")({
  head: () => ({
    meta: [
      { title: "Book a Free Consultation — UrbanNest Hyderabad" },
      { name: "description", content: "Book a complimentary 45-minute virtual or in-studio consultation with a UrbanNest principal designer in Hyderabad." },
    ],
  }),
  component: Consultation,
});

const slots = ["10:00", "11:30", "13:00", "15:00", "16:30", "18:00"];
const services = ["Full Home", "Modular Kitchen", "Pooja Room", "Office / Commercial", "Smart Home", "Vastu Review"];
const homeTypes = ["2 BHK", "3 BHK", "4 BHK", "Villa", "Penthouse", "Other"];
const budgets = ["Under ₹5 L", "₹5 – 10 L", "₹10 – 25 L", "₹25 – 50 L", "₹50 L+"];
const modes = ["Video call", "Studio visit", "Site visit"];

function Consultation() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [mode, setMode] = useState("Video call");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const service_type = formData.get("service");
    
    try {
      await submitConsultationForm({ 
        data: { 
          name: name as string, 
          email: email as string, 
          phone: phone as string, 
          service_type: service_type as string, 
          preferred_date: date 
        } 
      });
      setSubmitted(true);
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
        eyebrow="Free Consultation"
        title="A 45-minute conversation, on us."
        description="Share your home, your brief and your budget with one of our principal designers. We'll outline scope, Vastu, timeline and an indicative quote."
      />

      <section className="container-luxe py-20 grid lg:grid-cols-12 gap-12">
        <aside className="lg:col-span-4 space-y-8">
          {[
            { icon: Clock, title: "45 minutes", desc: "Focused, structured conversation with a principal designer." },
            { icon: Video, title: "Video, studio or site", desc: "Pick the format that suits you. We're flexible across the city." },
            { icon: Calendar, title: "Within 5 days", desc: "Most consultations scheduled within a week, often sooner." },
            { icon: IndianRupee, title: "Indicative quote", desc: "Walk away with a budget bracket and rough material direction." },
          ].map((b) => (
            <div key={b.title} className="flex gap-4">
              <div className="shrink-0 w-12 h-12 grid place-items-center bg-secondary">
                <b.icon size={20} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-display text-xl">{b.title}</h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{b.desc}</p>
              </div>
            </div>
          ))}

          <div className="bg-secondary p-7 mt-10">
            <p className="eyebrow">What to prepare</p>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                "Floor plan / builder layout (if any)",
                "Reference images (Pinterest is fine)",
                "Rough budget bracket",
                "Target possession / move-in date",
                "Vastu preferences, if any",
              ].map((t) => (
                <li key={t} className="flex gap-2"><Check size={16} className="text-accent mt-0.5 shrink-0" /> {t}</li>
              ))}
            </ul>
          </div>

          <div className="border border-border p-6 bg-card">
            <p className="eyebrow text-accent">WhatsApp</p>
            <p className="mt-3 text-sm text-muted-foreground">Prefer to chat first? Drop us a hi.</p>
            <a href="https://wa.me/919876543210" className="mt-4 inline-flex items-center gap-2 text-sm font-medium link-underline">
              +91 98765 43210
            </a>
          </div>
        </aside>

        <div className="lg:col-span-8">
          {submitted ? (
            <div className="border border-border bg-card p-12 text-center">
              <div className="w-14 h-14 rounded-full bg-accent text-accent-foreground grid place-items-center mx-auto">
                <Check size={28} />
              </div>
              <h2 className="mt-6 font-display text-3xl">You're booked.</h2>
              <p className="mt-3 text-muted-foreground">
                We've sent a confirmation on email and WhatsApp. Look forward to speaking with you.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="border border-border bg-card p-8 md:p-12 space-y-8"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Full name" name="name" required placeholder="e.g. Priya Sharma" />
                <Field label="Email" name="email" type="email" required />
                <Field label="WhatsApp / Phone" name="phone" type="tel" placeholder="+91 ..." required />
                <Field label="Project location" name="location" placeholder="Jubilee Hills, Hyderabad" />
              </div>

              <div>
                <label className="eyebrow">Service of interest</label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {services.map((s, i) => (
                    <label key={s} className="cursor-pointer">
                      <input type="radio" name="service" value={s} className="peer sr-only" defaultChecked={i === 0} />
                      <span className="block px-4 py-2 text-sm border border-border peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary transition-all hover:-translate-y-0.5">
                        {s}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="eyebrow flex items-center gap-2"><Home size={14} /> Home type</label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {homeTypes.map((s, i) => (
                    <label key={s} className="cursor-pointer">
                      <input type="radio" name="home" value={s} className="peer sr-only" defaultChecked={i === 1} />
                      <span className="block px-4 py-2 text-sm border border-border peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary transition-all">
                        {s}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="eyebrow flex items-center gap-2"><IndianRupee size={14} /> Budget bracket</label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {budgets.map((s, i) => (
                    <label key={s} className="cursor-pointer">
                      <input type="radio" name="budget" value={s} className="peer sr-only" defaultChecked={i === 2} />
                      <span className="block px-4 py-2 text-sm border border-border peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary transition-all">
                        {s}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="eyebrow">Mode of consultation</label>
                <div className="mt-3 grid sm:grid-cols-3 gap-2">
                  {modes.map((m) => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => setMode(m)}
                      className={`h-12 text-sm border transition-all ${
                        mode === m
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border hover:border-foreground"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="eyebrow">Preferred date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="mt-3 w-full h-12 px-4 bg-background border border-input focus:border-foreground outline-none"
                  />
                </div>
                <div>
                  <label className="eyebrow">Preferred time (IST)</label>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {slots.map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setSlot(s)}
                        className={`h-10 text-sm border transition-all ${
                          slot === s ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-foreground"
                        }`}
                      >{s}</button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="eyebrow" htmlFor="brief">Tell us about your project</label>
                <textarea
                  id="brief"
                  name="brief"
                  rows={5}
                  placeholder="Possession date, family size, must-haves, references..."
                  className="mt-3 w-full px-4 py-3 bg-background border border-input focus:border-foreground outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto inline-flex items-center justify-center bg-primary text-primary-foreground px-8 h-13 py-4 text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-all hover:-translate-y-0.5 disabled:opacity-50"
              >
                {isSubmitting ? "Confirming..." : "Confirm Free Consultation"}
              </button>
              <p className="text-xs text-muted-foreground">
                By submitting, you agree to be contacted by UrbanNest about your enquiry. We never share your details.
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="eyebrow" htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-3 w-full h-12 px-4 bg-background border border-input focus:border-foreground outline-none"
      />
    </div>
  );
}
