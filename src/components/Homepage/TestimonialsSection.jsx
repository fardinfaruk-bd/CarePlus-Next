"use client";

import TestimonialCard from "@/components/cards/TestimonialCard";
import { TESTIMONIALS } from "@/data/careplusData";

export default function TestimonialsSection() {
  return (
    <section className="py-section bg-light-surface-container-low border-t border-light-outline-variant/40">
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            What Our Patients Say
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Real experiences from patients who booked their care through
            CarePlus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              role={testimonial.role}
              rating={testimonial.rating}
              quote={testimonial.quote}
              avatar={testimonial.avatar}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
