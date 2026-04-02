import Link from "next/link";
import { Instagram, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] bg-[rgba(255,250,245,0.8)]">
      <div className="container-shell grid gap-10 py-12 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="font-serif text-3xl">Majlys Beauty</div>
          <p className="max-w-md text-sm leading-7 text-[var(--muted)]">
            A luxury beauty address in Marrakech for skin rituals, refined makeup artistry, and bridal moments that deserve permanence.
          </p>
        </div>
        <div className="space-y-4">
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Visit</div>
          <div className="space-y-3 text-sm text-[var(--muted)]">
            <div className="flex items-center gap-3">
              <MapPin size={16} />
              <span>Guéliz, Marrakech, Morocco</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={16} />
              <a href="tel:+212666612345">+212 6 66 61 23 45</a>
            </div>
            <div className="flex items-center gap-3">
              <Instagram size={16} />
              <a href="https://instagram.com/majlysbeauty" target="_blank" rel="noreferrer">
                @majlysbeauty
              </a>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Quick Links</div>
          <div className="flex flex-col gap-3 text-sm text-[var(--muted)]">
            <Link href="/services">Services</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/booking">Book a session</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
