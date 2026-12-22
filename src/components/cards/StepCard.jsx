"use client";

import { Card } from "@heroui/react";

export default function StepCard({
  stepNumber,
  title,
  description,
  icon: IconComponent,
  iconBgClass = "bg-light-primary text-light-on-primary",
}) {
  return (
    <Card className="relative h-full flex flex-col gap-gutter-md bg-light-surface-container-lowest rounded-lg p-gutter-lg shadow-sm border border-light-outline-variant/60">
      <div
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-sm shrink-0 ${iconBgClass}`}
      >
        <IconComponent className="w-6 h-6" aria-hidden="true" />
      </div>
      <Card.Content className="flex flex-col gap-1.5 p-0">
        <span className="font-label text-label-sm text-light-secondary">
          {stepNumber}
        </span>
        <h3 className="font-headline text-title-lg text-light-on-surface">
          {title}
        </h3>
        <p className="font-body text-body-md text-light-on-surface-variant">
          {description}
        </p>
      </Card.Content>
    </Card>
  );
}
