"use client";

import { Button } from "@heroui/react";
import DoctorCard from "@/components/cards/DoctorCard";
import { FEATURED_DOCTORS } from "@/data/careplusData";

export default function FeaturedDoctorsSection({
  searchFilters = { query: "", location: "" },
  onClearFilters,
  onViewProfile,
}) {
  const normalizedQuery = searchFilters.query.trim().toLowerCase();
  const normalizedLocation = searchFilters.location.trim().toLowerCase();
  const hasFilters = Boolean(normalizedQuery || normalizedLocation);

  const filteredDoctors = hasFilters
    ? FEATURED_DOCTORS.filter((doctor) => {
        const matchesQuery =
          !normalizedQuery ||
          doctor.name.toLowerCase().includes(normalizedQuery) ||
          doctor.specialty.toLowerCase().includes(normalizedQuery);
        const matchesLocation =
          !normalizedLocation ||
          doctor.location.toLowerCase().includes(normalizedLocation);
        return matchesQuery && matchesLocation;
      })
    : FEATURED_DOCTORS;

  const feedbackParts = [];
  if (searchFilters.query.trim()) {
    feedbackParts.push(`"${searchFilters.query.trim()}"`);
  }
  if (searchFilters.location.trim()) {
    feedbackParts.push(`near ${searchFilters.location.trim()}`);
  }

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

          {hasFilters && (
            <div className="flex items-center gap-gutter-sm">
              <p
                id="search-feedback"
                className="font-label text-label-md text-light-secondary"
              >
                Showing {filteredDoctors.length} match
                {filteredDoctors.length === 1 ? "" : "es"} for{" "}
                {feedbackParts.join(" ")}
              </p>
              {onClearFilters && (
                <Button
                  type="button"
                  variant="ghost"
                  onPress={onClearFilters}
                  className="px-3 py-1.5 h-auto rounded-md text-light-primary font-label text-label-sm hover:bg-light-surface-container-low cursor-pointer"
                >
                  Clear
                </Button>
              )}
            </div>
          )}
        </div>

        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onViewProfile={onViewProfile}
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
            {onClearFilters && (
              <Button
                type="button"
                variant="outline"
                onPress={onClearFilters}
                className="px-5 py-2.5 h-auto rounded-md border border-light-outline-variant text-light-primary font-label text-label-lg hover:bg-light-surface-container-low cursor-pointer"
              >
                Show All Doctors
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
