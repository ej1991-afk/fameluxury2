import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FleetCard } from "@/components/FleetCard";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { brandToSlug, getBrandBySlug, getBrandDescription } from "@/lib/brands";
import { getAllBrands, getCarsByBrand } from "@/lib/cars";
import { brandCollectionJsonLd } from "@/lib/seo";
import { siteConfig, whatsappUrl } from "@/lib/site";
import type { Metadata } from "next";

interface BrandPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBrands().map((brand) => ({ slug: brandToSlug(brand) }));
}

export async function generateMetadata({
  params,
}: BrandPageProps): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) return { title: "Brand Not Found" };

  const title = `${brand} Rental Dubai`;
  const description = getBrandDescription(brand);

  return {
    title,
    description,
    alternates: { canonical: `/brands/${slug}` },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      type: "website",
      url: `/brands/${slug}`,
    },
  };
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();

  const brandCars = getCarsByBrand(brand);
  const otherBrands = getAllBrands().filter((item) => item !== brand);
  const crumbs = [
    { name: "Brands", path: "/brands" },
    { name: brand, path: `/brands/${slug}` },
  ];

  return (
    <div className="py-10 sm:py-16">
      <JsonLd data={brandCollectionJsonLd(brand, brandCars)} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={crumbs} />

        <Reveal className="mt-6 max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold">
            {brand}
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            {brand} rental in Dubai
          </h1>
          <p className="mt-4 text-lg text-muted">{getBrandDescription(brand)}</p>
          <p className="mt-4 text-muted">
            Self-drive with Fame Luxury. Guide rates are shown in AED. Mileage,
            insurance, and deposit status are confirmed on WhatsApp before
            payment. Hotel, villa, office, DXB, and DWC handover on request.
          </p>
        </Reveal>

        <section className="mt-12">
          <h2 className="text-lg font-bold">
            {brand} cars in the Fame Luxury fleet
          </h2>
          {brandCars.length > 0 ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {brandCars.map((car) => (
                <FleetCard key={car.id} car={car} compact />
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-muted">
              This brand is not in the current fleet. Enquire on WhatsApp for
              alternatives.
            </p>
          )}
        </section>

        <Reveal className="mt-10 max-w-3xl rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <h2 className="text-lg font-bold">Book a {brand} in Dubai</h2>
          <p className="mt-2 text-sm text-muted">
            Share dates, a preferred model, and a delivery address. The
            concierge confirms availability and the daily rate before booking.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink
              href={whatsappUrl(
                `Hi Fame Luxury! I'd like to rent a ${brand} in Dubai. Please share availability and terms.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              eventLabel={`brand_${slug}`}
              className="inline-flex h-11 items-center justify-center rounded-full bg-gold px-6 text-sm font-semibold text-background"
            >
              WhatsApp {brand} enquiry
            </WhatsAppLink>
            <Link
              href={`/fleet?brand=${slug}`}
              className="inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-semibold"
            >
              Filter fleet
            </Link>
          </div>
        </Reveal>

        {otherBrands.length > 0 && (
          <Reveal as="section" className="mt-12">
            <h2 className="text-lg font-bold">Other brands for rent</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {otherBrands.map((item) => (
                <li key={item}>
                  <Link
                    href={`/brands/${brandToSlug(item)}`}
                    className="rounded-full border border-border px-4 py-2 text-sm hover:border-gold/40"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </div>
  );
}
