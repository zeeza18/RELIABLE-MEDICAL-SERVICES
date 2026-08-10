import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, HeartHandshake, MapPin, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/page-header";
import { business, primaryCta, serviceAreaCounties } from "@/content/site-data";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${business.shortName}, a ${business.accreditation[0].toLowerCase()} home health agency serving ${serviceAreaCounties.length} counties across Chicagoland.`,
};

const values = [
  {
    icon: HeartHandshake,
    title: "Dignity-first care",
    body: "Every visit is built around the patient's comfort and independence — not a rigid checklist.",
  },
  {
    icon: ShieldCheck,
    title: "Accredited & accountable",
    body: `${business.accreditation[0]}, with licensed clinicians coordinating directly with your physician.`,
  },
  {
    icon: MapPin,
    title: "Local, not a call center",
    body: `Based in Lombard, IL — serving ${serviceAreaCounties.length} counties across Chicagoland with local care teams.`,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Home health care built around your family"
        description={business.description}
      />

      <section className="relative overflow-hidden">
        <Image
          src="/images/about-texture.png"
          alt=""
          fill
          className="object-cover opacity-70"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-10 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title}>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <v.icon className="h-5 w-5" aria-hidden />
              </div>
              <h2 className="mt-4 font-heading text-lg font-semibold">{v.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>

        {/* TODO: replace with real founding story, leadership bios, and clinician
            credentials once supplied — this is a placeholder structure, not content
            to publish as-is. Fabricated bios are explicitly against project policy
            (see root CLAUDE.md). */}
        <div className="mt-16 rounded-2xl border border-dashed border-border bg-secondary/40 p-8 text-sm text-muted-foreground">
          <p className="font-semibold text-foreground">Leadership & staff bios go here.</p>
          <p className="mt-1">
            Real photos, names, and credentials of clinical leadership build far more
            trust than generic copy — send these over and we&apos;ll add them here.
          </p>
        </div>
        </div>
      </section>

      <section className="border-t border-border bg-primary py-16 text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center sm:px-6">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to talk about care options?
          </h2>
          <Link
            href={primaryCta.href}
            className={cn(buttonVariants({ size: "lg" }), "bg-accent text-accent-foreground hover:bg-accent/90")}
          >
            {primaryCta.label}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
