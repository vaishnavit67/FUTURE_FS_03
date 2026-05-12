import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Linkedin, Mail, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal text-primary-foreground mt-32">
      <div className="container-luxe py-20 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <span className="font-display text-3xl">
            Urban<span className="text-accent">Nest</span>
          </span>
          <p className="mt-5 max-w-md text-sm text-primary-foreground/70 leading-relaxed">
            A Hyderabad-based interior design studio crafting timeless homes,
            kitchens, mandirs and workspaces for modern Indian living — with
            a quiet, considered approach to luxury.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Linkedin, MessageCircle, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 grid place-items-center border border-primary-foreground/20 hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all hover:-translate-y-0.5 duration-300"
                aria-label="social"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="eyebrow text-primary-foreground/60 mb-5">Studio</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li><Link to="/about" className="hover:text-accent">About</Link></li>
            <li><Link to="/services" className="hover:text-accent">Services</Link></li>
            <li><Link to="/portfolio" className="hover:text-accent">Portfolio</Link></li>
            <li><Link to="/styles" className="hover:text-accent">Design Styles</Link></li>
            <li><Link to="/blog" className="hover:text-accent">Journal</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow text-primary-foreground/60 mb-5">Visit</h4>
          <p className="text-sm text-primary-foreground/80 leading-relaxed">
            Plot 14, Road No. 36<br />
            Jubilee Hills, Hyderabad 500033<br />
            Telangana, India<br />
            <a href="tel:+914023556677" className="hover:text-accent">+91 40 2355 6677</a><br />
            <a href="https://wa.me/919876543210" className="hover:text-accent">WhatsApp +91 98765 43210</a>
          </p>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container-luxe py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/50">
          <p>© {new Date().getFullYear()} UrbanNest Interiors. All rights reserved.</p>
          <p>Designed with care in Hyderabad.</p>
        </div>
      </div>
    </footer>
  );
}
