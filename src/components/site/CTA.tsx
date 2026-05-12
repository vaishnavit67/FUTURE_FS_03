import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function CTA() {
  return (
    <section className="container-luxe py-24">
      <div className="bg-gradient-dark text-primary-foreground p-10 md:p-20 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative max-w-2xl">
          <p className="eyebrow text-primary-foreground/60">Begin your project</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl leading-tight text-balance">
            Let's design a space that feels unmistakably yours.
          </h2>
          <p className="mt-6 text-primary-foreground/70 text-lg max-w-xl">
            Book a complimentary virtual consultation with one of our principal
            designers. We'll explore your vision, brief, and timeline.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/consultation"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-7 h-12 text-xs uppercase tracking-[0.2em] hover:bg-gold transition-colors"
            >
              Book Consultation <ArrowUpRight size={16} />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 border border-primary-foreground/30 px-7 h-12 text-xs uppercase tracking-[0.2em] hover:bg-primary-foreground/10 transition-colors"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
