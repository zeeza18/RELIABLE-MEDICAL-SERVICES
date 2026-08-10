import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/page-header";
import { business, primaryCta, services } from "@/content/site-data";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.name,
    description: `${service.shortDescription} Serving Chicagoland with ${business.shortName}.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    description: service.longDescription,
    provider: {
      "@type": "MedicalOrganization",
      name: business.legalName,
      telephone: business.phone,
    },
    areaServed: "Chicagoland, IL",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader eyebrow="Services" title={service.name} description={service.longDescription} />

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-24">
        <h2 className="font-heading text-2xl font-semibold">What&apos;s included</h2>
        <ul className="mt-5 space-y-3">
          {service.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3 text-base text-foreground">
              <Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col gap-3 rounded-2xl border border-border bg-secondary/60 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-heading text-lg font-semibold">Is this the right fit?</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Call us or request a consultation and we&apos;ll confirm eligibility based on
              your physician&apos;s orders.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={business.phoneHref}
              className={cn(buttonVariants({ variant: "outline" }))}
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

        <div className="mt-10">
          <Link href="/services" className="text-sm font-semibold text-primary hover:underline">
            ← All services
          </Link>
        </div>
      </section>
    </>
  );
}
