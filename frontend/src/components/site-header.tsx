"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { business, primaryCta, primaryNav } from "@/content/site-data";

// Full labels ("Conditions We Treat", "Insurance Accepted") are used in the footer
// and mobile menu where they stack vertically, but they don't fit on one line next
// to the phone number + CTA button at laptop widths — shortened here for the
// single-row desktop nav specifically.
const desktopNavLabels: Record<string, string> = {
  "/about": "About",
  "/services": "Services",
  "/conditions": "Conditions",
  "/coverage-area": "Coverage Area",
  "/insurance": "Insurance",
  "/contact": "Contact",
};

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center" aria-label={business.shortName}>
          <Image
            src="/logo.png"
            alt={business.legalName}
            width={600}
            height={147}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <nav className="hidden items-center gap-5 xl:flex">
          {primaryNav.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {desktopNavLabels[item.href] ?? item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={business.phoneHref}
            className="flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-foreground/90 hover:text-primary"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {business.phone}
          </a>
          <Link
            href={primaryCta.href}
            className={cn(buttonVariants({ size: "lg" }), "whitespace-nowrap bg-accent text-accent-foreground hover:bg-accent/90")}
          >
            {primaryCta.label}
          </Link>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "xl:hidden")}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-xs">
            <SheetHeader>
              <SheetTitle className="font-heading text-primary">{business.shortName}</SheetTitle>
            </SheetHeader>
            <nav className="mt-4 flex flex-col gap-1 px-4">
              {primaryNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-secondary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3 px-4">
              <a
                href={business.phoneHref}
                className="flex items-center justify-center gap-2 rounded-md border border-border py-3 text-base font-semibold"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {business.phone}
              </a>
              <Link
                href={primaryCta.href}
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ size: "lg" }), "bg-accent text-accent-foreground hover:bg-accent/90")}
              >
                {primaryCta.label}
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
