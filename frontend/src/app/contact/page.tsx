import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SiteMap } from "@/components/site-map";
import { business } from "@/content/site-data";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Request a consultation with ${business.shortName}. Call ${business.phone} or send an inquiry and our care team will follow up.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Let's talk about the care your family needs"
        description="Call us directly or send a message below — a member of our care team will follow up within one business day."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="order-2 space-y-6 md:order-1">
            <ul className="space-y-4 text-base">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <span>
                  {business.address.street}, {business.address.city}, {business.address.state}{" "}
                  {business.address.zip}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                <a href={business.phoneHref} className="hover:underline">
                  {business.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                <a href={`mailto:${business.email}`} className="hover:underline">
                  {business.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                {business.hours.map((h) => `${h.days} ${h.hours}`).join(", ")}
              </li>
            </ul>

            <div className="overflow-hidden rounded-2xl border border-border">
              <SiteMap className="aspect-video w-full" />
            </div>
          </div>

          <div className="order-1 rounded-2xl border border-border bg-card p-6 sm:p-8 md:order-2">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
