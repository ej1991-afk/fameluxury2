import Link from "next/link";
import { siteConfig } from "@/lib/site";

interface LogoProps {
  className?: string;
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center ${className}`}
      aria-label={`${siteConfig.name} — luxury car rental Dubai`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/logo.png?v=favicon`}
        alt={`${siteConfig.name} Cars Rental Dubai`}
        width={64}
        height={64}
        className="h-[3.6rem] w-[3.6rem] rounded-md object-cover sm:h-16 sm:w-16"
        decoding="async"
      />
    </Link>
  );
}
