import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/page-header";
import { business, insurancePartners, primaryCta } from "@/content/site-data";

export const metadata: Metadata = {
  title: "Insurance Accepted",
  description: `${business.shortName} accepts Traditional Medicare and most major insurance plans, including ${insurancePartners.slice(0, 3).map((p) => p.name).join(", ")}, and more.`,
};

export default function InsurancePage() {
  return (
    <>
      <PageHeader
        eyebrow="Insurance Accepted"
        title="We work with your plan"
        description="Most patients pay little to nothing out of pocket for skilled home health services covered under Medicare's home health benefit."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {insurancePartners.map((partner) => (
            <div
              key={partner.name}
              className="flex h-20 items-center justify-center rounded-xl border border-border bg-card px-4 text-center text-sm font-medium text-card-foreground"
            >
              {partner.name}
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:items-center">
          <div className="space-y-8">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden />
              <div>
                <h2 className="font-heading text-lg font-semibold">Medicare home health benefit</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  If you&apos;re homebound and your physician certifies a need for skilled care,
                  Medicare typically covers 100% of eligible home health visits.
                  {/* TODO: confirm exact coverage language with the client / a licensed
                      biller before publishing — this is general guidance, not a legal
                      coverage guarantee. */}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden />
              <div>
                <h2 className="font-heading text-lg font-semibold">Not sure about your plan?</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Call us with your insurance information and we&apos;ll verify your benefits
                  before your first visit — no guessing, no surprise bills.
                </p>
              </div>
            </div>
          </div>
          {/* AI-generated illustrative image (see image-prompts.md) — no real people. */}
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-border">
            <Image
              src="/images/insurance-flatlay.png"
              alt="Insurance paperwork being reviewed at home (illustrative image)"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-12 text-center">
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
