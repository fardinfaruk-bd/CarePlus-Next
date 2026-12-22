"use client";

import ClinicalTrustCard from "@/components/cards/ClinicalTrustCard";
import FeatureCard from "@/components/cards/FeatureCard";
import { WHY_CHOOSE_FEATURES } from "@/data/careplusData";

export default function WhyChooseSection() {
  return (
    <section
      id="about"
      className="py-section lg:py-section-lg bg-light-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left: Editorial Intro + Visual Callout */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Why Choose CarePlus
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Healthcare booking built around clarity, privacy, and reliable
              access to trusted clinicians.
            </p>
          </div>

          <ClinicalTrustCard />
        </div>

        {/* Right: 2x2 Reusable Feature Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg items-stretch">
          {WHY_CHOOSE_FEATURES.map((feature) => (
            <FeatureCard
              key={feature.id}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              iconBgClass={feature.iconBgClass}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
