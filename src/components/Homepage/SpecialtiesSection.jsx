"use client";

import Link from "next/link";
import { ArrowRight } from "@gravity-ui/icons";
import SpecialtyCard from "@/components/cards/SpecialtyCard";
import { SPECIALTIES } from "@/data/careplusData";

export default function SpecialtiesSection({ onSelectSpecialty }) {
  return (
    <section
      id="specialties"
      className="py-section bg-light-surface-container-low border-y border-light-outline-variant/40"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Browse by Specialty
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Connect with board-certified specialists across primary and
              advanced care departments.
            </p>
          </div>
          <Link
            href="#doctors"
            onClick={() => {
              if (onSelectSpecialty) onSelectSpecialty("");
            }}
            className="font-label text-label-lg text-light-primary hover:text-light-primary-container inline-flex items-center gap-1.5 shrink-0 transition-colors duration-state-change"
          >
            <span>View all specialists</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-lg items-stretch">
          {SPECIALTIES.map((specialty) => (
            <SpecialtyCard
              key={specialty.id}
              name={specialty.name}
              doctorCount={specialty.doctorCount}
              icon={specialty.icon}
              href="#doctors"
              onSelect={onSelectSpecialty}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
