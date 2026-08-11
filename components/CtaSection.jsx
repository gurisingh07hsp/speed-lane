import Link from "next/link";

export default function CtaSection() {
  return (
    <section className="w-full px-6 py-16 md:px-10 mt-10">
      <div className="mx-auto max-w-6xl">
        <div
          className="relative overflow-hidden rounded-2xl px-6 py-16 md:px-16 md:py-20 text-center"
          style={{
            background:
              "linear-gradient(180deg, #141C3A 0%, #1A2352 50%, #141C3A 100%)",
          }}
        >
          {/* Background dot pattern */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle, #3A58D0 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Bottom gradient glow */}
          <div
            className="absolute left-1/2 -translate-x-1/2 bottom-0 w-3/4 h-1/2 blur-3xl opacity-40"
            style={{
              background:
                "radial-gradient(ellipse at bottom, #5B6FE7 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10">
            {/* Top pill tag */}
            <div className="inline-flex items-center gap-2 rounded-md border border-indigo-400/40 bg-indigo-500/10 px-5 py-2">
              <span className="w-2.5 h-2.5 rounded-sm bg-indigo-400" />
              <span className="text-xs font-semibold tracking-[0.2em] text-indigo-200 uppercase">
                Get Started Today
              </span>
            </div>

            {/* Heading */}
            <h2 className="mt-8 text-4xl font-extrabold leading-tight text-white md:text-6xl lg:text-7xl">
              Ready to hit the road?
            </h2>

            {/* Subheading */}
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-indigo-200/80 md:text-xl">
              Join 50,000+ satisfied customers who trust Speed Lane for
              their rental needs. Your next adventure starts here.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/our-cars"
                className="group inline-flex items-center gap-2 rounded-sm bg-white px-10 py-4 text-base font-bold text-[#141C3A] transition hover:bg-gray-100"
              >
                BROWSE OUR FLEET
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition group-hover:translate-x-1"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm border border-indigo-400/60 bg-transparent px-10 py-4 text-base font-bold text-white transition hover:bg-indigo-500/20"
              >
                CONTACT US
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
