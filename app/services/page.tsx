import Footer from "@/components/layout/footer"
import Header from "@/components/layout/header"
import CTA from "@/components/sections/cta"
import ServicesHero from "@/components/services/service"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Security, Networking & Solar Services",
  description:
    "Explore professional CCTV, security, networking and solar installation services from AF Technologies in Islamabad.",
  alternates: {
    canonical: "/services",
  },
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Main Header */}
      <Header />
     

<section className="relative isolate overflow-hidden bg-[#0B1535]">
  {/* Background - CCTV Reference Colors */}
  <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#080F28] via-[#142452] to-[#101D45]" />

  <div className="absolute inset-0 -z-10 opacity-[0.12]"
    style={{
      backgroundImage: "radial-gradient(#7CA7FF 1px, transparent 1px)",
      backgroundSize: "32px 32px"
    }}
  />

  <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_50%,rgba(37,99,235,0.35),transparent_45%)]" />

  <div className="absolute -right-32 -top-40 -z-10 h-[550px] w-[550px] rounded-full border border-blue-400/10" />
  <div className="absolute -right-16 -top-24 -z-10 h-[420px] w-[420px] rounded-full border border-blue-400/10" />

  <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
    <div className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">

      {/* LEFT CONTENT */}
      <div>
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[2px] w-10 bg-blue-500" />
          <span className="text-sm font-bold uppercase tracking-[4px] text-blue-400">
            AF Technologies
          </span>
        </div>

        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          Technology That
          <span className="block bg-gradient-to-r from-[#60A5FA] to-[#38BDF8] bg-clip-text text-transparent">
            Protects What Matters.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
          Explore our professional security, networking and technology
          solutions designed to keep your world connected and protected.
        </p>

        {/* Breadcrumb */}
        <div className="mt-9 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-[#17264D]/70 px-5 py-3 text-sm backdrop-blur-sm">
          <a href="/" className="text-blue-300 transition hover:text-white">
            Home
          </a>
          <span className="text-blue-500">/</span>
          <span className="font-semibold text-white">Services</span>
        </div>
      </div>

      {/* RIGHT SIDE - SECURITY DASHBOARD */}
      <div className="relative mx-auto w-full max-w-[460px]">

        {/* Main Dashboard */}
        <div className="relative overflow-hidden rounded-2xl border border-blue-400/20 bg-[#111D40]/95 p-5 shadow-2xl shadow-blue-950/50 sm:p-6">

          {/* Dashboard Header */}
          <div className="flex items-center justify-between border-b border-blue-300/15 pb-4">
            <div>
              <p className="text-xs font-bold tracking-widest text-white">
                SECURITY CENTER
              </p>
              <p className="mt-1 text-[10px] text-blue-200/60">
                Intelligent surveillance system
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              <span className="text-[10px] font-bold tracking-wider text-green-300">
                LIVE
              </span>
            </div>
          </div>

          {/* Camera Preview */}
          <div className="relative mt-5 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl border border-blue-400/20 bg-gradient-to-br from-[#1D3974] via-[#142957] to-[#091630]">

            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: "linear-gradient(rgba(147,197,253,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(147,197,253,.3) 1px, transparent 1px)",
                backgroundSize: "35px 35px"
              }}
            />

            <div className="absolute left-4 top-4 text-[9px] font-semibold tracking-widest text-blue-200">
              CAMERA 01 / ENTRANCE
            </div>

            <div className="absolute right-4 top-4 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
              <span className="text-[9px] text-white/70">REC</span>
            </div>

            {/* Camera Icon */}
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-blue-300/30 bg-blue-500/15 shadow-[0_0_70px_rgba(37,99,235,0.35)]">
              <svg viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.2"
                className="h-14 w-14 text-blue-200">
                <path d="M14 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z" />
                <path d="m16 10 5-3v10l-5-3" />
                <circle cx="9.5" cy="12" r="2.5" />
              </svg>
            </div>

            <div className="absolute bottom-4 left-4 text-[9px] text-blue-200/80">
              SYSTEM PROTECTED
            </div>
            <div className="absolute bottom-4 right-4 text-[9px] text-blue-200/80">
              24/7 MONITORING
            </div>
          </div>

          {/* Dashboard Stats */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-blue-300/15 bg-[#192A50] p-4">
              <div className="flex items-center gap-2">
                <span className="text-blue-400">◆</span>
                <span className="text-[10px] text-blue-200/60">Protection</span>
              </div>
              <p className="mt-2 text-sm font-bold text-white">Smart Security</p>
            </div>

            <div className="rounded-xl border border-blue-300/15 bg-[#192A50] p-4">
              <div className="flex items-center gap-2">
                <span className="text-cyan-400">◷</span>
                <span className="text-[10px] text-blue-200/60">Availability</span>
              </div>
              <p className="mt-2 text-sm font-bold text-white">24/7 Monitoring</p>
            </div>
          </div>
        </div>

        {/* Floating Card */}
        <div className="absolute -left-4 top-1/3 hidden -translate-x-1/2 rounded-xl border border-blue-400/20 bg-[#172A55] px-4 py-3 shadow-xl lg:block">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300">
              ◉
            </span>
            <div>
              <p className="text-[10px] font-bold text-white">Smart Surveillance</p>
              <p className="text-[9px] text-blue-200/60">Advanced protection</p>
            </div>
          </div>
        </div>

        {/* Bottom Floating Label */}
        <div className="absolute -bottom-5 right-5 rounded-xl border border-blue-400/20 bg-[#1C3970] px-5 py-3 shadow-xl">
          <p className="text-[10px] font-bold tracking-widest text-blue-200">
            AF TECHNOLOGIES
          </p>
          <p className="mt-1 text-xs font-semibold text-white">
            Innovation & Reliability
          </p>
        </div>

      </div>
    </div>
  </div>
</section>



      <ServicesHero />

      {/* Contact CTA */}
      <CTA />

      {/* Footer */}
      <Footer />
    </div>
  )
}
