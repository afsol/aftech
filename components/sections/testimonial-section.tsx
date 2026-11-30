
'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
import 'swiper/css/pagination';

type Review = {
  id: number;
  author_name: string;
  rating: number;
  text: string;
  review_date: string;
  user_avatar: string | null;
};

function GoogleIcon({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className}>
      <path fill="#4285F4" d="M43.6 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11c-.5 2.7-2.1 5-4.5 6.5v5.5h7.3c4.3-4 6.8-9.7 6.8-16.5z"/>
      <path fill="#34A853" d="M24 44c6.2 0 11.4-2 15.2-5.5l-7.3-5.5c-2 1.3-4.6 2.1-7.9 2.1-6.1 0-11.3-4.1-13.2-9.6H3.2v5.7C7 38.5 15 44 24 44z"/>
      <path fill="#FBBC05" d="M10.8 25.5a14.4 14.4 0 010-9V10.8H3.2a24 24 0 000 20.4l7.6-5.7z"/>
      <path fill="#EA4335" d="M24 9.5c3.4 0 6.5 1.2 8.9 3.5l6.6-6.6C35.5 2.5 30.2 0 24 0 15 0 7 5.5 3.2 13.5l7.6 5.7C12.7 13.6 17.9 9.5 24 9.5z"/>
    </svg>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: Math.min(5, Math.max(0, Number(rating) || 0)) }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-5 h-5 text-[#FABB05]"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  );
}

