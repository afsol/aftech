import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ShieldAlert } from "lucide-react"

import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Access Forbidden",
  description: "You do not have permission to access this page.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function ForbiddenPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="flex min-h-[calc(100vh-380px)] items-center justify-center px-4 py-16">
        <section className="mx-auto max-w-xl text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-600">
            <ShieldAlert className="h-10 w-10" aria-hidden="true" />
          </div>

          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-red-600">
            Error 403
          </p>
          <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Access Forbidden
          </h1>
          <p className="mb-8 text-lg text-gray-600">
            You do not have permission to access this page or resource.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Home
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
