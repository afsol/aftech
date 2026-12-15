import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { toMetaDescription } from "@/lib/seo";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import CTA from "@/components/sections/cta";

type Service = {
  id?: number | string;
  slug?: string | null;
  heading?: string;
  title?: string;
  tag_line?: string | null;
  description?: string | null;
  short_discription?: string | null;
  image?: string | null;
  image_url?: string | null;
  icon_name?: string | null;
};

async function getService(slug: string): Promise<Service | null> {
  const headers = {
    "X-API-KEY": process.env.NEXT_PUBLIC_X_API_KEY || "",
  };

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/services/${slug}`,
    { headers, cache: "no-store" },
  );

  if (res.ok) {
    const service = await res.json();
    if (service?.heading || service?.title) return service;
  }

  const listingRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/services`,
    { headers, cache: "no-store" },
  );

  if (!listingRes.ok) return null;

  const listing = await listingRes.json();
  const items = Array.isArray(listing)
    ? listing
    : Array.isArray(listing?.data)
      ? listing.data
      : [];

  return (
    items.find((item: Service) => {
      const headingOrTitle = item.heading || item.title;
      const generatedSlug =
        typeof headingOrTitle === "string"
          ? headingOrTitle
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "")
          : "";

      return (
        String(item.id) === slug ||
        item.slug === slug ||
        generatedSlug === slug
      );
    }) || null
  );
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const service = await getService(params.slug);
  const title = service?.heading || service?.title || "Service";
  const description =
    toMetaDescription(
      service?.tag_line || service?.description || service?.short_discription,
    ) ||
    `Explore ${title} services from AF Technologies in Islamabad.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/services/${params.slug}`,
    },
  };
}

export default async function ServiceDetail({
  params,
}: {
  params: { slug: string };
}) {
  const service = await getService(params.slug);
  if (!service) return notFound();

  const title = service.heading || service.title || "Service";
  const image =
    service.image_url ||
    service.image ||
    "https://admin.aftechnologies.pk/assets/adminassests/images/image-not-found.webp";
  const description =
    service.description ||
    service.short_discription ||
    service.tag_line ||
    "";

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        <section className="relative isolate overflow-hidden bg-[#07152f]">
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_78%_35%,rgba(59,130,246,0.32),transparent_32%),linear-gradient(135deg,#050d20_0%,#0b2348_58%,#07152f_100%)]" />
          <div
            className="absolute inset-0 -z-10 opacity-[0.10]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(147,197,253,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(147,197,253,.35) 1px,transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          <div className="absolute -right-32 -top-44 -z-10 h-[520px] w-[520px] rounded-full border border-blue-300/10" />
          <div className="absolute -right-16 -top-28 -z-10 h-[380px] w-[380px] rounded-full border border-blue-300/10" />

          <div className="mx-auto max-w-7xl px-6 py-12 md:py-16 lg:py-20">
            <nav
              aria-label="Breadcrumb"
              className="mb-9 flex items-center gap-3 text-sm"
            >
              <Link href="/" className="text-blue-300 transition hover:text-white">
                Home
              </Link>
              <span className="text-blue-400/70">/</span>
              <Link
                href="/services"
                className="text-blue-300 transition hover:text-white"
              >
                Services
              </Link>
              <span className="text-blue-400/70">/</span>
              <span className="max-w-[160px] truncate font-semibold text-white sm:max-w-md">
                {title}
              </span>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div className="relative z-10">
                <div className="mb-5 flex w-fit items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-300">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  AF Technologies Service
                </div>
                <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[58px]">
                  {title}
                </h1>
                {service.tag_line && (
                  <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                    {service.tag_line}
                  </p>
                )}

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg" className="h-12 rounded-full bg-blue-600 px-7 hover:bg-blue-500">
                    <Link href="/quote">Request a Quote</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full border-white/20 bg-white/5 px-7 text-white hover:border-white/30 hover:bg-white/10"
                  >
                    <Link href="/contact">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Contact Us
                    </Link>
                  </Button>
                </div>

                <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-sm text-slate-300">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />
                    Professional installation
                  </span>
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />
                    Reliable support
                  </span>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[520px]">
                <div className="absolute left-[8%] top-[8%] h-[84%] w-[84%] rounded-full bg-blue-500/20 blur-3xl" />
                <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.06] p-3 shadow-[0_35px_90px_rgba(0,0,0,0.35)] backdrop-blur-sm">
                  <img
                    src={image}
                    alt={title}
                    className="h-full w-full rounded-[20px] object-cover"
                  />
                  <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-[#091425]/90 px-5 py-4 backdrop-blur-xl">
                    <p className="text-sm font-bold text-white">{title}</p>
                    <p className="mt-1 text-xs text-slate-300">
                      Expertly designed and professionally installed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_380px]">
            <div>
              <div>
                <h2 className="mb-5 text-2xl font-bold text-gray-900 md:text-3xl">
                  Service Overview
                </h2>
                <div
                  className="service-detail-content text-base leading-8 text-gray-600 [&_p]:mb-4 [&_ul]:mb-5 [&_ul]:space-y-2 [&_li]:relative [&_li]:pl-7 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-2 [&_li]:before:h-2 [&_li]:before:w-2 [&_li]:before:rounded-full [&_li]:before:bg-blue-600 [&_strong]:text-gray-900 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-gray-900 [&_h3]:mb-3 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-gray-900"
                  dangerouslySetInnerHTML={{ __html: description }}
                />
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-blue-100 bg-blue-50 p-7">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Interested in this service?
                </h2>
                <p className="mt-3 leading-7 text-gray-600">
                  Contact our team for pricing, installation guidance, and a solution tailored to your needs.
                </p>

                <div className="mt-6 space-y-3">
                  <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                    <Link href="/quote">Request a Quote</Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full bg-white">
                    <Link href="/contact">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Contact Us
                    </Link>
                  </Button>
                </div>
              </div>

              <Link
                href="/services"
                className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-800"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to All Services
              </Link>
            </aside>
          </div>
        </section>
        
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
