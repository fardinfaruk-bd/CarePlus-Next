"use client";

import { Card } from "@heroui/react";
import { SealCheck } from "@gravity-ui/icons";

export default function TrustBadgeCard({
  ratingText = "4.9 / 5.0 Rating",
  subtitle = "Verified patient satisfaction",
  icon: IconComponent = SealCheck,
  className = "",
}) {
  return (
    <Card
      className={`bg-light-surface-container-lowest rounded-lg p-gutter-md shadow-lg border border-light-outline-variant/60 flex flex-row items-center gap-gutter-md max-w-xs ${className}`}
    >
      <div className="w-11 h-11 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
        <IconComponent className="w-5 h-5" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="font-headline text-title-md text-light-on-surface tabular-nums">
          {ratingText}
        </p>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          {subtitle}
        </p>
      </div>
    </Card>
  );
}
