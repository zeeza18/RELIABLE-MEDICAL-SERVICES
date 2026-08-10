// Baseline business content scraped from reliablemedicalhomehealth.com on 2026-08-10.
// TODO: replace with the client's finalized copy — do not treat this as final.
// Every component should read from here rather than hardcoding NAP/service facts,
// so there is exactly one source of truth for schema + on-page content consistency.

export const business = {
  legalName: "Reliable Medical Services, Inc.",
  shortName: "Reliable Medical Services",
  tagline: "In the comfort of home, health care finds its heart.",
  description:
    "Reliable Medical Services provides compassionate, professional home healthcare for seniors and individuals with ongoing medical needs throughout the Chicagoland area.",
  phone: "773-938-3048",
  phoneHref: "tel:+17739383048",
  email: "Rmshomehealth@gmail.com",
  address: {
    street: "2500 S Highland Ave, STE 102",
    city: "Lombard",
    state: "IL",
    zip: "60148-5381",
  },
  hours: [{ days: "Monday–Friday", hours: "9:00 AM–5:00 PM" }],
  accreditation: ["Joint Commission Accredited"],
  // TODO: confirm NPI number and Medicare certification number for schema + trust badges.
  npi: null as string | null,
  medicareCertificationNumber: null as string | null,
} as const;

export const serviceAreaCounties = [
  "Boone",
  "Cook",
  "DeKalb",
  "DuPage",
  "Kane",
  "Kendall",
  "Lake",
  "McHenry",
  "Will",
  "Winnebago",
] as const;

export type ServiceAreaRegion = "Chicagoland" | "Northern Illinois";
export const serviceAreaRegion: ServiceAreaRegion = "Chicagoland";

export interface Service {
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  highlights: string[];
}

export const services: Service[] = [
  {
    slug: "skilled-nursing",
    name: "Skilled Nursing",
    shortDescription:
      "Registered nurses managing wound care, medications, and health monitoring at home.",
    longDescription:
      "Our skilled nurses provide hands-on medical care in your home, including wound management, medication administration, and ongoing health monitoring — the same clinical care you'd expect in a facility, without leaving home.",
    highlights: ["Wound management", "Medication administration", "Health monitoring"],
  },
  {
    slug: "physical-therapy",
    name: "Physical Therapy",
    shortDescription:
      "Licensed physical therapists rebuilding strength, balance, and mobility.",
    longDescription:
      "Our physical therapists help patients regain strength and independence through balance training, targeted strength exercises, and modalities like ultrasound therapy — all tailored to your home environment.",
    highlights: ["Balance training", "Strength exercises", "Ultrasound therapy"],
  },
  {
    slug: "occupational-therapy",
    name: "Occupational Therapy",
    shortDescription:
      "Specialized therapy focused on comfortable, independent daily living at home.",
    longDescription:
      "Occupational therapy helps patients adapt to daily tasks safely and confidently — from dressing and bathing to home-safety modifications — so they can keep living independently at home.",
    highlights: ["Daily-living skills", "Home safety adaptation", "Independence-focused plans"],
  },
  {
    slug: "speech-therapy",
    name: "Speech Therapy",
    shortDescription:
      "Speech-language pathologists improving communication and swallowing safety.",
    longDescription:
      "Our speech therapists work with patients on communication, cognition, and swallowing difficulties, helping restore confidence in daily conversation and mealtime safety.",
    highlights: ["Communication improvement", "Swallowing safety", "Cognitive support"],
  },
  {
    slug: "home-health-aide",
    name: "Home Health Aide",
    shortDescription:
      "Personal care support delivered with dignity and respect.",
    longDescription:
      "Our home health aides assist with bathing, dressing, mobility, and daily personal care — providing consistent, respectful support that helps patients maintain dignity at home.",
    highlights: ["Personal care assistance", "Mobility support", "Dignity-centered care"],
  },
  {
    slug: "medical-social-worker",
    name: "Medical Social Worker",
    shortDescription:
      "Connecting patients and families to resources and healthcare navigation.",
    longDescription:
      "Our medical social workers help patients and families navigate the healthcare system, connect with community resources, and work through the emotional challenges of managing ongoing medical needs.",
    highlights: ["Resource connection", "Counseling support", "Healthcare navigation"],
  },
];

export interface InsurancePartner {
  name: string;
}

export const insurancePartners: InsurancePartner[] = [
  { name: "Traditional Medicare" },
  { name: "BlueCross BlueShield" },
  { name: "Molina Healthcare" },
  { name: "Meridian" },
  { name: "WellCare IL" },
  { name: "Ambetter" },
  { name: "United Healthcare" },
];

export interface Condition {
  name: string;
  description: string;
}

// TODO: this list was not captured from the live site scrape — confirm the client's
// actual "Conditions We Treat" list and replace. Kept to conditions genuinely suited
// to skilled home health (CMS home-health-eligible categories) so it stays defensible
// until confirmed.
export const conditions: Condition[] = [
  {
    name: "Post-surgical recovery",
    description: "Skilled nursing and therapy support after hospitalization or surgery.",
  },
  {
    name: "Congestive heart failure",
    description: "Monitoring, medication management, and symptom tracking at home.",
  },
  {
    name: "COPD & respiratory conditions",
    description: "Breathing support, education, and early symptom intervention.",
  },
  {
    name: "Diabetes management",
    description: "Blood sugar monitoring, medication administration, and wound care.",
  },
  {
    name: "Stroke recovery",
    description: "Physical, occupational, and speech therapy to rebuild function.",
  },
  {
    name: "Wound care",
    description: "Skilled nursing for chronic or surgical wound management.",
  },
  {
    name: "Parkinson's disease",
    description: "Mobility, balance, and daily-living support tailored to progression.",
  },
  {
    name: "Fall risk & mobility limitations",
    description: "Balance training and home-safety evaluation to reduce fall risk.",
  },
];

// Ordered by what a visitor actually needs to know first, not alphabetically:
// Services (most arrive via a service-specific search) → Coverage Area and Insurance
// (the two hard qualifying questions) → Conditions (supporting/informational) →
// About (trust-building, but secondary to task completion) → Contact (phone + booking
// CTA are already persistent in the header, so this is a fallback link).
export const primaryNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Coverage Area", href: "/coverage-area" },
  { label: "Insurance Accepted", href: "/insurance" },
  { label: "Conditions We Treat", href: "/conditions" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const primaryCta = { label: "Request a Consultation", href: "/contact" } as const;
