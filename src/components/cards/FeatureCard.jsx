"use client";

import { Card } from "@heroui/react";

export default function FeatureCard({
  title,
  description,
  icon: IconComponent,
  iconBgClass = "bg-light-secondary-container text-light-on-secondary-container",
}) {
  return (
    <Card className="h-full bg-light-surface-container-lowest rounded-lg p-gutter-lg shadow-md border border-light-outline-variant/60 flex flex-col gap-gutter-md">
      <div
        className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${iconBgClass}`}
      >
        <IconComponent className="w-5 h-5" aria-hidden="true" />
      </div>
      <Card.Content className="flex flex-col gap-1 p-0">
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
