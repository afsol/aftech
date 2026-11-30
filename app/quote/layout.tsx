import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a tailored quote from AF Technologies for CCTV, security, networking or solar products and installation services.",
  alternates: {
    canonical: "/quote",
  },
}

export default function QuoteLayout({
  children,
}: {
  children: ReactNode
}) {
  return children
}
