"use client";

import { CalendarDays, MessageCircleMore, Phone } from "lucide-react";
import { useState } from "react";

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <form
        className="glass-panel gold-ring rounded-[2rem] p-6 sm:p-8"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <div className="grid gap-5">
          <div className="grid gap-2">
            <label htmlFor="name" className="text-sm text-[var(--muted)]">
              Full name
            </label>
            <input
              id="name"
              className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 outline-none transition focus:border-[var(--gold)]"
              placeholder="Your name"
              required
            />
          </div>
          <div className="grid gap-2 sm:grid-cols-2 sm:gap-5">
            <div className="grid gap-2">
              <label htmlFor="phone" className="text-sm text-[var(--muted)]">
                Phone
              </label>
              <input
                id="phone"
                className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 outline-none transition focus:border-[var(--gold)]"
                placeholder="+212 ..."
                required
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="service" className="text-sm text-[var(--muted)]">
                Service
              </label>
              <select
                id="service"
                className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 outline-none transition focus:border-[var(--gold)]"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Select a service
                </option>
                <option>Signature Skin Ritual</option>
                <option>Peeling & Microneedling</option>
                <option>Editorial Makeup</option>
                <option>Bridal Signature</option>
                <option>Lashes & Brows</option>
                <option>Candylips Glow</option>
              </select>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 sm:gap-5">
            <div className="grid gap-2">
              <label htmlFor="date" className="text-sm text-[var(--muted)]">
                Preferred date
              </label>
              <input
                id="date"
                type="date"
                className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 outline-none transition focus:border-[var(--gold)]"
                required
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="time" className="text-sm text-[var(--muted)]">
                Preferred time
              </label>
              <input
                id="time"
                type="time"
                className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 outline-none transition focus:border-[var(--gold)]"
                required
              />
            </div>
          </div>
          <div className="grid gap-2">
            <label htmlFor="notes" className="text-sm text-[var(--muted)]">
              Notes
            </label>
            <textarea
              id="notes"
              rows={5}
              className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 outline-none transition focus:border-[var(--gold)]"
              placeholder="Tell us about your event, skin goals, or preferred look"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-medium text-white transition hover:translate-y-[-1px]"
          >
            Request Appointment
          </button>
          {submitted ? (
            <p className="rounded-2xl bg-[rgba(197,164,109,0.18)] px-4 py-3 text-sm text-[var(--foreground)]">
              Appointment request captured. Connect this form to your API or CRM to make it production-ready.
            </p>
          ) : null}
        </div>
      </form>

      <div className="space-y-5">
        <div className="glass-panel rounded-[2rem] p-6">
          <div className="mb-4 flex items-center gap-3">
            <CalendarDays size={18} className="text-[var(--gold)]" />
            <div className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">Booking Notes</div>
          </div>
          <div className="space-y-4 text-sm leading-7 text-[var(--muted)]">
            <p>For bridal reservations and advanced skin protocols, book 5 to 10 days ahead to secure consultation and treatment planning.</p>
            <p>We recommend arriving makeup-free for skin services and 10 minutes early for event appointments.</p>
          </div>
        </div>
        <a
          href="https://wa.me/212666612345"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-[2rem] bg-[#1f9d62] px-6 py-5 text-white shadow-halo"
        >
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-white/70">WhatsApp</div>
            <div className="mt-1 font-serif text-2xl">Book instantly</div>
          </div>
          <MessageCircleMore size={24} />
        </a>
        <a
          href="tel:+212666612345"
          className="glass-panel flex items-center justify-between rounded-[2rem] px-6 py-5"
        >
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">Direct line</div>
            <div className="mt-1 font-serif text-2xl">+212 6 66 61 23 45</div>
          </div>
          <Phone size={22} />
        </a>
      </div>
    </div>
  );
}
