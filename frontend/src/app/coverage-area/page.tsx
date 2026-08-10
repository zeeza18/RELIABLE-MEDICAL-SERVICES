import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/page-header";
import { SiteMap } from "@/components/site-map";
import { business, primaryCta, serviceAreaCounties, serviceAreaRegion } from "@/content/site-data";

export const metadata: Metadata = {
  title: "Coverage Area",
  description: `${business.shortName} provides home health care across ${serviceAreaCounties.length} counties in ${serviceAreaRegion}: ${serviceAreaCounties.join(", ")}.`,
};

export default function CoverageAreaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Coverage Area"
        title={`Serving ${serviceAreaCounties.length} counties across ${serviceAreaRegion}`}
        description="If you live in Northern Illinois, chances are we cover your area. Reach out and we'll confirm eligibility for your specific address."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="flex flex-wrap content-start gap-2">
            {serviceAreaCounties.map((county) => (
              <Badge key={county} variant="secondary" className="px-3 py-1.5 text-sm">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {county} County
              </Badge>
            ))}
          </div>

          {/* Shows our office location, not a shaded coverage polygon — we don't have
              a real GIS boundary source for the 10 counties, and a fabricated shaded
              area would overstate precision. TODO: consider per-county landing pages
              if the client wants to compete on "[service] near [city]" queries — see
              root CLAUDE.md SEO section before mass-generating those, thin pages hurt
              more than they help. */}
          <div className="overflow-hidden rounded-2xl border border-border">
            <SiteMap className="aspect-video w-full" />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 rounded-2xl bg-primary px-6 py-10 text-center text-primary-foreground sm:px-12">
          <h2 className="font-heading text-2xl font-semibold">Not sure if we cover you?</h2>
          <p className="text-primary-foreground/85">
            Call us and we&apos;ll confirm in minutes.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href={business.phoneHref}
              className={cn(buttonVariants({ variant: "outline" }), "border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10")}
            >
              <Phone className="h-4 w-4" aria-hidden />
              {business.phone}
            </a>
            <Link
              href={primaryCta.href}
              className={cn(buttonVariants(), "bg-accent text-accent-foreground hover:bg-accent/90")}
            >
              {primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
