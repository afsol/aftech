import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import '@fortawesome/fontawesome-free/css/all.min.css';
import WhatsAppButton from "@/components/layout/whatsapp-button"


const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aftechnologies.pk"),
  title: {
    default: "AF Technologies | CCTV, Security & Solar Solutions in Islamabad",
    template: "%s | AF Technologies",
  },
  description:
    "Explore CCTV, security, networking and solar products and professional installation services from AF Technologies in Islamabad.",
  verification: {
    google: "e8R6VLpH2bT7Af9xN9Sz_V-6_KPjZosOox1pGNmtpCk",
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/af-logo-12.png",
  },
  openGraph: {
    type: "website",
    siteName: "AF Technologies",
    locale: "en_PK",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <WhatsAppButton />        
      </body>
    </html>
  )
}
