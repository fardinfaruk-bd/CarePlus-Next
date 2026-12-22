"use client";

import { Card } from "@heroui/react";
import { FaShieldHeart } from "react-icons/fa6";

export default function ClinicalTrustCard({
  badge = "Clinical Trust Standard",
  metric = "98.4% On-Time Consultations",
  description = "Every clinic on CarePlus maintains verified licensing, transparent pricing, and HIPAA-compliant patient records.",
  icon: IconComponent = FaShieldHeart,
  className = "",
}) {
  return (
    <Card
      className={`bg-light-primary text-light-on-primary rounded-xl p-gutter-xl shadow-md border-0 flex flex-col gap-gutter-md ${className}`}
    >
      <div className="flex items-center gap-gutter-sm">
        <IconComponent className="w-6 h-6 shrink-0" aria-hidden="true" />
        <span className="font-label text-label-md">{badge}</span>
      </div>
      <p className="font-headline text-headline-md tabular-nums">{metric}</p>
      <p className="font-body text-body-md text-light-on-primary/90">
        {description}
      </p>
    </Card>
  );
}
