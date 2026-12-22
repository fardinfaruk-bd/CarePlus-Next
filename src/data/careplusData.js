import {
  Bell,
  Calendar,
  CircleCheck,
  Envelope,
  Handset,
  LayoutCellsLarge,
  Lock,
  MapPin,
  PersonMagnifier,
  Persons,
  ShieldCheck,
} from "@gravity-ui/icons";
import {
  FaBone,
  FaBrain,
  FaChild,
  FaHandDots,
  FaHeartPulse,
  FaInstagram,
  FaLinkedinIn,
  FaNotesMedical,
  FaPersonPregnant,
  FaTooth,
  FaUserDoctor,
  FaXTwitter,
} from "react-icons/fa6";

export const NAV_LINKS = [
  { label: "Home", href: "/", isActive: true },
  { label: "Find Doctors", href: "/doctors", isActive: false },
  { label: "Specialties", href: "/specialties", isActive: false },
  { label: "About Us", href: "/about", isActive: false },
  { label: "Contact", href: "/contact", isActive: false },
];

export const HERO_IMAGE = {
  src: "https://i.ibb.co.com/ymXFB7N6/unnamed.jpg",
  alt: "CarePlus physician consulting warmly with a patient in a bright modern clinic",
};

export const TRUST_INDICATORS = [
  {
    id: "doctors",
    label: "500+ Doctors",
    icon: FaNotesMedical,
    badgeClass: "bg-light-surface-container text-light-primary",
  },
  {
    id: "patients",
    label: "10K+ Patients",
    icon: Persons,
    badgeClass: "bg-light-secondary-container text-light-on-secondary-container",
  },
  {
    id: "specialties",
    label: "50+ Specialties",
    icon: LayoutCellsLarge,
    badgeClass: "bg-light-tertiary-container text-light-on-tertiary-container",
  },
];

export const SPECIALTIES = [
  {
    id: "cardiology",
    name: "Cardiology",
    doctorCount: "64 Doctors",
    icon: FaHeartPulse,
  },
  {
    id: "dermatology",
    name: "Dermatology",
    doctorCount: "48 Doctors",
    icon: FaHandDots,
  },
  {
    id: "neurology",
    name: "Neurology",
    doctorCount: "38 Doctors",
    icon: FaBrain,
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    doctorCount: "72 Doctors",
    icon: FaChild,
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    doctorCount: "54 Doctors",
    icon: FaBone,
  },
  {
    id: "dentistry",
    name: "Dentistry",
    doctorCount: "68 Doctors",
    icon: FaTooth,
  },
  {
    id: "general-medicine",
    name: "General Medicine",
    doctorCount: "96 Doctors",
    icon: FaUserDoctor,
  },
  {
    id: "gynecology",
    name: "Gynecology",
    doctorCount: "42 Doctors",
    icon: FaPersonPregnant,
  },
];

