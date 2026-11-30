import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Security, CCTV & Solar Products",
  description:
    "Browse AF Technologies' catalog of CCTV cameras, security systems, networking equipment and solar products.",
  alternates: {
    canonical: "/products",
  },
}

export default function ProductsLayout({
  children,
}: {
  children: ReactNode
}) {
  return children
}
