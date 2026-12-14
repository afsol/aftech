
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

type Service = {
  id: number;
  heading: string;
  tag_line: string;
  image?: string | null;
  image_url?: string | null;
};

const FALLBACK_IMAGE =
  "https://admin.aftechnologies.pk/assets/adminassests/images/image-not-found.webp";

export default function ServicesHero() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/services`, {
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

  return (
    <section id="services" className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION HEADING */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Professional Services
          </h2>

          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
            From security surveillance to renewable energy solutions, we provide
            comprehensive installation and maintenance services.
          </p>
        </div>

        {/* LOADING SKELETON */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="aspect-[4/4.5] rounded-lg bg-gray-200 animate-pulse"
              />
            ))}
          </div>
        ) : (
          /* SERVICES GRID */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6  object-contain">

            {services.map((service) => {
              const isHovered = hovered === service.id;
              const image = service.image_url || service.image || FALLBACK_IMAGE;

              return (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  onMouseEnter={() => setHovered(service.id)}
                  onMouseLeave={() => setHovered(null)}
                  className="group relative overflow-hidden rounded-lg bg-gray-200 shadow-md aspect-[4/4.5] cursor-pointer"
                >
                  {/* SERVICE IMAGE */}
                  <img
                    src={image}
                    alt={service.heading}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="absolute inset-0 w-full h-full object-fill
                    transition-transform duration-700
                    group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08142F]/90 via-[#102044]/30 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* DARK GRADIENT OVERLAY */}
                  <div
                    className={`
                      absolute inset-0 bg-gradient-to-t
                      from-black/85 via-black/30 to-transparent
                      transition-opacity duration-500
                      opacity-0 group-hover:opacity-100
                      max-sm:opacity-100
                    `}
                  />

                  {/* HEADING & TAGLINE */}
                  <div
                    className={`
                      absolute bottom-0 left-0 right-0 p-5 md:p-6
                      transition-all duration-500
                      opacity-0 translate-y-5
                      group-hover:opacity-100
                      group-hover:translate-y-0
                      max-sm:opacity-100
                      max-sm:translate-y-0
                    `}
                  >
                    <h3 className="text-white text-xl md:text-2xl font-bold leading-tight">
                      {service.heading}
                    </h3>

                    <p className="text-white/85 text-sm md:text-base mt-2 leading-relaxed">
                      {service.tag_line}
                    </p>
                  </div>
                </Link>
              );
            })}

          </div>
        )}

        {!loading && services.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            No services available.
          </p>
        )}

      </div>
    </section>
  );
}
