import type { MetadataRoute } from "next"

const siteUrl = "https://www.aftechnologies.pk"
const staticRoutes = ["", "/products", "/services", "/contact", "/quote"]

export const dynamic = "force-dynamic"

type ApiRecord = Record<string, unknown>

function isRecord(value: unknown): value is ApiRecord {
  return typeof value === "object" && value !== null
}

function getListing(payload: unknown): {
  items: ApiRecord[]
  lastPage: number
} {
  if (!isRecord(payload) || !isRecord(payload.data)) {
    return { items: [], lastPage: 1 }
  }

  const data = payload.data
  if (Array.isArray(data)) {
    return {
      items: data.filter(isRecord),
      lastPage: 1,
    }
  }

  if (Array.isArray(data.data)) {
    return {
      items: data.data.filter(isRecord),
      lastPage:
        typeof data.last_page === "number" && data.last_page > 0
          ? data.last_page
          : 1,
    }
  }

  return { items: [], lastPage: 1 }
}

async function fetchListing(path: string): Promise<unknown> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL
  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.")
  }

  const response = await fetch(`${apiUrl}${path}`, {
    headers: {
      "X-API-KEY": process.env.NEXT_PUBLIC_X_API_KEY || "",
    },
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error(`Sitemap data request failed: ${response.status} ${path}`)
  }

  return response.json()
}

function toDynamicEntries(
  items: ApiRecord[],
  route: "products" | "services",
): MetadataRoute.Sitemap {
  return items.flatMap((item) => {
    const identifier =
      typeof item.slug === "string" && item.slug
        ? item.slug
        : typeof item.id === "string" || typeof item.id === "number"
          ? String(item.id)
          : null

    if (!identifier) return []

    const entry: MetadataRoute.Sitemap[number] = {
      url: `${siteUrl}/${route}/${encodeURIComponent(identifier)}`,
    }

    if (typeof item.updated_at === "string") {
      entry.lastModified = item.updated_at
    }

    return [entry]
  })
}

async function getProductEntries(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = []
  let page = 1
  let lastPage = 1

  while (page <= lastPage && page <= 500 && entries.length < 50000) {
    const payload = await fetchListing(`/products?per_page=100&page=${page}`)
    const listing = getListing(payload)

    entries.push(...toDynamicEntries(listing.items, "products"))
    lastPage = listing.lastPage
    page += 1

    if (listing.items.length === 0) break
  }

  return entries.slice(0, 50000)
}

async function getServiceEntries(): Promise<MetadataRoute.Sitemap> {
  const payload = await fetchListing("/services")
  return toDynamicEntries(getListing(payload).items, "services")
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }))

  const [products, services] = await Promise.allSettled([
    getProductEntries(),
    getServiceEntries(),
  ])

  if (products.status === "fulfilled") {
    routes.push(...products.value)
  } else {
    console.error("Could not add product pages to sitemap:", products.reason)
  }

  if (services.status === "fulfilled") {
    routes.push(...services.value)
  } else {
    console.error("Could not add service pages to sitemap:", services.reason)
  }

  return routes
}