function ReviewSkeleton() {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-[360px_minmax(0,1fr)] gap-10 items-center">

          <div className="space-y-5 animate-pulse">
            <div className="h-10 w-36 bg-slate-200 rounded" />
            <div className="h-8 w-full bg-slate-200 rounded" />
            <div className="h-4 w-full bg-slate-200 rounded" />
            <div className="h-4 w-4/5 bg-slate-200 rounded" />

            <div className="bg-white border rounded-2xl p-6 space-y-4">
              <div className="h-12 w-32 bg-slate-200 rounded" />
              <div className="h-5 w-40 bg-slate-200 rounded" />
              <div className="h-4 w-52 bg-slate-200 rounded" />
            </div>

            <div className="h-14 w-full bg-slate-200 rounded-xl" />
          </div>

          <div className="bg-white border border-slate-100 shadow-sm rounded-3xl p-8 md:p-10 animate-pulse">
            <div className="flex gap-4 mb-8">
              <div className="w-14 h-14 bg-slate-200 rounded-full" />
              <div className="space-y-3 pt-2">
                <div className="h-4 w-40 bg-slate-200 rounded" />
                <div className="h-3 w-24 bg-slate-200 rounded" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="h-4 bg-slate-200 rounded" />
              <div className="h-4 bg-slate-200 rounded" />
              <div className="h-4 w-4/5 bg-slate-200 rounded" />
              <div className="h-4 w-3/5 bg-slate-200 rounded" />
            </div>

            <div className="border-t border-slate-100 mt-10 pt-6 flex justify-between">
              <div className="h-4 w-28 bg-slate-200 rounded" />
              <div className="h-4 w-20 bg-slate-200 rounded" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const headers = {
          'X-API-KEY': process.env.NEXT_PUBLIC_X_API_KEY,
        };

        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/google-reviews`,
          { headers }
        );

        if (response.data.status) {
          setTestimonials(response.data.data || []);
        }
      } catch (error) {
        console.error('Failed to fetch Google reviews:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  if (loading) return <ReviewSkeleton />;
  if (!testimonials.length) return null;

  const averageRating =
    testimonials.reduce((sum, item) => sum + (Number(item.rating) || 0), 0) /
    testimonials.length;

  return (
    <section className="relative py-20 md:py-24 bg-[#F8FAFC] overflow-hidden">

      {/* Background */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-100/50 rounded-full blur-[100px]" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-100/40 rounded-full blur-[100px]" />

      <div className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[radial-gradient(#0F172A_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="container mx-auto px-4 relative z-10">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-2 rounded-full bg-blue-50 text-[#0D6EFD] text-xs font-bold uppercase tracking-[0.18em] mb-4">
            What Our Clients Say
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1E293B] tracking-tight mb-5">
            Experiences That Build Trust
          </h2>

          <p className="text-[#64748B] max-w-2xl mx-auto leading-relaxed">
            We take pride in delivering reliable solutions and exceptional
            service. Here is what our valued customers say about AF Technologies.
          </p>
        </div>

        {/* Layout */}
        <div className="grid lg:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[380px_minmax(0,1fr)] gap-8 lg:gap-12 items-stretch">

          {/* Left panel */}
          <div className="flex flex-col justify-center">

            <div className="flex items-center gap-3 mb-6">
              <GoogleIcon className="w-10 h-10" />
              <div>
                <div className="text-xl font-bold text-slate-800">Google Reviews</div>
                <div className="text-xs text-slate-400">Verified customer feedback</div>
              </div>
            </div>

            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-800 leading-tight mb-4">
              Real people.
              <span className="text-[#0D6EFD]"> Real experiences.</span>
            </h3>

            <p className="text-slate-500 leading-relaxed text-sm md:text-base mb-8">
              Discover why customers trust AF Technologies for their security,
              solar and technology needs. Your satisfaction is what drives us.
            </p>

            {/* Google CTA */}
            <a
              href="https://www.google.com/search?q=AF+Technologies+Security+Solutions+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-3 w-full rounded-xl bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white py-4 px-5 font-semibold shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1"
            >
              <GoogleIcon className="w-8 h-8" />
              <span>Read Reviews on Google</span>
            </a>

          </div>

          {/* Right panel */}
          <div className="min-w-0 relative">

            <Swiper
              onSwiper={setSwiper}
              slidesPerView={1}
              spaceBetween={20}
              loop={testimonials.length > 1}
              autoplay={{
                delay: 6000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{
                clickable: true,
              }}
              modules={[Pagination, Autoplay]}
              className="review-slider h-full"
            >
              {testimonials.map((item) => (
                <SwiperSlide key={item.id} className="!h-auto">

                  <div className="relative h-full min-h-[360px] md:min-h-[390px] bg-white border border-slate-100 rounded-3xl p-7 md:p-10 lg:p-12 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.14)] flex flex-col justify-between overflow-hidden">

                    {/* Quote decoration */}
                    <div className="absolute right-7 top-4 text-[140px] font-serif leading-none text-blue-50 select-none pointer-events-none">
                      “
                    </div>

                    <div className="relative z-10">

                      <div className="flex flex-wrap items-center gap-3 mb-8">
                        <Stars rating={item.rating} />
                        <span className="text-sm font-semibold text-slate-400">
                          {Number(item.rating).toFixed(1)}
                        </span>

                        <div className="ml-auto flex items-center gap-2">
                          <GoogleIcon className="w-6 h-6" />
                          <span className="text-xs text-slate-400 font-medium">
                            Google
                          </span>
                        </div>
                      </div>

                      <p className="text-slate-600 text-base md:text-lg leading-8 font-medium italic break-words whitespace-normal [overflow-wrap:anywhere]">
                        {item.text
                          ? `"${item.text}"`
                          : 'Customer feedback is important to us. Thank you for choosing AF Technologies.'}
                      </p>
                    </div>

                    {/* Author */}
                    <div className="mt-10 pt-7 border-t border-slate-100 flex items-center gap-4 relative z-10">

                      {item.user_avatar ? (
                        <img
                          src={item.user_avatar}
                          alt=""
                          loading="lazy"
                          className="w-14 h-14 rounded-full object-cover border-2 border-slate-100 shrink-0"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-full bg-blue-50 text-[#0D6EFD] flex items-center justify-center font-bold text-xl shrink-0">
                          {item.author_name?.charAt(0)?.toUpperCase() || 'G'}
                        </div>
                      )}

                      <div className="min-w-0">
                        <h4 className="text-slate-800 font-bold text-base truncate">
                          {item.author_name}
                        </h4>

                        <p className="text-slate-400 text-sm mt-1">
                          Google Customer
                        </p>
                      </div>

                      <div className="ml-auto hidden sm:block">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-green-600 bg-green-50 border border-green-100 px-3 py-2 rounded-full">
                          <span className="w-2 h-2 rounded-full bg-green-500" />
                          Customer Review
                        </span>
                      </div>

                    </div>

                  </div>

                </SwiperSlide>
              ))}
            </Swiper>

            {/* Slider controls */}
            <div className="flex items-center justify-between mt-6">

              <div className="review-pagination" />

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => swiper?.slidePrev()}
                  aria-label="Previous review"
                  className="w-12 h-12 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-[#0D6EFD] hover:text-white hover:border-[#0D6EFD] shadow-sm transition-all duration-300 flex items-center justify-center"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                    <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() => swiper?.slideNext()}
                  aria-label="Next review"
                  className="w-12 h-12 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-[#0D6EFD] hover:text-white hover:border-[#0D6EFD] shadow-sm transition-all duration-300 flex items-center justify-center"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                    <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Swiper styling */}
      <style jsx global>{`
        .review-slider {
          width: 100%;
          min-width: 0;
          overflow: hidden;
        }

        .review-slider .swiper-pagination {
          position: relative;
          inset: auto;
          display: flex;
          align-items: center;
          gap: 6px;
          width: auto;
        }

        .review-slider .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: #cbd5e1;
          opacity: 1;
          transition: all 0.3s ease;
        }

        .review-slider .swiper-pagination-bullet-active {
          width: 24px;
          border-radius: 8px;
          background: #0D6EFD;
        }
      `}</style>

    </section>
  );
}
