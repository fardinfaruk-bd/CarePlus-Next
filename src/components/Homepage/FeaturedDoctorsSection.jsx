"use client";

import { Button } from "@heroui/react";
import DoctorCard from "@/components/cards/DoctorCard";
import { FEATURED_DOCTORS } from "@/data/careplusData";

export default function FeaturedDoctorsSection({
  
}) {
  const doctors = FEATURED_DOCTORS;


  return (
    <section
      id="doctors"
      className="py-section lg:py-section-lg bg-light-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Featured Doctors
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Top-rated specialists with verified credentials and transparent
              consultation fees.
            </p>
          </div>
        </div>

        {doctors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {doctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
              />
            ))}
          </div>
        ) : (
          <div className="bg-light-surface-container-lowest rounded-lg p-gutter-xl border border-light-outline-variant/60 text-center flex flex-col items-center gap-gutter-md">
            <p className="font-headline text-title-lg text-light-on-surface">
              No doctors matched your search
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Try searching for another specialty such as Cardiology, Pediatrics,
              or Dentistry, or clear your filters to browse all featured doctors.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
