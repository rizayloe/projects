import { Clock3, Instagram, MapPinned, MessageCircleMore, PhoneCall } from "lucide-react";

export default function ContactPage() {
  return (
    <section className="section-spacing">
      <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <div className="eyebrow">Contact</div>
          <h1 className="section-title mt-6">Visit Majlys Beauty in Marrakech.</h1>
          <p className="section-copy mt-6">
            Use direct call or WhatsApp for the fastest response, especially for bridal requests and same-week bookings.
          </p>
          <div className="mt-10 grid gap-4">
            {[
              { icon: MapPinned, title: "Address", detail: "Guéliz, Marrakech, Morocco" },
              { icon: PhoneCall, title: "Phone", detail: "+212 6 66 61 23 45" },
              { icon: MessageCircleMore, title: "WhatsApp", detail: "Chat with the studio directly" },
              { icon: Instagram, title: "Instagram", detail: "@majlysbeauty" },
              { icon: Clock3, title: "Hours", detail: "Mon to Sat · 10:00 to 19:00" }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex gap-4 rounded-[1.8rem] border border-[var(--line)] bg-white/60 p-5 shadow-glass">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(197,164,109,0.18)] text-[var(--gold)]">
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">{item.title}</div>
                    <div className="mt-2 text-base">{item.detail}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="overflow-hidden rounded-[2.5rem] border border-white/80 shadow-halo">
          <iframe
            src="https://www.google.com/maps?q=Gueliz%20Marrakech&z=14&output=embed"
            title="Majlys Beauty Map"
            className="h-[620px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
