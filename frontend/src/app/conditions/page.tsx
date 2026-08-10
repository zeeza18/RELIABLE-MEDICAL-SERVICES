import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/page-header";
import { business, conditions, primaryCta } from "@/content/site-data";

export const metadata: Metadata = {
  title: "Conditions We Treat",
  description: `Common conditions ${business.shortName} supports with skilled home health care in Chicagoland — from post-surgical recovery to chronic disease management.`,
};

export default function ConditionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Conditions We Treat"
        title="Care for a wide range of ongoing medical needs"
        description="If your physician has ordered home health services, chances are we can help. Here are conditions we commonly support."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {conditions.map((c) => (
            <Card key={c.name} className="border-border">
              <CardContent className="p-6">
                <h2 className="font-heading text-lg font-semibold">{c.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {c.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-secondary/60 p-8 text-center">
          <p className="text-base text-foreground">
            Don&apos;t see your condition listed? Reach out — eligibility depends on your
            physician&apos;s orders, not this list.
          </p>
          <Link
            href={primaryCta.href}
            className={cn(buttonVariants({ size: "lg" }), "mt-5 bg-accent text-accent-foreground hover:bg-accent/90")}
          >
            {primaryCta.label}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
