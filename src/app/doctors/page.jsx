"use client";

import { useMemo, useState } from "react";

import {
  Button,
  Checkbox,
  InputGroup,
  Label,
  Pagination,
  Radio,
  RadioGroup,
  TextField,
} from "@heroui/react";

import {
  FaMapMarkerAlt,
  FaSearch,
  FaStethoscope,
  FaSlidersH,
} from "react-icons/fa";

import DoctorCard from "@/components/cards/DoctorCard";
import { FEATURED_DOCTORS } from "@/data/careplusData";

const SPECIALTIES = [
  "All Specialties",
  "Cardiology",
  "Dermatology",
  "Pediatrics",
  "Orthopedics",
  "Neurology",
  "Dentistry",
];


const FEE_FILTERS = [
  { value: "any", label: "Any Fee" },
  { value: "under-100", label: "Under $100" },
  { value: "100-plus", label: "$100 or more" },
];

const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "rating", label: "Highest Rated" },
  { value: "fee-low", label: "Fee: Low to High" },
  { value: "fee-high", label: "Fee: High to Low" },
  { value: "experience", label: "Most Experienced" },
];

const IMAGE_BY_ID = Object.fromEntries(
  FEATURED_DOCTORS.map((doc) => [doc.id, doc.image])
);

const INITIAL_DOCTORS = [
  {
    id: "elena-rostova",
    name: "Dr. Elena Rostova",
    verified: true,
    specialty: "Cardiology",
    credentials: "MD, FACC",
    experienceYears: 14,
    clinic: "Boston Heart Institute",
    distanceMiles: 1.2,
    nextSlot: "Today, 2:30 PM",
    availableToday: true,
    consultationModes: ["in-clinic", "video"],
    rating: 4.9,
    reviewCount: 142,
    fee: 120,
    image: IMAGE_BY_ID["elena-rostova"],
  },
  {
    id: "marcus-vance",
    name: "Dr. Marcus Vance",
    verified: true,
    specialty: "Dermatology",
    credentials: "MD, FAAD",
    experienceYears: 11,
    clinic: "Back Bay Skin Clinic",
    distanceMiles: 0.8,
    nextSlot: "Today, 4:15 PM",
    availableToday: true,
    consultationModes: ["in-clinic", "video"],
    rating: 4.8,
    reviewCount: 98,
    fee: 95,
    image: IMAGE_BY_ID["marcus-vance"],
  },
  {
    id: "priya-nair",
    name: "Dr. Priya Nair",
    verified: true,
    specialty: "Pediatrics",
    credentials: "MD, FAAP",
    experienceYears: 9,
    clinic: "Beacon Family Pediatrics",
    distanceMiles: 2.1,
    nextSlot: "Today, 3:00 PM",
    availableToday: true,
    consultationModes: ["in-clinic"],
    rating: 5.0,
    reviewCount: 214,
    fee: 85,
    image: IMAGE_BY_ID["priya-nair"],
  },
  {
    id: "julian-brooks",
    name: "Dr. Julian Brooks",
    verified: true,
    specialty: "Orthopedics",
    credentials: "MD, FAAOS",
    experienceYears: 16,
    clinic: "New England Spine & Joint",
    distanceMiles: 3.4,
    nextSlot: "Tomorrow, 10:00 AM",
    availableToday: false,
    consultationModes: ["in-clinic", "video"],
    rating: 4.9,
    reviewCount: 176,
    fee: 140,
    image: IMAGE_BY_ID["julian-brooks"],
  },
  {
    id: "hannah-chen",
    name: "Dr. Hannah Chen",
    verified: true,
    specialty: "Neurology",
    credentials: "MD, PhD",
    experienceYears: 12,
    clinic: "Telehealth & Cambridge Clinic",
    distanceMiles: 2.7,
    nextSlot: "Tomorrow, 1:45 PM",
    availableToday: false,
    consultationModes: ["video"],
    rating: 4.9,
    reviewCount: 119,
    fee: 135,
    image: IMAGE_BY_ID["hannah-chen"],
  },
  {
    id: "mateo-alvarez",
    name: "Dr. Mateo Alvarez",
    verified: true,
    specialty: "Dentistry",
    credentials: "DDS, MS",
    experienceYears: 8,
    clinic: "South End Dental Care",
    distanceMiles: 1.5,
    nextSlot: "Today, 5:00 PM",
    availableToday: true,
    consultationModes: ["in-clinic"],
    rating: 4.8,
    reviewCount: 163,
    fee: 80,
    image: IMAGE_BY_ID["mateo-alvarez"],
  },
];

const PAGE_SIZE = 6;

