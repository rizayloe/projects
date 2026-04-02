import { BookingForm } from "@/components/booking-form";

export default function BookingPage() {
  return (
    <section className="section-spacing">
      <div className="container-shell">
        <div className="max-w-3xl">
          <div className="eyebrow">Booking</div>
          <h1 className="section-title mt-6">Reserve your session with clarity and warmth.</h1>
          <p className="section-copy mt-6">
            The booking flow is designed for conversion: short form, direct WhatsApp access, and clear expectations for bridal and advanced skin appointments.
          </p>
        </div>
        <div className="mt-12">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
