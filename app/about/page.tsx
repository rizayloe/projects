import Image from "next/image";

import { values } from "@/lib/site-data";

export default function AboutPage() {
  return (
    <section className="section-spacing">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative min-h-[640px] overflow-hidden rounded-[2.5rem] border border-white/70 shadow-halo">
          <Image src="/media/ines-portrait.jpg" alt="Founder style portrait" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(24,18,15,0.58)] via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 rounded-[1.7rem] bg-[rgba(18,14,12,0.38)] p-5 text-white backdrop-blur">
            <div className="text-xs uppercase tracking-[0.3em] text-white/70">Our Story</div>
            <div className="mt-2 font-serif text-3xl">Beauty that honors softness, precision, and ceremony.</div>
          </div>
        </div>
        <div>
          <div className="eyebrow">About Majlys</div>
          <h1 className="section-title mt-6">A Marrakech beauty house shaped by artistry and calm.</h1>
          <p className="section-copy mt-6">
            Majlys Beauty was imagined as a more intimate alternative to volume-driven beauty salons: a place where skin quality, makeup balance, and client presence matter more than trends.
          </p>
          <p className="section-copy mt-6">
            The brand draws from the warmth of Moroccan hospitality and the discipline of luxury beauty houses. That means tactile finishes, a measured palette, and a service rhythm that feels private and elevated from the first interaction.
          </p>
          <div className="mt-10 grid gap-5">
            {values.map((value) => (
              <div key={value.title} className="rounded-[2rem] border border-[var(--line)] bg-white/60 p-6 shadow-glass">
                <h2 className="font-serif text-3xl">{value.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