export const FEATURED_DOCTORS = [
  {
    id: "elena-rostova",
    name: "Dr. Elena Rostova",
    specialty: "Cardiology",
    credentials: "MD, FACC · 14 yrs exp",
    rating: "4.9",
    reviews: 142,
    fee: "$120",
    location: "Boston, MA",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrATaMSOCLVsIZ6IoH5PVD-93anNxzExG7VFVQzfRkC0X2hj7vjMLLElUKSwkPOjQ2jDY7UjkbkH9fPIMi-QVXi3LqlRybvQ_LmDh7zRRCO8h1UwlR8oXjWHMzB1kB_8MGF0sSM6JbJyEkBtWLboFCe5o4BXtd78x2vpF-d63_PTpyMQabV17-yJQBJtSVqUwc4PTFuGqjClnOqTnFmj4O67CMkiywJ015BaYFISCntSoL4",
  },
  {
    id: "marcus-vance",
    name: "Dr. Marcus Vance",
    specialty: "Dermatology",
    credentials: "MD, FAAD · 11 yrs exp",
    rating: "4.8",
    reviews: 98,
    fee: "$95",
    location: "Cambridge, MA",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCZkD9dX8Ab1zEMCVpmeTR6iT884BC-KkVwjhq7rk9rM_vbPv5dW6T3qvZzu-SonK2_tbFQGTGLtRP6oKwpEv3Ue_Col6ap6AFcHSMZfK7iFrluxPHB3MgsLbVNAyACyOT9PEHRFoR6gDI2S_9ffu_bTL5MCIdooy7SAYHXZR0-hA-G0WOiMHkrpuqyT6AgcyWJwAPpHXm4eJ5G3gxPjEwKR606nollD8hYXWhZlG-z1wg",
  },
  {
    id: "priya-nair",
    name: "Dr. Priya Nair",
    specialty: "Pediatrics",
    credentials: "MD, FAAP · 9 yrs exp",
    rating: "5.0",
    reviews: 214,
    fee: "$85",
    location: "Boston, MA",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrA8GsbWUF4HZu2Cy7F7fnmmKiPgWFQ76Fd3koZk08wprOYKdElolnbXkhRMb7bdvuIU_pb4ipqPKXpsPKHfpafRHJMKE7ymV9kD90FpDK9jLg1HSyu2az95mc2UMTvyPvVaKxJ2lXPNhdEWBDpT3Rv1TnJjBwiXnE8B3piqZo2DBjkAPb9xftqjlo6LifkGY8GBpNogXifTd51NEAS_Tm_Ntf0wjcNwFQIpzvDhTe9lDHc",
  },
  {
    id: "julian-brooks",
    name: "Dr. Julian Brooks",
    specialty: "Orthopedics",
    credentials: "MD, FAAOS · 16 yrs exp",
    rating: "4.9",
    reviews: 176,
    fee: "$140",
    location: "Brookline, MA",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDMBWgfllZ05bXufAWhOENuSw-NaFUqxrrLGsWg7kdtMqfB_LJnr89RLK0mV5PTkDY0HaVR9HxNuaIcBGrvrp9MDdSoGJUWl-m2_l61EPUxKWOob4TW_GDVRzYfQ0TLkKiukjCrsw2HIbxGG-WDjzIPdbDYuuV9IVZedMo-3BpNYv4nQFPRCqSUipxda_RGCD9-U5MlMgx3xBGNatGwE3JGqZmApvQbD1xE0k5Y2uFCAvs",
  },
  {
    id: "hannah-chen",
    name: "Dr. Hannah Chen",
    specialty: "Neurology",
    credentials: "MD, PhD · 12 yrs exp",
    rating: "4.9",
    reviews: 119,
    fee: "$135",
    location: "Boston, MA",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCHjwSAg_TGYk7dH9Z1gsDsXqkABS1G6_NKDLkOzGZdzYt0s_k8meOkGmU0GuZFGYEm4or77K4keCntjDiilaCs1645Mo53ryf9uxehMImcPyfZz9w_uXLlqzIif9CQOiMsnObXKUWOyHq8i-sDPuXglyP13dIrYQ5FMoPF-RKgUC7LYWPB3abPcloKdbfWRMm0mBKdClX-HX1_mELs9V6HMM2glSLWN8lKE1t48kniA54",
  },
  {
    id: "mateo-alvarez",
    name: "Dr. Mateo Alvarez",
    specialty: "Dentistry",
    credentials: "DDS, MS · 8 yrs exp",
    rating: "4.8",
    reviews: 163,
    fee: "$80",
    location: "Somerville, MA",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBvzDpzw9SYIjHrKb-yablCm_3OvW5PGVTQPrEcz2Qtv1LvF8TI3jJfGBQ-YPP1KLodTWQ8uGqamNNqksfxgpMT8ps-TKSNxCeBGGbVZMvqhhp_MjTUZuYj4uVUegrHLFNFGbv7cRtCMy1EZh_Prj74Y3kzzVhJmR98XQNo-JciTMK6To9w7qpoiZ44F-EGdzCrZb2VAzeIZUavmdM8xQMaK1i73znm_KV6KEz8hGtVgtk",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    id: "step-1",
    stepNumber: "Step 1",
    title: "Find Your Doctor",
    description:
      "Search by specialty, location, or physician name and compare verified patient reviews.",
    icon: PersonMagnifier,
    iconBgClass: "bg-light-primary text-light-on-primary",
  },
  {
    id: "step-2",
    stepNumber: "Step 2",
    title: "Choose Appointment Time",
    description:
      "Select an open in-person or video consultation slot that fits your daily schedule.",
    icon: Calendar,
    iconBgClass: "bg-light-secondary text-light-on-secondary",
  },
  {
    id: "step-3",
    stepNumber: "Step 3",
    title: "Confirm Your Booking",
    description:
      "Lock in your visit with instant confirmation and automated reminders before you arrive.",
    icon: CircleCheck,
    iconBgClass: "bg-light-tertiary text-light-on-tertiary",
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    id: "verified-doctors",
    title: "Verified Doctors",
    description:
      "Every physician passes board certification and license checks before listing.",
    icon: ShieldCheck,
    iconBgClass: "bg-light-secondary-container text-light-on-secondary-container",
  },
  {
    id: "easy-booking",
    title: "Easy Online Booking",
    description:
      "See real-time clinic availability and reserve or reschedule in seconds.",
    icon: Calendar,
    iconBgClass: "bg-light-surface-container text-light-primary",
  },
  {
    id: "secure-payments",
    title: "Secure Payments",
    description:
      "Encrypted checkout with upfront fee clarity and instant digital receipts.",
    icon: Lock,
    iconBgClass: "bg-light-tertiary-container text-light-on-tertiary-container",
  },
  {
    id: "appointment-reminders",
    title: "Appointment Reminders",
    description:
      "Timely SMS and email alerts so you never miss a consultation or follow-up.",
    icon: Bell,
    iconBgClass: "bg-light-secondary-container text-light-on-secondary-container",
  },
];

