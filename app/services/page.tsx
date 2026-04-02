import { services } from "@/lib/site-data";

export default function ServicesPage() {
  return (
    <section className="section-spacing">
      <div className="container-shell">
        <div className="max-w-3xl">
          <div className="eyebrow">Services</div>
          <h1 className="section-title mt-6">A complete beauty menu with premium restraint.</h1>
          <p className="section-copy mt-6">
            Treatments are grouped around skin, makeup, eye beauty, and bridal preparation, with transparent starting prices and refined presentation.
          </p>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group grid gap-5 rounded-[2rem] border border-[var(--line)] bg-white/65 p-6 shadow-glass transition duration-500 hover:-translate-y-1 hover:border-[var(--gold)]/40 sm:grid-cols-[auto_1fr_auto]"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[rgba(197,164,109,0.18)] text-[var(--gold)]">
                  <Icon size={24} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">{service.category}</div>
                  <h2 className="mt-3 font-serif text-4xl leading-none">{service.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{service.description}</p>
                </div>
                <div className="flex flex-col justify-between gap-4 sm:items-end">
                  <div className="rounded-full border border-[var(--line)] px-3 py-1 text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
                    {service.duration}
                  </div>
                  <div className="text-lg font-semibold">{service.price}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
