import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import {
  business,
  primaryNav,
  serviceAreaCounties,
  services,
} from "@/content/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          {/* Logo's wordmark is dark text — needs a light chip behind it to stay
              legible on the blue footer background (black-on-blue contrast is too
              low on its own). */}
          <div className="inline-block rounded-lg bg-white px-3 py-2">
            <Image src="/logo.png" alt={business.legalName} width={600} height={147} className="h-8 w-auto" />
          </div>
          <p className="mt-3 text-sm text-primary-foreground/80">{business.tagline}</p>
          <p className="mt-4 text-xs text-primary-foreground/60">{business.accreditation.join(" · ")}</p>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-primary-foreground/70">
            Services
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-primary-foreground/90 hover:underline">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-primary-foreground/70">
            Company
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-primary-foreground/90 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-primary-foreground/70">
            Contact
          </h3>
          <ul className="mt-3 space-y-3 text-sm text-primary-foreground/90">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span>
                {business.address.street}, {business.address.city}, {business.address.state}{" "}
                {business.address.zip}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" aria-hidden />
              <a href={business.phoneHref} className="hover:underline">
                {business.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0" aria-hidden />
              <a href={`mailto:${business.email}`} className="hover:underline">
                {business.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0" aria-hidden />
              {business.hours.map((h) => `${h.days} ${h.hours}`).join(", ")}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {business.legalName} All rights reserved.
          </p>
          <p className="max-w-2xl">
            Proudly serving {serviceAreaCounties.join(", ")} counties.
          </p>
        </div>
      </div>
    </footer>
  );
}