export const TESTIMONIALS = [
  {
    id: "claire-bennett",
    name: "Claire Bennett",
    role: "Cardiology Patient",
    rating: 5,
    quote:
      "I found a cardiologist near my office and booked a same-week visit in under three minutes. The reminder text before my appointment was super helpful.",
    avatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrAupf-qijktsJE9LWvEFBbhxekSUZ56ZvDs7gdmQ_zBkS-8BtSxfUoTdTG2muX2OYKnrkAZXVrHYDvwggrfI5BwgHBeCG7yGJp0eQI2DTFuo5ZYQO5f-BQ-x7LI8_ySD7vwxo07lpaXuzKuJPVR-Rbv6Y9L_8EkInbvY7d6BtaLDuMohB1It3N6KBSy3AVL5KfxI16y3U0SoB1tf-s9mbKscH_XydHCX2H1v_0_Bwr5OrY",
  },
  {
    id: "david-morales",
    name: "David Morales",
    role: "Orthopedics Patient",
    rating: 5,
    quote:
      "Seeing the exact consultation fee and verified reviews upfront removed all the guesswork. Dr. Brooks was punctual and thorough.",
    avatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrCOdU5mwHkLhyNRVyXRyd4c32buvKVULJIpmW0m0zKMB6GilfSvAIf8MhDS4Wvkf-Br-pdtEgY_3iy3MG8PRzv3EoIwaQ2p8WlluSpPCNVYNthrAU0JhAsSWEK6XWAN4TuTc2UOWQzP-4kkA3xBVfATcxjcGyuOCndZOtLtZjSpz86rurRwHf3db2lpE5RBzvLFXzv_MFubKEpqkkmRCY8hTflXsnwvZwBwPekdqNMYIpbT",
  },
  {
    id: "margaret-lin",
    name: "Margaret Lin",
    role: "Neurology Patient",
    rating: 5,
    quote:
      "Rescheduling my follow-up took one click, and the clinic already had my booking details ready when I walked in.",
    avatar:
      "https://lh3.googleusercontent.com/aida/ALJJyrChfmYMO1fKfFsCiP5yq5HZykIOz3S8BbDPKhiStUYw7ZtW3bhtfAq9y8HaJk5YLFk2xaVhNpERHc5FtMHBosTPkYxUxVSShMi4vSbkxTtUfYQEgpvdxf_bwskZU6T4I5x3ZGQpO5jfdUHL4ZgVFZyTVw72fHoQnhC5vHitDZ5oigeYSAlMPT9rWqGsHzFxy228zLPcUlps7Lw0VCNO78mesDsgSjHe-XdIbCKCqNA3Vg4",
  },
];

export const SOCIAL_LINKS = [
  { id: "x", label: "CarePlus on X", href: "#contact", icon: FaXTwitter },
  {
    id: "linkedin",
    label: "CarePlus on LinkedIn",
    href: "#contact",
    icon: FaLinkedinIn,
  },
  {
    id: "instagram",
    label: "CarePlus on Instagram",
    href: "#contact",
    icon: FaInstagram,
  },
];

export const FOOTER_PLATFORM_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Find Doctors", href: "#doctors" },
  { label: "Specialties", href: "#specialties" },
  { label: "About Us", href: "#about" },
];

export const FOOTER_SUPPORT_LINKS = [
  { label: "Help Center", href: "#contact" },
  { label: "Insurance Coverage", href: "#contact" },
  { label: "Privacy Policy", href: "#contact" },
  { label: "Terms of Service", href: "#contact" },
];

export const CONTACT_INFO = [
  {
    id: "email",
    label: "support@careplushealth.org",
    icon: Envelope,
    isTabular: false,
    alignTop: false,
  },
  {
    id: "phone",
    label: "+1 (800) 555-0194",
    icon: Handset,
    isTabular: true,
    alignTop: false,
  },
  {
    id: "address",
    label: "420 Meridian Ave, Suite 300, Boston, MA",
    icon: MapPin,
    isTabular: false,
    alignTop: true,
  },
];
