"use client";

import { Button, Card } from "@heroui/react";
import { StarFill } from "@gravity-ui/icons";

export default function DoctorCard({
  doctor,
  onViewProfile,
}) {
  const { name, specialty, credentials, rating, reviews, fee, image } = doctor;

  return (
    <Card className="h-full bg-light-surface-container-lowest rounded-lg p-gutter-lg shadow-md border border-light-outline-variant/60 flex flex-col justify-between gap-gutter-md">
      <Card.Header className="flex flex-row items-start gap-gutter-md p-0">
        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-md object-cover shrink-0 border border-light-outline-variant/40"
        />
        <div className="flex flex-col gap-0.5 min-w-0">
          <Card.Title className="font-headline text-title-lg text-light-on-surface">
            {name}
          </Card.Title>
          <p className="font-label text-label-md text-light-secondary">
            {specialty}
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {credentials}
          </p>
        </div>
      </Card.Header>

      <Card.Content className="flex flex-row items-center justify-between pt-gutter-md px-0 pb-0 border-t border-light-outline-variant/50">
        <div className="flex items-center gap-1.5">
          <StarFill
            className="w-4 h-4 text-light-primary shrink-0"
            aria-hidden="true"
          />
          <span className="font-label text-label-md text-light-on-surface tabular-nums">
            {rating} ({reviews} reviews)
          </span>
        </div>
        <div className="text-right">
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Fee:{" "}
          </span>
          <span className="font-mono text-mono-md text-light-primary tabular-nums">
            {fee}
          </span>
        </div>
      </Card.Content>

      <Card.Footer className="p-0">
        <Button
          type="button"
          variant="outline"
          onPress={() => {
            if (onViewProfile) onViewProfile(doctor);
          }}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 h-auto rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change cursor-pointer"
        >
          View Profile
        </Button>
      </Card.Footer>
    </Card>
  );
}
