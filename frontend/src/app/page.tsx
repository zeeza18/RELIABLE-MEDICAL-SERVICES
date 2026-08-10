import Link from "next/link";
import {
  Stethoscope,
  Activity,
  HandHelping,
  MessagesSquare,
  HeartHandshake,
  Users,
  Phone,
  ShieldCheck,
  MapPin,
  ArrowRight,
  CalendarCheck,
  ClipboardList,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { DuotonePhoto } from "@/components/duotone-photo";
import { ServiceCard } from "@/components/service-card";
import {
  business,
  insurancePartners,
  primaryCta,
  serviceAreaCounties,
  serviceAreaRegion,
  services,
} from "@/content/site-data";

const serviceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "skilled-nursing": Stethoscope,
  "physical-therapy": Activity,
  "occupational-therapy": HandHelping,
  "speech-therapy": MessagesSquare,
  "home-health-aide": HeartHandshake,
  "medical-social-worker": Users,
};

// Pending photos — see prompt.txt for the exact prompts, save to the paths below and
// these will pick them up automatically.
const servicePhotos: Record<string, string> = {
  "skilled-nursing": "/images/services/skilled-nursing.png",
  "physical-therapy": "/images/services/physical-therapy.png",
  "occupational-therapy": "/images/services/occupational-therapy.png",
  "speech-therapy": "/images/services/speech-therapy.png",
  "home-health-aide": "/images/services/home-health-aide.png",
  "medical-social-worker": "/images/services/medical-social-worker.png",
};

const processSteps = [
  {
    icon: Phone,
    title: "Call or request a consultation",
    body: "Tell us about your loved one's needs. We'll walk you through eligibility and next steps — no obligation.",
  },
  {
    icon: ClipboardList,
    title: "We build a care plan",
    body: "A clinician reviews your physician's orders and designs a plan around the specific services you need.",
  },
  {
    icon: CalendarCheck,
    title: "Care begins at home",
    body: "Your care team starts visits on schedule, coordinating directly with your physician throughout.",
  },
];

const trustFacts = [
  { label: "Counties served", value: String(serviceAreaCounties.length) },
  { label: "Insurance plans accepted", value: `${insurancePartners.length}+` },
  { label: "Clinical service lines", value: String(services.length) },
  { label: "Accreditation", value: "Joint Commission" },
];

