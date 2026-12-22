"use client";

import Link from "next/link";
import { Card } from "@heroui/react";

export default function SpecialtyCard({
  name,
  doctorCount,
  icon: IconComponent,
  href = "#doctors",
  onSelect,
}) {
  return (
    <Link
      href={href}
      onClick={() => {
        if (onSelect) onSelect(name);
      }}
      className="group block h-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
    >
      <Card className="h-full bg-light-surface-container-lowest rounded-lg p-gutter-lg shadow-sm border border-light-outline-variant/60 group-hover:shadow-md group-hover:border-light-primary/40 transition-all duration-state-change ease-state-change flex flex-col gap-gutter-md">
        <div className="w-12 h-12 rounded-md bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
          <IconComponent className="w-6 h-6" aria-hidden="true" />
        </div>
        <Card.Content className="flex flex-col gap-1 p-0">
          <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">
            {name}
          </h3>
          <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            {doctorCount}
          </p>
        </Card.Content>
      </Card>
    </Link>
  );
}
