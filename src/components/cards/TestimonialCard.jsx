"use client";

import { Card } from "@heroui/react";
import { StarFill } from "@gravity-ui/icons";

export default function TestimonialCard({
  name,
  role,
  quote,
  avatar,
  rating = 5,
}) {
  const stars = Array.from({ length: rating }, (_, index) => index);

  return (
    <Card className="h-full bg-light-surface-container-lowest rounded-lg p-gutter-lg shadow-md border border-light-outline-variant/60 flex flex-col justify-between gap-gutter-lg">
      <Card.Content className="flex flex-col gap-gutter-md p-0">
        <div
          className="flex items-center gap-0.5 text-light-primary"
          aria-label={`${rating} out of 5 stars`}
        >
          {stars.map((starIndex) => (
            <StarFill
              key={starIndex}
              className="w-4 h-4 shrink-0"
              aria-hidden="true"
            />
          ))}
        </div>
        <p className="font-body text-body-md text-light-on-surface text-pretty">
          &ldquo;{quote}&rdquo;
        </p>
      </Card.Content>

      <Card.Footer className="flex flex-row items-center gap-gutter-sm pt-gutter-md px-0 pb-0 border-t border-light-outline-variant/50">
        <img
          src={avatar}
          alt={name}
          className="w-11 h-11 rounded-full object-cover shrink-0"
        />
        <div>
          <p className="font-headline text-title-md text-light-on-surface">
            {name}
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {role}
          </p>
        </div>
      </Card.Footer>
    </Card>
  );
}
