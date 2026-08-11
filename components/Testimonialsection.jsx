"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    title: "An Absolute Game-Changer!",
    quote:
      "I've rented cars from various services, but Speed Lane exceeded all expectations! The booking was seamless, the car was spotless, and the staff was incredibly helpful. I'll definitely rent again!",
    rating: 5,
    name: "Sarah Mitchell",
    role: "Business Traveler",
  },
  {
    id: 2,
    title: "Perfect for Our Family Trip",
    quote:
      "Rented an SUV for our family road trip and it couldn't have gone better. The car was well-maintained, the pickup was super quick, and the price was very fair. Highly recommend!",
    rating: 5,
    name: "James Rodriguez",
    role: "Family Vacationer",
  },
  {
    id: 3,
    title: "Luxury at Affordable Prices",
    quote:
      "I was blown away by the quality of the luxury car I rented. It felt brand new inside and out. The process was straightforward and the customer support was excellent 24/7.",
    rating: 5,
    name: "Emily Chen",
    role: "Wedding & Events",
  },
  {
    id: 4,
    title: "Fastest Booking Experience Ever",
    quote:
      "Literally booked a car in under 2 minutes on my phone. Arrived at the location and the keys were ready. No paperwork hassle, no hidden fees. This is how car rental should be!",
    rating: 5,
    name: "Marcus Thompson",
    role: "Frequent Renter",
  },
];

export default function TestimonialSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = testimonials[activeIdx];

  const goPrev = () =>
    setActiveIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const goNext = () => setActiveIdx((i) => (i + 1) % testimonials.length);

  return (
    <section className="w-full bg-gray-50 px-6 py-16 md:px-10 mt-10">
      <div className="mx-auto max-w-6xl">
        {/* Heading row */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              What Our Customers Say
            </p>
            <h2 className="mt-2 max-w-xl text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
              Trusted by 10,000+ happy drivers
            </h2>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/contact"
              className="rounded-md cursor-pointer bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              View All Reviews
            </Link>
          </div>
        </div>

        {/* Featured testimonial */}
        <div className="mt-10 rounded-2xl bg-white border border-gray-100 p-6 md:p-10 shadow-sm">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[340px_1fr] md:items-center">
            {/* Image / Quote Block */}
            <div className="relative">
              <div className="h-72 md:h-80 w-full rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, #fff 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Quote size={80} className="text-white/30" />
                </div>
              </div>
              {/* User card overlay */}
              <div className="absolute -bottom-5 left-5 right-5 md:left-auto md:right-5 md:w-[85%] rounded-xl bg-white p-4 shadow-lg border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                    {current.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      {current.name}
                    </p>
                    <p className="text-xs text-gray-500">{current.role}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="md:pl-6 md:pt-8">
              <h3 className="text-2xl font-bold text-gray-900">
                {current.title}
              </h3>

              <div className="mt-4 flex items-center gap-1">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
                <span className="ml-2 text-sm text-gray-500">
                  5.0 rating · {10000 + current.id * 37}+ reviews
                </span>
              </div>

              <p className="mt-5 text-base leading-relaxed text-gray-600 md:text-lg">
                &ldquo;{current.quote}&rdquo;
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={goPrev}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-blue-600 text-blue-600 transition hover:bg-blue-50"
                    aria-label="Previous testimonial"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="19" y1="12" x2="5" y2="12" />
                      <polyline points="12 19 5 12 12 5" />
                    </svg>
                  </button>
                  <button
                    onClick={goNext}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
                    aria-label="Next testimonial"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                  <div className="flex items-center gap-2 ml-2">
                    {testimonials.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveIdx(idx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === activeIdx
                            ? "w-8 bg-blue-600"
                            : "w-2 bg-gray-300 hover:bg-gray-400"
                        }`}
                        aria-label={`Go to testimonial ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>

                <button className="md:hidden rounded-md cursor-pointer bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 w-full sm:w-auto">
                  View All Reviews
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Small testimonial card grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.slice(1).map((t, i) => (
            <div
              key={t.id}
              onClick={() => setActiveIdx(i + 1)}
              className="rounded-xl bg-white p-6 border border-gray-100 shadow-sm hover:shadow-md transition cursor-pointer"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star
                    key={si}
                    size={14}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <h4 className="text-base font-bold text-gray-900 line-clamp-1">
                {t.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 line-clamp-3">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">
                    {t.name}
                  </p>
                  <p className="text-[11px] text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social proof stats */}
        <div className="mt-14 rounded-xl bg-blue-600 px-6 py-8 md:px-10 md:py-10">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { value: "10K+", label: "Happy Customers" },
              { value: "4.9/5", label: "Average Rating" },
              { value: "500+", label: "Premium Cars" },
              { value: "24/7", label: "Support Available" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-extrabold text-white md:text-4xl">
                  {s.value}
                </p>
                <p className="mt-2 text-sm font-medium text-blue-100">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
