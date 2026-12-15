
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

const FALLBACK_IMAGE =
  "https://admin.aftechnologies.pk/assets/adminassests/images/image-not-found.webp";
  
type Service = {
  id: number;
  heading: string;
  tag_line: string;
  short_discription: string | null;
  image?: string | null;
  image_url?: string | null;
};

export default function HomeServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/services-home`, {
        headers: {
          "X-API-KEY": process.env.NEXT_PUBLIC_X_API_KEY,
        },
      })
      .then((res) => {
        setServices(res.data.data || []);
      })
      .catch((err) => {
        console.error("Services API error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Loading skeleton
  if (loading) {
    return (
      <section className="py-20 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="animate-pulse space-y-5">
            <div className="h-4 w-24 bg-gray-300 rounded" />
            <div className="h-12 w-3/4 bg-gray-300 rounded" />
            <div className="h-4 w-full bg-gray-300 rounded" />
            <div className="h-4 w-5/6 bg-gray-300 rounded" />
          </div>

          <div className="grid grid-cols-2 gap-5">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-64 bg-gray-300 rounded-lg animate-pulse"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 md:py-28 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-5">

            <span className="text-sm font-semibold tracking-[5px] text-gray-700 uppercase">
              Service
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mt-3 mb-5">
              Need Amazing
              <br />
              Services?
            </h2>

            <p className="text-gray-600 text-sm md:text-base leading-7 mb-7">
              Discover our professional services designed to provide
              reliable, innovative and effective solutions for your
              business. We focus on quality, performance and customer
              satisfaction.
            </p>

            <Link
              href="/services"
              className="inline-flex items-center justify-center px-9 py-3
              bg-blue-600 hover:bg-blue-700 text-white font-semibold
              tracking-wider text-sm transition-all duration-300 rounded-sm"
            >
              LEARN MORE
            </Link>

          </div>

          {/* RIGHT SERVICES IMAGES */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-0 md:gap-6">

              {services.slice(0, 4).map((service, index) => {
                const isHovered = hovered === service.id;
                const image = service.image_url || service.image || "";

                return (
                  <Link
                    href={`/services/${service.id}`}
                    key={service.id}
                    onMouseEnter={() => setHovered(service.id)}
                    onMouseLeave={() => setHovered(null)}
                    aria-label={`View ${service.heading} service details`}
                    className={`
                      group relative block overflow-hidden
                      rounded-lg bg-gray-200 shadow-lg
                      aspect-[4/4.5]
                      ${index % 2 === 0 ? "sm:translate-y-0" : "sm:translate-y-10"}
                    `}
                  >
                    {image && (
                      <img
                        src={image}
                        alt={service.heading}
                        className="absolute inset-0 w-full transition-transform duration-700 group-hover:scale-110"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08142F]/90 via-[#102044]/30 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                    <div
                      className={`absolute inset-0 bg-gradient-to-t
                      from-black/80 via-black/20 to-transparent
                      transition-opacity duration-500
                      ${isHovered ? "opacity-100" : "opacity-0"}`}
                    />

                    <div
                      className={`absolute bottom-0 left-0 right-0 p-6
                      transition-all duration-500
                      ${isHovered
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-5"}`}
                    >
                      <h3 className="text-white text-xl md:text-2xl font-bold">
                        {service.heading}
                      </h3>

                      <p className="text-white/80 text-sm mt-2">
                        {service.tag_line}
                      </p>
                    </div>
                  </Link>
                );
              })}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
