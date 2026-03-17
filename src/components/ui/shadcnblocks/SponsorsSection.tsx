// components/SponsorsSection.tsx
import React from "react";

type Sponsor = {
  image: string;
  name: string;
  // You can later add: url?: string; category?: 'title' | 'gold' | etc.
};

const sponsors: Sponsor[] = [
  { image: "/sponlogo/sponlogo.png", name: "TITLE SPONSOR" },
  // { image: "/sponlogo/sponlogo2.png", name: "GIFTING SPONSOR" },
  // Add more real sponsors here
  // { image: "/sponlogo/sponlogo3.png", name: "Brand 3" },
];

export function SponsorsSection() {
  return (
    <section id="sponsors" className="py-24 sm:py-32 bg-black text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading block – matches Schedule style */}
        <div className="max-w-2xl mb-14 sm:mb-20">
          <span className="text-xs tracking-[0.15em] uppercase text-[#FF2B06] mb-3 block">
            Partners & Sponsors
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our Sponsors
          </h2>
          <p className="text-base sm:text-lg text-white/40">
            We’re grateful to the forward-thinking organizations making this day
            possible.
          </p>
        </div>
        {/* Sponsor Cards Grid */}
        <div className="flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8 sm:gap-12 w-full md:w-fit">
            {sponsors.map((sponsor) => (
              <div
                key={sponsor.name}
                className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl p-8 sm:p-10 md:p-16 flex flex-col items-center justify-center min-h-64 sm:min-h-72 transition-all duration-500 hover:border-[#FF2B06]/50 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/[0.05] hover:shadow-lg hover:shadow-[#FF2B06]/10"
              >
                {/* Accent line on top */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-transparent via-[#FF2B06] to-transparent rounded-full group-hover:w-20 transition-all duration-500" />

                {/* Logo container with enhanced sizing */}
                <div className="flex items-center justify-center mb-6 h-32 sm:h-40">
                  <img
                    src={sponsor.image}
                    alt={`${sponsor.name} logo`}
                    className="max-h-28 sm:max-h-36 w-auto object-contain transition-all duration-500 group-hover:drop-shadow-[0_0_20px_rgba(255,43,6,0.5)] group-hover:scale-110"
                    loading="lazy"
                  />
                </div>

                {/* Sponsor name */}
                <h3 className="text-lg sm:text-xl font-semibold text-white text-center transition-colors duration-300 group-hover:text-[#FF2B06]">
                  {sponsor.name}
                </h3>

                {/* Subtle bottom accent */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-transparent via-[#FF2B06]/40 to-transparent rounded-full group-hover:opacity-0 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>
        {/* Optional footer note / CTA
        <p className="text-xs sm:text-sm text-white/30 text-center mt-16 sm:mt-20">
          Interested in sponsoring or partnering? Reach out →{" "}
          <a
            href="mailto:sponsor@your-event.com"
            className="text-[#FF2B06] hover:text-[#FF4D33] transition-colors"
          >
            sponsor@your-event.com
          </a>
        </p>
        <p className="text-xs text-white/20 text-center mt-6">
          Logos & partnerships subject to confirmation.
        </p> */}
      </div>
    </section>
  );
}