export default function DoctorsPage() {
  const [queryInput, setQueryInput] = useState("");
  const [locationInput, setLocationInput] = useState("");

  const [appliedSearch, setAppliedSearch] = useState({
    query: "",
    location: "",
  });

  const [specialty, setSpecialty] = useState("All Specialties");
  const [consultationType, setConsultationType] = useState("all");
  const [availableToday, setAvailableToday] = useState(false);
  const [feeFilter, setFeeFilter] = useState("any");
  const [sortBy, setSortBy] = useState("recommended");
  const [page, setPage] = useState(1);

  const handleSearchSubmit = (e) => {
    e.preventDefault();

    setAppliedSearch({
      query: queryInput.trim().toLowerCase(),
      location: locationInput.trim().toLowerCase(),
    });

    setPage(1);
  };

  const handleClearFilters = () => {
    setSpecialty("All Specialties");
    setConsultationType("all");
    setAvailableToday(false);
    setFeeFilter("any");
    setSortBy("recommended");

    setQueryInput("");
    setLocationInput("");

    setAppliedSearch({
      query: "",
      location: "",
    });

    setPage(1);
  };

  const filteredDoctors = useMemo(() => {
    const list = INITIAL_DOCTORS.filter((doc) => {
      if (specialty !== "All Specialties" && doc.specialty !== specialty) {
        return false;
      }

      if (
        consultationType !== "all" &&
        !doc.consultationModes.includes(consultationType)
      ) {
        return false;
      }

      if (availableToday && !doc.availableToday) {
        return false;
      }

      if (feeFilter === "under-100" && doc.fee >= 100) {
        return false;
      }

      if (feeFilter === "100-plus" && doc.fee < 100) {
        return false;
      }

      if (appliedSearch.query) {
        const hay = [doc.name, doc.specialty, doc.credentials, doc.clinic]
          .join(" ")
          .toLowerCase();

        if (!hay.includes(appliedSearch.query)) {
          return false;
        }
      }

      if (appliedSearch.location) {
        const locHay = `${doc.clinic} boston ma cambridge`.toLowerCase();

        if (!locHay.includes(appliedSearch.location)) {
          return false;
        }
      }

      return true;
    });

    const sorted = [...list];

    if (sortBy === "rating") {
      sorted.sort(
        (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount
      );
    } else if (sortBy === "fee-low") {
      sorted.sort((a, b) => a.fee - b.fee);
    } else if (sortBy === "fee-high") {
      sorted.sort((a, b) => b.fee - a.fee);
    } else if (sortBy === "experience") {
      sorted.sort((a, b) => b.experienceYears - a.experienceYears);
    }

    return sorted;
  }, [
    specialty,
    consultationType,
    availableToday,
    feeFilter,
    appliedSearch,
    sortBy,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredDoctors.length / PAGE_SIZE)
  );

  const displayedDoctors = filteredDoctors.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <main className="min-h-screen bg-[#faf6f5] text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Find a Doctor
          </h1>

          <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
            Browse verified specialists and book an in-clinic or video
            consultation.
          </p>
        </header>

        {/* Search Section */}
        <div className="mb-8 rounded-2xl border border-[#f1e4e1] bg-white p-4 shadow-[0_8px_24px_rgba(74,14,18,0.06)] sm:p-5">
          <form
            onSubmit={handleSearchSubmit}
            className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_1fr_auto] md:items-end"
          >
            <TextField
              value={queryInput}
              onChange={setQueryInput}
              className="flex flex-col gap-1.5"
            >
              <Label className="text-xs font-medium text-slate-600">
                Doctor, Specialty, or Condition
              </Label>
              <InputGroup className="w-full rounded-md border border-slate-200 bg-[#f8f9fa] shadow-none transition-colors hover:border-slate-300 focus-within:border-[#5b1014] focus-within:ring-2 focus-within:ring-[#5b1014]/20">
                <InputGroup.Prefix className="pl-3 pr-2 text-slate-400">
                  <FaStethoscope className="text-sm" aria-hidden="true" />
                </InputGroup.Prefix>
                <InputGroup.Input
                  type="search"
                  placeholder="e.g. Cardiology, Dr. Rostova"
                  className="w-full bg-transparent py-2 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </InputGroup>
            </TextField>

            <TextField
              value={locationInput}
              onChange={setLocationInput}
              className="flex flex-col gap-1.5"
            >
              <Label className="text-xs font-medium text-slate-600">
                Location
              </Label>
              <InputGroup className="w-full rounded-md border border-slate-200 bg-[#f8f9fa] shadow-none transition-colors hover:border-slate-300 focus-within:border-[#5b1014] focus-within:ring-2 focus-within:ring-[#5b1014]/20">
                <InputGroup.Prefix className="pl-3 pr-2 text-slate-400">
                  <FaMapMarkerAlt className="text-sm" aria-hidden="true" />
                </InputGroup.Prefix>
                <InputGroup.Input
                  type="text"
                  placeholder="Boston, MA or zip code"
                  className="w-full bg-transparent py-2 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </InputGroup>
            </TextField>

            <Button
              type="submit"
              variant="primary"
              className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#5b1014] px-7 font-medium text-white hover:bg-[#470b0e]"
            >
              <FaSearch className="text-xs" aria-hidden="true" />
              <span>Search</span>
            </Button>
          </form>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
          {/* Filters Sidebar */}
          <aside className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <FaSlidersH className="text-sm text-slate-700" aria-hidden="true" />
                <span>Filters</span>
              </div>

              <button
                type="button"
                onClick={handleClearFilters}
                className="cursor-pointer text-xs font-medium text-slate-500 transition hover:text-[#5b1014]"
              >
                Clear all
              </button>
            </div>

            {/* Specialty */}
            <div className="border-t border-slate-100 py-4">
              <RadioGroup
                value={specialty}
                onChange={(val) => {
                  setSpecialty(val);
                  setPage(1);
                }}
                className="flex flex-col gap-2.5"
              >
                <Label className="mb-1 text-xs font-semibold text-slate-800">
                  Specialty
                </Label>
                {SPECIALTIES.map((item) => (
                  <Radio key={item} value={item} className="group">
                    <Radio.Content className="flex cursor-pointer items-center gap-2">
                      <Radio.Control className="rounded-full group-data-[selected]:border-[#5b1014] group-data-[selected]:bg-[#5b1014]">
                        <Radio.Indicator className="rounded-full before:rounded-full" />
                      </Radio.Control>
                      <Label className="text-xs text-slate-600">{item}</Label>
                    </Radio.Content>
                  </Radio>
                ))}
              </RadioGroup>
            </div>


            {/* Consultation Fee */}
            <div className="border-t border-slate-100 pt-4">
              <RadioGroup
                value={feeFilter}
                onChange={(val) => {
                  setFeeFilter(val);
                  setPage(1);
                }}
                className="flex flex-col gap-2.5"
              >
                <Label className="mb-1 text-xs font-semibold text-slate-800">
                  Consultation Fee
                </Label>
                {FEE_FILTERS.map((item) => (
                  <Radio key={item.value} value={item.value} className="group">
                    <Radio.Content className="flex cursor-pointer items-center gap-2">
                      <Radio.Control className="rounded-full group-data-[selected]:border-[#5b1014] group-data-[selected]:bg-[#5b1014]">
                        <Radio.Indicator className="rounded-full before:rounded-full" />
                      </Radio.Control>
                      <Label className="text-xs text-slate-600">
                        {item.label}
                      </Label>
                    </Radio.Content>
                  </Radio>
                ))}
              </RadioGroup>
            </div>
          </aside>

          {/* Doctors Section */}
          <section className="min-w-0">
            {/* Results Header */}
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-medium text-slate-800">
                Showing {displayedDoctors.length} of {filteredDoctors.length}{" "}
                doctors
              </p>

              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="doctor-sort"
                  className="text-xs text-slate-500"
                >
                  Sort by:
                </label>

                <select
                  id="doctor-sort"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setPage(1);
                  }}
                  className="h-9 w-44 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-800 outline-none transition focus:border-[#5b1014] focus:ring-1 focus:ring-[#5b1014]"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Doctor Cards */}
            {displayedDoctors.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {displayedDoctors.map((doctor) => (
                  <DoctorCard
                    key={doctor.id}
                    doctor={{
                      ...doctor,
                      credentials: `${doctor.credentials} · ${doctor.experienceYears} yrs exp`,
                      rating: doctor.rating.toFixed(1),
                      reviews: doctor.reviewCount,
                      fee: `$${doctor.fee}`,
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                <p className="text-sm font-semibold text-slate-900">
                  No doctors match your current filters
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Try clearing a filter or broadening your search terms.
                </p>

                <Button
                  size="sm"
                  variant="outline"
                  onPress={handleClearFilters}
                  className="mt-4 cursor-pointer"
                >
                  Clear all filters
                </Button>
              </div>
            )}

            {/* Pagination */}
            {filteredDoctors.length > 0 && totalPages > 1 && (
              <Pagination
                size="sm"
                aria-label="Doctors pagination"
                className="mt-8 flex items-center justify-between gap-2"
              >
                <Pagination.Content className="flex w-full items-center justify-between gap-2">
                  <Pagination.Item>
                    <Pagination.Previous
                      isDisabled={page <= 1}
                      onPress={() => setPage((prev) => Math.max(1, prev - 1))}
                      className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
                    >
                      &lt; Previous
                    </Pagination.Previous>
                  </Pagination.Item>

                  <div className="flex items-center gap-1.5">
                    {pageNumbers.map((num) => (
                      <Pagination.Item key={num}>
                        <Pagination.Link
                          isActive={num === page}
                          onPress={() => setPage(num)}
                          className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
                            num === page
                              ? "border-[#5b1014] bg-[#5b1014] font-semibold text-white"
                              : "border-slate-200 bg-white text-slate-700"
                          }`}
                        >
                          {num}
                        </Pagination.Link>
                      </Pagination.Item>
                    ))}
                  </div>

                  <Pagination.Item>
                    <Pagination.Next
                      isDisabled={page >= totalPages}
                      onPress={() =>
                        setPage((prev) => Math.min(totalPages, prev + 1))
                      }
                      className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
                    >
                      Next &gt;
                    </Pagination.Next>
                  </Pagination.Item>
                </Pagination.Content>
              </Pagination>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
