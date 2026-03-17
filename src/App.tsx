import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { Loader } from "./components/Loader";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Speakers } from "./components/Speakers";
import { Schedule } from "./components/Schedule";
import { Venue } from "./components/Venue";
import { Gallery } from "./components/Gallery";
import { Register } from "./components/Register";
import { Footer } from "./components/Footer";
import { SpeakerShowcase } from "./components/SpeakerShowcase";
import CTA from "./components/ui/shadcnblocks/cta";
import Team from "./components/ui/shadcnblocks/team";
import { SponsorsSection } from "./components/ui/shadcnblocks/SponsorsSection";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {isLoading && <Loader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div
        className={`min-h-screen bg-black ${isLoading ? "overflow-hidden h-screen" : ""}`}
      >
        {/*
          Heeader is alwaysssss rendered (even while loading) so that GSAP in Hero.tsx
          can query it via document.querySelector("header") and animate it in.
          It starts visually hidden via GSAP's initial set (opacity: 0, y: -20).
        */}
        <Header />

        <main>
          <Hero />
          <About />
          {/* <Speakers /> */}
          <SpeakerShowcase />
          <Team />
          <Schedule />
          <Venue />
          <Gallery />
          <CTA />
          <SponsorsSection />
          {/* <Register /> */}
        </main>
        <Footer />
      </div>
    </>
  );
}
