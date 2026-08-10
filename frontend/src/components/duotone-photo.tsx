import Image from "next/image";

// AI-generated photos — illustrative only, not real RMS staff/patients. Every photo
// on the site shares this brand-color duotone treatment (mix-blend-mode "color" swaps
// hue/saturation for the gradient, keeps luminance) so the whole set reads as one
// deliberate system instead of random stock photos.
export function DuotonePhoto({
  src,
  alt,
  sizes,
  priority,
  objectPosition = "center",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Where object-cover anchors its crop — e.g. "center 20%" to protect faces near
   * the top of a portrait/square source photo when the container is wider/shorter
   * than the source. */
  objectPosition?: string;
}) {
  return (
    <>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        style={{ objectPosition }}
        className="object-cover grayscale-[0.3] contrast-[1.05]"
      />
      <div
        className="absolute inset-0 mix-blend-color"
        style={{
          background: "linear-gradient(155deg, var(--primary) 0%, var(--accent) 100%)",
          opacity: 0.85,
        }}
        aria-hidden
      />
    </>
  );
}