export default function Home() {
  return (
    <>
      {/* Hero — contained in the same max-w-7xl/px-4 sm:px-6 wrapper as the header
          and every other section, so both text and image align with the site's
          established margins instead of bleeding to the viewport edge. */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 50% at 85% 10%, color-mix(in oklch, var(--accent) 12%, transparent), transparent), radial-gradient(50% 40% at 5% 90%, color-mix(in oklch, var(--primary) 10%, transparent), transparent)",
          }}
          aria-hidden
        />
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 md:h-[min(640px,calc(100vh-6.5rem))] md:flex-row md:items-center md:gap-10 md:py-10 lg:gap-16">
          <Reveal onViewport={false} className="flex flex-col justify-center md:w-1/2">
            <Badge className="mb-5 w-fit bg-secondary text-secondary-foreground" variant="secondary">
              {business.accreditation[0]} · Serving {serviceAreaRegion}
            </Badge>
            <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              {business.tagline}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {business.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={primaryCta.href}
                className={cn(buttonVariants({ size: "lg" }), "bg-accent text-accent-foreground hover:bg-accent/90")}
              >
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a
                href={business.phoneHref}
                className="flex items-center justify-center gap-2 rounded-md border border-border px-5 py-3 text-base font-semibold text-foreground hover:bg-secondary sm:justify-start"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {business.phone}
              </a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Accepting Traditional Medicare and most major insurance plans.
            </p>
          </Reveal>

          {/* Photo collage — one large photo plus two smaller overlapping cards,
              all contained within the standard page margin (no edge bleed). Height is
              capped to the viewport on md+ (md:h-full on a bounded parent) rather than
              driven by aspect-ratio, so the hero always fits in one screen. */}
          <Reveal onViewport={false} delay={0.15} className="relative md:h-full md:w-1/2">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border bg-secondary md:aspect-auto md:h-full">
              <DuotonePhoto
                src="/images/hero-caregiver.png"
                alt="A home health caregiver checking a patient's blood pressure at home (illustrative image)"
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>

            {/* Secondary overlapping photo */}
            <div className="absolute -bottom-6 -left-6 hidden w-32 aspect-square overflow-hidden rounded-2xl border-4 border-background bg-secondary shadow-xl sm:block lg:-bottom-8 lg:-left-8 lg:w-40">
              <DuotonePhoto
                src="/images/hero-secondary.png"
                alt="A caregiver helping a patient walk safely at home (illustrative image)"
                sizes="160px"
              />
            </div>

            {/* Tertiary overlapping photo */}
            <div className="absolute -top-6 -right-4 hidden w-24 aspect-square overflow-hidden rounded-2xl border-4 border-background bg-secondary shadow-xl md:block lg:-top-8 lg:w-28">
              <DuotonePhoto
                src="/images/hero-tertiary.png"
                alt="A caregiver adjusting a blanket for a patient at home (illustrative image)"
                sizes="112px"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-b border-border bg-secondary/60">
        <StaggerGroup className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4">
          {trustFacts.map((fact) => (
            <StaggerItem key={fact.label} className="text-center md:text-left">
              <div className="font-heading text-2xl font-semibold text-primary">{fact.value}</div>
              <div className="text-xs text-muted-foreground">{fact.label}</div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Services — each card gets its own photo (see prompt.txt) plus a deliberately
          showy hover interaction (3D tilt, photo zoom, icon pop, colored glow). That
          level of hand-crafted interaction is what generic template sites never
          bother with, which does more to avoid the "AI template" look than swapping
          icons for photos alone would. */}
      <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal className="max-w-2xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Skilled care, delivered at home
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Every service is coordinated by licensed clinicians and built around your
            physician&apos;s orders — not a one-size-fits-all package.
          </p>
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = serviceIcons[service.slug] ?? Stethoscope;
            return (
              <StaggerItem key={service.slug}>
                <ServiceCard
                  href={`/services/${service.slug}`}
                  name={service.name}
                  shortDescription={service.shortDescription}
                  photoSrc={servicePhotos[service.slug]}
                  icon={<Icon className="h-6 w-6" aria-hidden />}
                />
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>

      {/* Process */}
      <section className="border-y border-border bg-secondary/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
          <Reveal>
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Getting started is simple
            </h2>
          </Reveal>
          <StaggerGroup className="mt-10 grid gap-8 md:grid-cols-3">
            {processSteps.map((step, i) => (
              <StaggerItem key={step.title} className="relative">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-heading font-semibold">
                    {i + 1}
                  </div>
                  <step.icon className="h-5 w-5 text-primary" aria-hidden />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Coverage area */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <Reveal>
            <div className="flex items-center gap-2 text-primary">
              <MapPin className="h-5 w-5" aria-hidden />
              <span className="text-sm font-semibold uppercase tracking-wide">Coverage area</span>
            </div>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Serving {serviceAreaCounties.length} counties across {serviceAreaRegion}
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              If you live in Northern Illinois, chances are we cover your area. Reach out
              and we&apos;ll confirm eligibility for your specific address.
            </p>
            <Link
              href="/coverage-area"
              className={cn(buttonVariants({ variant: "outline" }), "mt-6")}
            >
              View full coverage map
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-2">
            {serviceAreaCounties.map((county) => (
              <Badge key={county} variant="secondary" className="px-3 py-1.5 text-sm">
                {county} County
              </Badge>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Insurance */}
      <section className="border-y border-border bg-secondary/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
          <Reveal>
            <div className="flex items-center gap-2 text-primary">
              <ShieldCheck className="h-5 w-5" aria-hidden />
              <span className="text-sm font-semibold uppercase tracking-wide">Insurance accepted</span>
            </div>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              We work with your plan
            </h2>
          </Reveal>
          <StaggerGroup className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {insurancePartners.map((partner) => (
              <StaggerItem
                key={partner.name}
                className="flex h-16 items-center justify-center rounded-xl border border-border bg-card px-4 text-center text-sm font-medium text-card-foreground"
              >
                {partner.name}
              </StaggerItem>
            ))}
          </StaggerGroup>
          <Link
            href="/insurance"
            className={cn(buttonVariants({ variant: "outline" }), "mt-8")}
          >
            View insurance details
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal className="flex flex-col items-center gap-6 rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
          <h2 className="max-w-2xl font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s talk about the care your family needs
          </h2>
          <p className="max-w-xl text-primary-foreground/85">
            Request a consultation and a member of our care team will follow up within
            one business day.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={primaryCta.href}
              className={cn(buttonVariants({ size: "lg" }), "bg-accent text-accent-foreground hover:bg-accent/90")}
            >
              {primaryCta.label}
            </Link>
            <a
              href={business.phoneHref}
              className="flex items-center justify-center gap-2 rounded-md border border-primary-foreground/30 px-5 py-3 text-base font-semibold hover:bg-primary-foreground/10"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {business.phone}
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
