import type { Metadata } from "next";
import Link from "next/link";
import {
  Stethoscope,
  Activity,
  HandHelping,
  MessagesSquare,
  HeartHandshake,
  Users,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { business, services } from "@/content/site-data";

export const metadata: Metadata = {
  title: "Home Health Services",
  description: `Skilled nursing, physical/occupational/speech therapy, home health aide, and medical social work — all delivered at home by ${business.shortName}.`,
};

const serviceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "skilled-nursing": Stethoscope,
  "physical-therapy": Activity,
  "occupational-therapy": HandHelping,
  "speech-therapy": MessagesSquare,
  "home-health-aide": HeartHandshake,
  "medical-social-worker": Users,
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Skilled care, delivered at home"
        description="Every service is coordinated by licensed clinicians and built around your physician's orders."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = serviceIcons[service.slug] ?? Stethoscope;
            return (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group">
                <Card className="h-full border-border transition-shadow group-hover:shadow-md">
                  <CardContent className="p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <h2 className="mt-4 font-heading text-lg font-semibold">{service.name}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.shortDescription}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:underline">
                      Learn more
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
