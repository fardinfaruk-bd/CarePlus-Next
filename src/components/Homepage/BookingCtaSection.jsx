import Link from "next/link";
import { FaCalendarPlus } from "react-icons/fa6";

export default function BookingCtaSection() {
  return (
    <section className="py-section bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="bg-light-primary text-light-on-primary rounded-2xl p-gutter-xl md:p-section shadow-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-balance">
              Ready to Book Your Next Visit?
            </h2>
            <p className="font-body text-body-lg text-light-on-primary/90 text-pretty">
              Join over 10,000 patients who trust CarePlus to connect with
              board-certified doctors in minutes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <Link
              href="#doctors"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-surface-container-lowest text-light-primary font-label text-label-lg shadow-sm hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change"
            >
              <FaCalendarPlus className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Book an Appointment</span>
            </Link>
            <Link
              href="#specialties"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-light-on-primary/40 text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change"
            >
              <span>Explore Specialties</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
