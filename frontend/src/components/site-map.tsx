import { business } from "@/content/site-data";

const address = `${business.address.street}, ${business.address.city}, ${business.address.state} ${business.address.zip}`;

export function SiteMap({ className }: { className?: string }) {
  return (
    <iframe
      title={`Map to ${business.legalName}`}
      src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
