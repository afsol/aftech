import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { toMetaDescription } from "@/lib/seo";

type Service = {
  heading?: string;
  title?: string;
  tag_line?: string | null;
  description?: string | null;
  short_discription?: string | null;
};

async function getService(slug: string): Promise<Service | null> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/services/${slug}`,
    {
      headers: {
        "X-API-KEY": process.env.NEXT_PUBLIC_X_API_KEY || "",
      },
      cache: "no-store",
    },
  );

  if (!res.ok) return null;

  const service = await res.json();
  return service?.heading || service?.title ? service : null;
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

  return (
    <main>
      <h1>{service.heading || service.title}</h1>
      <p>{service.tag_line || service.description || service.short_discription}</p>
    </main>
  );
}
