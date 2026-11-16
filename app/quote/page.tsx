
"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/layout/header";
import axios from "@/utils/axios";
import { Button } from "@/components/ui/button";
import {
  Building2,
  Mail,
  PhoneCall,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  ShieldCheck,
  FileText,
  ArrowRight,
  Clock,
} from "lucide-react";

interface ServiceOption {
  id: number;
  heading: string;
}

export default function QuotePage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    serviceId: "",
    mobileNumber: "",
    message: "",
  });

  const [services, setServices] = useState<ServiceOption[]>([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({
    type: null,
    message: "",
  });

  useEffect(() => {
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/services`, {
        headers: {
          "X-API-KEY": process.env.NEXT_PUBLIC_X_API_KEY,
        },
      })
      .then((res) => {
        const payload = res.data?.data || [];
        setServices(Array.isArray(payload) ? payload : []);
      })
      .catch((err) =>
        console.error("Error fetching services:", err)
      )
      .finally(() => setLoadingServices(false));
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setSubmitting(true);
    setStatus({ type: null, message: "" });

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/quotes`,
        {
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          service_id: formData.serviceId,
          mobile: formData.mobileNumber,
          message: formData.message,
        },
        {
          headers: {
            "X-API-KEY": process.env.NEXT_PUBLIC_X_API_KEY,
          },
        }
      );

      if (response.data?.success) {
        setStatus({
          type: "success",
          message:
            "Your quote request has been sent successfully! Our sales team will get back to you shortly.",
        });

        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          serviceId: "",
          mobileNumber: "",
          message: "",
        });
      } else {
        throw new Error(
          response.data?.message || "Failed to submit your request."
        );
      }
    } catch (err: any) {
      console.error("Quote submission error:", err);

      setStatus({
        type: "error",
        message:
          err.response?.data?.message ||
          "An error occurred while submitting your request. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";

  const labelClass =
    "mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600";

  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F5F7FC]">

        {/* ================= QUOTE HERO ================= */}
        <section className="relative isolate overflow-hidden bg-[#0B1535]">

          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#080F28] via-[#142452] to-[#101D45]" />

          <div
            className="absolute inset-0 -z-10 opacity-[0.12]"
            style={{
              backgroundImage:
                "radial-gradient(#7CA7FF 1px, transparent 1px)",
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
                  Let's Build
                  <span className="block bg-gradient-to-r from-[#60A5FA] to-[#38BDF8] bg-clip-text text-transparent">
                    Something Great.
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                  Tell us about your project and get a customized quote
                  for professional security, networking and technology
                  solutions.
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
                    Request a Quote
                  </span>
                </div>

              </div>

              {/* RIGHT HERO VISUAL */}
              <div className="relative mx-auto w-full max-w-[430px]">

                <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-blue-500/20 blur-[80px]" />

                <div className="relative overflow-hidden rounded-2xl border border-blue-400/20 bg-[#111D40]/90 p-7 shadow-2xl shadow-blue-950/50 backdrop-blur-xl">

                  <div className="flex items-center justify-between border-b border-blue-300/15 pb-5">

                    <div>
                      <p className="text-xs font-bold tracking-[3px] text-blue-400">
                        YOUR PROJECT
                      </p>

                      <h2 className="mt-2 text-xl font-bold text-white">
                        Let's Get Started
                      </h2>
                    </div>

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/15">
                      <FileText className="h-7 w-7 text-blue-300" />
                    </div>

                  </div>

                  <div className="mt-6 space-y-5">

                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                        <Briefcase className="h-5 w-5" />
                      </div>

                      <div>
                        <p className="text-sm font-bold text-white">
                          Tell Us Your Requirements
                        </p>
                        <p className="mt-1 text-xs text-blue-200/60">
                          Share your project details
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                        <ShieldCheck className="h-5 w-5" />
                      </div>

                      <div>
                        <p className="text-sm font-bold text-white">
                          Get Expert Guidance
                        </p>
                        <p className="mt-1 text-xs text-blue-200/60">
                          Professional solutions for your needs
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-400/10 text-green-300">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>

                      <div>
                        <p className="text-sm font-bold text-white">
                          Receive Your Quote
                        </p>
                        <p className="mt-1 text-xs text-blue-200/60">
                          Get a customized project estimate
                        </p>
                      </div>
                    </div>

                  </div>

                  <div className="mt-7 rounded-xl border border-blue-400/20 bg-[#192A50] p-4">
                    <p className="text-xs font-semibold text-blue-200">
                      HAVE A PROJECT IN MIND?
                    </p>

                    <p className="mt-2 text-sm leading-relaxed text-white">
                      We're ready to help you find the right technology
                      solution.
                    </p>
                  </div>

                </div>

                {/* Floating Badge */}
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

        {/* ================= QUOTE FORM SECTION ================= */}
        <section className="px-4 py-16 sm:px-6 lg:px-8 md:py-20">

          <div className="mx-auto max-w-7xl">

            {/* Section Heading */}
            <div className="mx-auto mb-12 max-w-2xl text-center">

              <span className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
                GET STARTED
              </span>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102044] md:text-4xl">
                Request a Custom Quote
              </h2>

              <p className="mt-4 text-base leading-7 text-slate-500">
                Share your requirements with us. Our team will help you
                find the right solution for your business or project.
              </p>

              <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

            </div>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

              {/* FORM */}
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/40 lg:col-span-2">

                {/* Form Header */}
                <div className="border-b border-slate-100 bg-gradient-to-r from-[#F8FAFF] to-white px-6 py-6 md:px-8">

                  <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600">
                      <Briefcase className="h-5 w-5" />
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-[#102044]">
                        Project Information
                      </h2>

                      <p className="mt-1 text-xs text-slate-500">
                        Fill out the form below to request your quote.
                      </p>
                    </div>

                  </div>
                </div>

                <div className="p-6 md:p-8">

                  {/* Status Alert */}
                  {status.type && (
                    <div
                      className={`mb-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                        status.type === "success"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                          : "border-red-200 bg-red-50 text-red-800"
                      }`}
                    >
                      {status.type === "success" ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                      )}

                      <span>{status.message}</span>
                    </div>
                  )}

                  <form
                    onSubmit={handleFormSubmit}
                    className="space-y-6"
                  >

                    {/* Name Fields */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                      <div>
                        <label className={labelClass}>
                          First Name *
                        </label>

                        <input
                          type="text"
                          name="firstName"
                          required
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder="Enter first name"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>
                          Last Name *
                        </label>

                        <input
                          type="text"
                          name="lastName"
                          required
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Enter last name"
                          className={inputClass}
                        />
                      </div>

                    </div>

                    {/* Email */}
                    <div>
                      <label className={labelClass}>
                        Email Address *
                      </label>

                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="name@company.com"
                        className={inputClass}
                      />
                    </div>

                    {/* Service Selection */}
                    <div>
                      <label className={labelClass}>
                        Select a Service *
                      </label>

                      <div className="relative">

                        <select
                          name="serviceId"
                          required
                          value={formData.serviceId}
                          onChange={handleInputChange}
                          disabled={loadingServices}
                          className={`${inputClass} appearance-none pr-12`}
                        >
                          <option value="" disabled>
                            {loadingServices
                              ? "Loading services..."
                              : "Choose your required service"}
                          </option>

                          {services.map((srv) => (
                            <option key={srv.id} value={srv.id}>
                              {srv.heading}
                            </option>
                          ))}
                        </select>

                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center border-l border-slate-200 px-4 text-slate-400">
                          <svg
                            className="h-4 w-4 fill-current"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                          </svg>
                        </div>

                      </div>
                    </div>

                    {/* Mobile */}
                    <div>
                      <label className={labelClass}>
                        Mobile Number *
                      </label>

                      <input
                        type="tel"
                        name="mobileNumber"
                        required
                        value={formData.mobileNumber}
                        onChange={handleInputChange}
                        placeholder="+92 3XX XXXXXXX"
                        className={inputClass}
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className={labelClass}>
                        Project Details / Requirements *
                      </label>

                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us about your project, requirements, installation needs or any questions..."
                        className={`${inputClass} resize-none leading-relaxed`}
                      />
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      disabled={submitting || loadingServices}
                      className="group h-12 w-full rounded-xl bg-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-blue-600/30 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50"
                    >
                      <Send className="mr-2 h-4 w-4" />

                      {submitting
                        ? "Submitting Your Request..."
                        : "Submit Quote Request"}

                      {!submitting && (
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      )}
                    </Button>

                    <p className="text-center text-xs text-slate-400">
                      Your information will be used to respond to your
                      quotation request.
                    </p>

                  </form>
                </div>
              </div>

              {/* RIGHT SIDEBAR */}
              <div className="space-y-6">

                {/* Contact Details */}
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-lg shadow-slate-200/40">

                  <div className="bg-gradient-to-br from-[#0D1B3D] to-[#1B3970] p-6">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-300/20 bg-blue-400/15 text-blue-300">
                      <Building2 className="h-6 w-6" />
                    </div>

                    <h2 className="mt-4 text-xl font-bold text-white">
                      Contact Information
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-blue-100/70">
                      Need assistance? Get in touch with our team.
                    </p>

                  </div>

                  <div className="space-y-6 p-6">

                    {/* Location */}
                    <div className="flex gap-4">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <MapPin className="h-5 w-5" />
                      </div>

                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                          Location
                        </h4>

                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          Islamabad, Pakistan
                        </p>
                      </div>

                    </div>

                    {/* Phone */}
                    <div className="flex gap-4">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <PhoneCall className="h-5 w-5" />
                      </div>

                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                          Phone Number
                        </h4>

                        <a
                          href="tel:+92336518240"
                          className="mt-1 block text-sm text-slate-500 transition hover:text-blue-600"
                        >
                          +92-336-518240
                        </a>
                      </div>

                    </div>

                    {/* Email */}
                    <div className="flex gap-4">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Mail className="h-5 w-5" />
                      </div>

                      <div className="min-w-0">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                          Email Address
                        </h4>

                        <a
                          href="mailto:info@aftechnologies.pk"
                          className="mt-1 block break-all text-sm text-slate-500 transition hover:text-blue-600"
                        >
                          info@aftechnologies.pk
                        </a>
                      </div>

                    </div>

                  </div>
                </div>

                {/* Support Card */}
                <div className="rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#102044] to-[#1B3970] p-6 shadow-lg shadow-blue-950/10">

                  <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/15 text-blue-300">
                      <Clock className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
                        Need Assistance?
                      </p>

                      <h3 className="mt-1 text-base font-bold text-white">
                        We're Here to Help
                      </h3>
                    </div>

                  </div>

                  <p className="mt-4 text-sm leading-6 text-blue-100/70">
                    Contact our team for information about our products,
                    services and customized technology solutions.
                  </p>

                  <a
                    href="mailto:info@aftechnologies.pk"
                    className="mt-5 flex items-center justify-between rounded-xl border border-blue-300/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Contact Our Team
                    <ArrowRight className="h-4 w-4 text-blue-300" />
                  </a>

                </div>

              </div>

            </div>
          </div>
        </section>
      </main>
    </>
  );
}
