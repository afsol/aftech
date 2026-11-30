import ContactForm from "@/components/contact/contact-form"
import ContactMap from "@/components/contact/google-map"
import Footer from "@/components/layout/footer"
// import ContactInfo from "@/components/contact/contact-info"
import Header from "@/components/layout/header"
import CTA from "@/components/sections/cta"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact AF Technologies in Islamabad for expert advice, consultations and quotes on CCTV, security, networking and solar solutions.",
  alternates: {
    canonical: "/contact",
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Header */}
      <Header />
      
{/* Contact Page Hero */}
<section className="relative isolate overflow-hidden bg-[#0B1535]">

  {/* Background */}
  <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#080F28] via-[#142452] to-[#101D45]" />

  <div
    className="absolute inset-0 -z-10 opacity-[0.12]"
    style={{
      backgroundImage: "radial-gradient(#7CA7FF 1px, transparent 1px)",
      backgroundSize: "32px 32px",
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
          Let's Talk About
          <span className="block bg-gradient-to-r from-[#60A5FA] to-[#38BDF8] bg-clip-text text-transparent">
            Your Next Project.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
          Have a question or need a reliable technology solution?
          Our team is ready to help you find the right solution for
          your home or business.
        </p>

        {/* Breadcrumb */}
        <div className="mt-9 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-[#17264D]/70 px-5 py-3 text-sm backdrop-blur-sm">
          <a
            href="/"
            className="text-blue-300 transition hover:text-white"
          >
            Home
          </a>

          <span className="text-blue-500">/</span>

          <span className="font-semibold text-white">
            Contact
          </span>
        </div>
      </div>

      {/* RIGHT SIDE - CONTACT CARD */}
      <div className="relative mx-auto w-full max-w-[460px]">

        {/* Decorative glow */}
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-blue-500/20 blur-[80px]" />

        {/* Main Card */}
        <div className="relative overflow-hidden rounded-2xl border border-blue-400/20 bg-[#111D40]/95 p-6 shadow-2xl shadow-blue-950/50 sm:p-8">

          {/* Card Header */}
          <div className="flex items-center justify-between border-b border-blue-300/15 pb-5">
            <div>
              <p className="text-xs font-bold tracking-[3px] text-blue-400">
                GET IN TOUCH
              </p>

              <h2 className="mt-2 text-2xl font-bold text-white">
                Let's Connect
              </h2>
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/15">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-7 w-7 text-blue-300"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.09 5.18 2 2 0 0 1 5.08 3h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L9.06 10.9a16 16 0 0 0 4 4l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
              </svg>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mt-6 space-y-4">

            {/* Phone */}
            <a
              href="tel:+92336518240"
              className="group flex items-center gap-4 rounded-xl border border-blue-300/10 bg-[#192A50] p-4 transition duration-300 hover:border-blue-400/40 hover:bg-[#1D3564]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300 transition group-hover:bg-blue-500/25">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="h-6 w-6"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.09 5.18 2 2 0 0 1 5.08 3h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L9.06 10.9a16 16 0 0 0 4 4l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs text-blue-200/60">
                  Call Us Directly
                </p>
                <p className="mt-1 break-all text-sm font-bold text-white sm:text-base">
                  +92-336-518240
                </p>
              </div>

              <span className="text-xl text-blue-400 transition group-hover:translate-x-1">
                →
              </span>
            </a>

            {/* Email */}
            <a
              href="mailto:info@aftechnologies.pk"
              className="group flex items-center gap-4 rounded-xl border border-blue-300/10 bg-[#192A50] p-4 transition duration-300 hover:border-blue-400/40 hover:bg-[#1D3564]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300 transition group-hover:bg-cyan-400/20">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="h-6 w-6"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs text-blue-200/60">
                  Send Us an Email
                </p>
                <p className="mt-1 break-all text-sm font-bold text-white sm:text-base">
                  info@aftechnologies.pk
                </p>
              </div>

              <span className="text-xl text-blue-400 transition group-hover:translate-x-1">
                →
              </span>
            </a>

          </div>

          {/* Support Footer */}
          <div className="mt-6 flex items-center gap-3 border-t border-blue-300/15 pt-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-400/10 text-green-400">
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
            </span>

            <div>
              <p className="text-xs font-bold text-white">
                We're Ready to Help
              </p>
              <p className="mt-1 text-[10px] text-blue-200/60">
                Contact our team for your technology needs.
              </p>
            </div>
          </div>

        </div>

        {/* Floating Badge */}
        <div className="absolute -bottom-5 right-5 rounded-xl border border-blue-400/20 bg-[#1C3970] px-5 py-3 shadow-xl">
          <p className="text-[10px] font-bold tracking-widest text-blue-200">
            AF TECHNOLOGIES
          </p>
          <p className="mt-1 text-xs font-semibold text-white">
            Here For Your Business
          </p>
        </div>

      </div>
    </div>
  </div>
</section>


      <div className="container px-4 py-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get in touch with our experts for free consultation and quotes on CCTV and Solar installations
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
            <ContactForm />
          </div>

          {/* Contact Information */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Find Our Office</h2>
            <ContactMap />
          </div>
        </div>

        {/* Quick Contact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group bg-white hover:shadow-lg transition-shadow p-6 rounded-lg shadow-md text-center">
            <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-4 transition-transform group-hover:scale-110" />
            <h3 className="font-semibold text-gray-900 mb-2">Visit Us</h3>
            <p className="text-gray-600 text-sm">
              Shop#: 10 Zamzama Plaza,<br />PAKISTAN Town Phase 2, Islamabad
            </p>
          </div>

          <div className="group bg-white hover:shadow-lg transition-shadow p-6 rounded-lg shadow-md text-center">
            <Phone className="h-8 w-8 text-green-600 mx-auto mb-4 transition-transform group-hover:scale-110" />
            <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
            <p className="text-gray-600 text-sm">+92-336-0518240</p>
          </div>

          <div className="group bg-white hover:shadow-lg transition-shadow p-6 rounded-lg shadow-md text-center">
            <Mail className="h-8 w-8 text-orange-600 mx-auto mb-4 transition-transform group-hover:scale-110" />
            <h3 className="font-semibold text-gray-900 mb-2">Email Us</h3>
            <p className="text-gray-600 text-sm">info@aftechnologies.pk</p>
          </div>

          <div className="group bg-white hover:shadow-lg transition-shadow p-6 rounded-lg shadow-md text-center">
            <Clock className="h-8 w-8 text-purple-600 mx-auto mb-4 transition-transform group-hover:scale-110" />
            <h3 className="font-semibold text-gray-900 mb-2">Working Hours</h3>
            <p className="text-gray-600 text-sm">Mon-Sat: 10AM-08PM</p>
          </div>
        </div>

      </div>
      <CTA />
      <Footer />
    </div>
  )
}
