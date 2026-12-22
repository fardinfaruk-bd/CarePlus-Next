"use client";

import { useState } from "react";
import { Button, InputGroup, Label, TextField } from "@heroui/react";
import { Magnifier, MapPin, Stethoscope } from "@gravity-ui/icons";
import TrustBadgeCard from "@/components/cards/TrustBadgeCard";
import { HERO_IMAGE, TRUST_INDICATORS } from "@/data/careplusData";

export default function HeroSection({ onSearch }) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (onSearch) {
      onSearch({
        query: query.trim(),
        location: location.trim(),
      });
    }
    const doctorsSection = document.getElementById("doctors");
    if (doctorsSection) {
      doctorsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-section lg:py-section-lg bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Column: Copy, Search Bar, Trust Indicators */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Your Health, Our Priority.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Find trusted doctors and book your appointments effortlessly.
            </p>
          </div>

          {/* Prominent Doctor Search Component */}
          <form
            id="hero-search-form"
            onSubmit={handleSubmit}
            className="bg-light-surface-container-lowest rounded-xl p-gutter-md shadow-lg border border-light-outline-variant/60 grid grid-cols-1 md:grid-cols-12 gap-gutter-sm items-end"
          >
            {/* Doctor Name or Specialty */}
            <TextField
              value={query}
              onChange={setQuery}
              className="md:col-span-5 flex flex-col gap-1.5"
            >
              <Label className="font-label text-label-sm text-light-on-surface-variant">
                Doctor or Specialty
              </Label>
              <InputGroup className="w-full rounded-md bg-light-surface border border-light-outline-variant shadow-none focus-within:border-light-primary focus-within:ring-2 focus-within:ring-light-primary/20 transition-colors duration-state-change">
                <InputGroup.Prefix className="pl-3 pr-2 text-light-primary">
                  <Stethoscope className="w-5 h-5" aria-hidden="true" />
                </InputGroup.Prefix>
                <InputGroup.Input
                  id="search-query"
                  type="search"
                  placeholder="Doctor name or specialty"
                  className="w-full pr-3 py-2.5 bg-transparent text-light-on-surface placeholder:text-light-on-surface-variant/70 font-body text-body-md focus:outline-none"
                />
              </InputGroup>
            </TextField>

            {/* Location */}
            <TextField
              value={location}
              onChange={setLocation}
              className="md:col-span-4 flex flex-col gap-1.5"
            >
              <Label className="font-label text-label-sm text-light-on-surface-variant">
                Location
              </Label>
              <InputGroup className="w-full rounded-md bg-light-surface border border-light-outline-variant shadow-none focus-within:border-light-primary focus-within:ring-2 focus-within:ring-light-primary/20 transition-colors duration-state-change">
                <InputGroup.Prefix className="pl-3 pr-2 text-light-secondary">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </InputGroup.Prefix>
                <InputGroup.Input
                  id="search-location"
                  type="text"
                  placeholder="City or zip code"
                  className="w-full pr-3 py-2.5 bg-transparent text-light-on-surface placeholder:text-light-on-surface-variant/70 font-body text-body-md focus:outline-none"
                />
              </InputGroup>
            </TextField>

            {/* Search Button */}
            <div className="md:col-span-3">
              <Button
                type="submit"
                variant="primary"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 h-auto rounded-md bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <Magnifier className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Search</span>
              </Button>
            </div>
          </form>

          {/* Small Trust Indicators */}
          <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-xs">
            {TRUST_INDICATORS.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={item.id} className="contents">
                  {index > 0 && (
                    <div
                      className="hidden sm:block w-px h-6 bg-light-outline-variant"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex items-center gap-gutter-sm">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${item.badgeClass}`}
                    >
                      <IconComponent className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <p className="font-headline text-title-md text-light-on-surface tabular-nums">
                      {item.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Professional Healthcare Image + Floating Trust Card */}
        <div className="lg:col-span-5 relative">
          <div className="rounded-2xl overflow-hidden shadow-lg border border-light-outline-variant/60 bg-light-surface-container-low">
            <img
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              className="w-full aspect-[4/3] object-cover block"
            />
          </div>

          {/* Floating Reusable Trust Card */}
          <TrustBadgeCard
            ratingText="4.9 / 5.0 Rating"
            subtitle="Verified patient satisfaction"
            className="mt-gutter-md sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5"
          />
        </div>
      </div>
    </section>
  );
}
