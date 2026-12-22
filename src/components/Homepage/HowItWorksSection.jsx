"use client";

import StepCard from "@/components/cards/StepCard";
import { HOW_IT_WORKS_STEPS } from "@/data/careplusData";

export default function HowItWorksSection() {
  return (
    <section className="py-section bg-light-surface-container-low border-y border-light-outline-variant/40">
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            How It Works
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Book your next medical visit in three straightforward steps.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
          {/* Connector Line (Desktop) */}
          <div
            className="hidden md:block absolute top-7 left-12 right-12 h-0.5 bg-light-outline-variant"
            aria-hidden="true"
          />

          {HOW_IT_WORKS_STEPS.map((step) => (
            <StepCard
              key={step.id}
              stepNumber={step.stepNumber}
              title={step.title}
              description={step.description}
              icon={step.icon}
              iconBgClass={step.iconBgClass}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
