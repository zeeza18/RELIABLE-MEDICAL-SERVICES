import { business, serviceAreaCounties, serviceAreaRegion } from "@/content/site-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.reliablemedicalservices.example";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    name: business.legalName,
    alternateName: business.shortName,
    description: business.description,
    url: siteUrl,
    telephone: business.phone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.zip,
      addressCountry: "US",
    },
    areaServed: serviceAreaCounties.map((county) => ({
      "@type": "AdministrativeArea",
      name: `${county} County, ${serviceAreaRegion === "Chicagoland" ? "IL" : "IL"}`,
    })),
    openingHoursSpecification: business.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.hours.split("–")[0]?.trim(),
      closes: h.hours.split("–")[1]?.trim(),
    })),
    // TODO: populate once verified — Medicare.gov facility page, IDPH license listing,
    // Joint Commission accreditation profile. Do not add placeholder URLs.
    sameAs: [] as string[],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
