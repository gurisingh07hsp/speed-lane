import { Star, ArrowLeft, ArrowRight } from "lucide-react";

export default function TestimonialSection() {
  return (
    <section className="w-full px-6 py-16 md:px-10 mt-10">
      <div className="mx-auto max-w-6xl">
        {/* Heading row */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              Why Rent With Swift Drive?
            </p>
            <h2 className="mt-2 max-w-xl text-3xl font-semibold leading-tight text-gray-900 md:text-[44px]">
              We make car rental simple and stress-free.
            </h2>
          </div>

          <button className="shrink-0 md:block hidden cursor-pointer rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
            View All Reviews
          </button>
        </div>

        {/* Testimonial content */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:items-center">
          <div className="h-80 w-full rounded-xl bg-gray-300" />

          <div>
            <h3 className="text-xl font-bold text-gray-900">
              An Absolute Game-Changer!
            </h3>

            <p className="mt-4 text-base leading-relaxed text-gray-600">
              &quot;I&apos;ve rented cars from various services, but Swift
              Drive exceeded all expectations! The booking was seamless, the
              car was spotless, and the staff was incredibly helpful.
              I&apos;ll definitely rent again!&quot;
            </p>

            <div className="mt-5 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={22}
                  className="fill-amber-400 text-amber-400"
                />
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 shrink-0 rounded-full bg-gray-300" />
                <div>
                  <p className="text-sm font-bold text-gray-900">Sarah M.</p>
                  <p className="text-xs text-gray-500">Business Traveler</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button className="flex h-9 cursor-pointer w-9 items-center justify-center rounded-full border border-blue-600 text-blue-600 transition hover:bg-blue-50">
                  <ArrowLeft size={16} />
                </button>
                <button className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700">
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
            <button className="shrink-0 md:hidden max-w-48 mx-auto block cursor-pointer rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
            View All Reviews
          </button>
        </div>
      </div>
    </section>
  );
}