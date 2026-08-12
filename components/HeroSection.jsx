import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="w-full bg-white px-6 py-10 md:px-10 md:py-14">
      <div className="mx-auto max-w-7xl">
        {/* ===== Mobile layout (< md) ===== */}
        <div className="flex flex-col md:hidden">
          <h1 className="text-center text-3xl font-extrabold leading-tight text-gray-900">
            Seamless Affordable and Reliable Car Rentals for Your Journey!
          </h1>

          <div className="mt-6 h-56 w-full rounded-md">
            <img src={'/hero.jpg'} alt="Hero Image" className="w-full h-full"/>
          </div>

          <div className="mt-5 flex items-center gap-2">
            <span className="text-base font-semibold text-gray-900">
              Book in minutes, drive in style!
            </span>
            <ArrowIcon />
          </div>

          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            Find the perfect ride for your trip with our premium fleet,
            competitive pricing, and hassle-free booking. Whether it&apos;s
            for business or leisure, we have the right car for you!
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <button className="w-full rounded-md cursor-pointer bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
              Book Your Car Now
            </button>
            <button className="w-full cursor-pointer rounded-md border border-blue-600 bg-white px-6 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50">
              Check Availability
            </button>
          </div>
        </div>

        {/* ===== Desktop layout (>= md) ===== */}
        <div className="hidden md:block">
          <div className="flex items-start justify-between gap-8">
            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight text-gray-900 lg:text-5xl">
              Seamless Affordable
            </h1>

            <div className="mt-2 flex shrink-0 items-center gap-2 whitespace-nowrap">
              <span className="text-base font-semibold text-gray-900">
                Book in minutes, drive in style!
              </span>
              <ArrowIcon />
            </div>
          </div>
           <h1 className="text-4xl font-extrabold leading-tight text-gray-900 lg:text-5xl">
              and Reliable Car Rentals for Your Journey!
            </h1>

          <div className="mt-6 flex items-start justify-between gap-8">
            <p className="max-w-md text-sm leading-relaxed text-gray-600">
              Find the perfect ride for your trip with our premium fleet,
              competitive pricing, and hassle-free booking. Whether it&apos;s
              for business or leisure, we have the right car for you!
            </p>

            <div className="flex shrink-0 gap-3">
              <button className="rounded-md cursor-pointer bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
                Book Your Car Now
              </button>
              <button className="rounded-md cursor-pointer border border-blue-600 bg-white px-6 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50">
                Check Availability
              </button>
            </div>
          </div>

          <div className="mt-8 h-96 w-full rounded-md lg:h-180" >
             <img src={'/hero.jpg'} alt="Hero Image" className="w-full h-full"/>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-blue-600">
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-600"
      >
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    </span>
  );
}