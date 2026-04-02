import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Play } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { galleryImages, services, testimonials } from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10">
            <div className="eyebrow">Luxury Beauty Center · Marrakech</div>
            <h1 className="mt-6 max-w-3xl font-serif text-[3.5rem] leading-[0.92] sm:text-[5rem] lg:text-[6.7rem]">
              Reveal your natural beauty with a softer kind of luxury.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">
              Majlys Beauty blends Moroccan elegance, high-touch care, and camera-ready artistry for brides, events, and skin transformations.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-7 py-4 text-sm font-medium text-white"
              >
                Book Appointment
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-white/70 px-7 py-4 text-sm font-medium"
              >
                View Gallery
              </Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                "Luxury facials and advanced skin care",
                "Editorial and bridal makeup artistry",
                "Warm, private, high-touch appointments"
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-3xl border border-[var(--line)] bg-white/55 p-4 backdrop-blur">
                  <Check size={18} className="mt-0.5 text-[var(--gold)]" />
                  <span className="text-sm leading-6 text-[var(--muted)]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-10 top-10 hidden h-32 w-32 rounded-full border border-[var(--gold)]/30 bg-[rgba(197,164,109,0.18)] blur-2xl lg:block" />
            <div className="grid gap-5 sm:grid-cols-[0.62fr_0.38fr]">
              <div className="relative min-h-[560px] overflow-hidden rounded-[2.2rem] border border-white/70 shadow-halo">
                <Image
                  src="/media/hero-bride.jpg"
                  alt="Majlys Beauty bridal look"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(32,20,15,0.48)] via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 rounded-[1.6rem] border border-white/15 bg-[rgba(22,16,14,0.34)] p-5 text-white backdrop-blur">
                  <div className="text-xs uppercase tracking-[0.3em] text-white/70">Bridal Signature</div>
                  <div className="mt-2 font-serif text-3xl">Ceremony-ready glamour with softness intact.</div>
                </div>
              </div>
              <div className="flex flex-col gap-5">
                <div className="glass-panel rounded-[2rem] p-5">
                  <div className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Atmosphere</div>
                  <div className="mt-2 font-serif text-3xl">Dior restraint, Marrakech warmth.</div>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    Clean lines, golden light, and tactile details that make the brand feel unmistakably premium.
                  </p>
                </div>
                <div className="relative min-h-[260px] overflow-hidden rounded-[2rem] border border-white/70 shadow-glass">
                  <video
                    className="h-full w-full object-cover"
                    src="/media/guess-runway.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/75 px-3 py-2 text-xs uppercase tracking-[0.24em] backdrop-blur">
                    <Play size={14} />
                    Motion
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatedSection className="section-spacing">
        <div className="container-shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="eyebrow">Signature Services</div>
              <h2 className="section-title mt-6">Beauty treatments composed with intention.</h2>
            </div>
            <p className="section-copy">
              Each service is designed to enhance rather than disguise, combining sensorial calm with visible precision.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="glass-panel group rounded-[2rem] p-6 transition duration-500 hover:-translate-y-1 hover:border-[var(--gold)]/40"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(197,164,109,0.18)] text-[var(--gold)]">
                      <Icon size={22} />
                    </div>
                    <div className="rounded-full border border-[var(--line)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                      {service.duration}
                    </div>
                  </div>
                  <div className="mt-6 text-xs uppercase tracking-[0.28em] text-[var(--muted)]">{service.category}</div>
                  <h3 className="mt-3 font-serif text-3xl leading-none">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{service.description}</p>
                  <div className="mt-6 text-sm font-semibold text-[var(--foreground)]">{service.price}</div>
                </div>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-spacing">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[620px] overflow-hidden rounded-[2.5rem] border border-white/70 shadow-halo">
            <Image
              src="/media/gold-portrait.jpg"
              alt="Majlys Beauty editorial portrait"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(25,18,15,0.6)] via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 max-w-sm text-white">
              <div className="eyebrow border-white/20 bg-white/10 text-white">Art Direction</div>
              <div className="mt-4 font-serif text-4xl leading-none">An editorial lens on everyday beauty.</div>
            </div>
          </div>
          <div className="rounded-[2.5rem] border border-[var(--line)] bg-[rgba(255,250,245,0.72)] p-7 sm:p-10">
            <div className="eyebrow">Why Majlys</div>
            <h2 className="section-title mt-6">Less noise. More presence.</h2>
            <p className="section-copy mt-6">
              The site identity is built around your real work: bridal portraits, runway energy, and soft luxury close-ups. That keeps the brand specific, human, and more memorable than a generic spa layout.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Soft-focus imagery anchored by real Majlys work",
                "Cream, blush, and gold palette with tactile depth",
                "Mobile-first composition for bookings and WhatsApp",
                "Section rhythms designed to feel calm and expensive"
              ].map((item) => (
                <div key={item} className="rounded-[1.6rem] border border-[var(--line)] bg-white/60 p-4 text-sm leading-7 text-[var(--muted)]">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-spacing">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2.5rem] border border-[var(--line)] bg-[rgba(255,250,245,0.72)] p-7 sm:p-10">
            <div className="eyebrow">Before / After</div>
            <h2 className="section-title mt-6">Visible refinement, never harsh transformation.</h2>
            <p className="section-copy mt-6">
              Candylips is presented as a confidence ritual, with natural softness preserved and tone elevated rather than exaggerated.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { src: "/media/candylips-before.jpg", label: "Before" },
              { src: "/media/candylips-after.jpg", label: "After" }
            ].map((item) => (
              <div key={item.label} className="relative min-h-[420px] overflow-hidden rounded-[2.3rem] border border-white/70 shadow-glass">
                <Image src={item.src} alt={item.label} fill className="object-cover" />
                <div className="absolute left-4 top-4 rounded-full bg-white/75 px-4 py-2 text-xs uppercase tracking-[0.28em] backdrop-blur">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-spacing">
        <div className="container-shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="eyebrow">Client Voice</div>
              <h2 className="section-title mt-6">Luxury should feel effortless the entire way through.</h2>
            </div>
            <p className="section-copy">From the first WhatsApp message to the final look, the experience is designed to be calm, polished, and personal.</p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-[2rem] border border-[var(--line)] bg-white/60 p-6 shadow-glass">
                <div className="font-serif text-3xl leading-none">&ldquo;</div>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item.quote}</p>
                <div className="mt-6 font-medium">{item.name}</div>
                <div className="text-sm text-[var(--muted)]">{item.title}</div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-spacing pt-0">
        <div className="container-shell">
          <div className="flex items-center justify-between">
            <div>
              <div className="eyebrow">Gallery Preview</div>
              <h2 className="mt-5 font-serif text-4xl sm:text-5xl">Real work. Real atmosphere.</h2>
            </div>
            <Link href="/gallery" className="hidden text-sm text-[var(--muted)] sm:block">
              Explore the full gallery
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {galleryImages.map((image, index) => (
              <div
                key={image.src}
                className={`relative overflow-hidden rounded-[2rem] border border-white/70 shadow-glass ${
                  index === 1 || index === 4 ? "md:translate-y-10" : ""
                }`}
              >
                <div className="relative aspect-[0.8]">
                  <Image src={image.src} alt={image.alt} fill className="object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="pb-20">
        <div className="container-shell">
          <div className="relative overflow-hidden rounded-[2.7rem] border border-white/80 bg-[linear-gradient(135deg,#231814_0%,#5a4036_55%,#c5a46d_130%)] px-6 py-10 text-white shadow-halo sm:px-10 sm:py-14">
            <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-white/70">Reserve Your Experience</div>
                <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-none sm:text-5xl">
                  Book a beauty appointment that feels as considered as the final result.
                </h2>
              </div>
              <Link
                href="/booking"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-sm font-medium text-[var(--foreground)]"
              >
                Start Booking
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
