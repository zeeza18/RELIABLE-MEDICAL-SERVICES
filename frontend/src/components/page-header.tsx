import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-secondary/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
        {eyebrow ? (
          <Badge variant="secondary" className="mb-4">
            {eyebrow}
          </Badge>
        ) : null}
        <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{description}</p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
