import Link from "next/link";
import type { Metadata } from "next";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold">
          404
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          This page is not in the fleet
        </h1>
        <p className="mt-4 text-muted">
          The link may be outdated. Browse the cars, delivery areas, or message
          the concierge on WhatsApp.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/fleet"
            className="inline-flex h-11 items-center justify-center rounded-full bg-gold px-6 text-sm font-semibold text-background"
          >
            Browse the fleet
          </Link>
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-semibold"
          >
            Home
          </Link>
          <WhatsAppLink
            href={whatsappUrl()}
            eventLabel="not_found"
            className="inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-semibold"
          >
            WhatsApp concierge
          </WhatsAppLink>
        </div>
      </div>
    </div>
  );
}
