import { useEffect, useRef } from "react";
import { Calendar, MapPin, ArrowDown, ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ButtonWithIconDemo from "./ui/ButtonWithIcon";
import Particles from "./ui/Particles";
import { AnimatedGridPattern } from "./ui/shadcnblocks/AnimatedGridPatternDemo";
import { cn } from "../lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // The large "splash" logo rendered in fixed position
  const splashLogoRef = useRef<HTMLImageElement>(null);

  // The natural logo slot inside the hero content (invisible anchor)
  const logoAnchorRef = useRef<HTMLImageElement>(null);

  // Content elements
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = document.querySelector("header") as HTMLElement | null;
    const anchor = logoAnchorRef.current;
    const splash = splashLogoRef.current;
    const section = sectionRef.current;

    if (!splash || !anchor || !section) {
      console.warn("Required refs not found for hero animation");
      return;
    }

    let ctx: ReturnType<typeof gsap.context>;

    const init = () => {
      ctx = gsap.context(() => {
        // ── Initial states ─────────────────────────────────────────────────────

        // Header: hidden
        if (header) {
          gsap.set(header, { opacity: 0, y: -16, pointerEvents: "none" });
        }

        // Content items: hidden
        gsap.set(
          [
            taglineRef.current,
            headlineRef.current,
            descRef.current,
            metaRef.current,
            ctaRef.current,
          ],
          { opacity: 0, y: 28 },
        );

        // Anchor logo: always invisible — positional reference only
        gsap.set(anchor, { opacity: 0 });

        // Splash logo: centered, large, fixed
        // Responsive scale: smaller on mobile, larger on desktop
        const isMobile = window.innerWidth < 768;
        const initialScale = isMobile ? 1.2 : 1.8;

        gsap.set(splash, {
          position: "fixed",
          xPercent: -50,
          yPercent: -50,
          left: "50%",
          top: "50%",
          width: "clamp(280px, 70vw, 680px)", // Reduced from 320px and 80vw
          scale: initialScale,
          zIndex: 60,
          opacity: 1,
        });

        // ── Scroll timeline ────────────────────────────────────────────────────
        // Section pinned for 200% of scroll distance:
        //   0  → 45% : splash logo travels to anchor position & shrinks
        //   35%→ 65% : header fades in
        //   45%→ 90% : hero text content staggers in

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=200%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Logo travels from center → anchor's position (dynamic, recalculated on resize)
        tl.to(
          splash,
          {
            left: () => {
              const r = anchor.getBoundingClientRect();
              return r.left + r.width / 2 + "px";
            },
            top: () => {
              const r = anchor.getBoundingClientRect();
              return r.top + r.height / 2 + "px";
            },
            xPercent: -50,
            yPercent: -50,
            width: () => {
              const r = anchor.getBoundingClientRect();
              return (r.width > 0 ? r.width : anchor.offsetWidth) + "px";
            },
            scale: 1,
            ease: "power2.inOut",
            duration: 0.45,
          },
          0,
        );

        // Scroll hint fades out immediately
        tl.to(
          scrollHintRef.current,
          { opacity: 0, duration: 0.1, ease: "power1.in" },
          0,
        );

        // Header fades in
        tl.to(
          header,
          {
            opacity: 1,
            y: 0,
            pointerEvents: "auto",
            duration: 0.25,
            ease: "power2.out",
          },
          0.35,
        );

        // Content stagger in
        tl.to(
          [
            taglineRef.current,
            headlineRef.current,
            descRef.current,
            metaRef.current,
            ctaRef.current,
          ],
          {
            opacity: 1,
            y: 0,
            stagger: 0.07,
            duration: 0.35,
            ease: "power2.out",
          },
          0.42,
        );
      }); // end ctx
    }; // end init

    // Wait for both images to load AND for next frame to ensure layout
    const imagesLoaded = () => {
      return (
        anchor.complete &&
        anchor.naturalWidth > 0 &&
        splash.complete &&
        splash.naturalWidth > 0
      );
    };

    if (imagesLoaded()) {
      // Use RAF to ensure paint has occurred
      requestAnimationFrame(() => {
        requestAnimationFrame(init);
      });
    } else {
      // Wait for both to load
      let loadedCount = 0;
      const checkLoaded = anchor.complete && anchor.naturalWidth > 0 ? 1 : 0;
      loadedCount += checkLoaded;
      loadedCount += splash.complete && splash.naturalWidth > 0 ? 1 : 0;

      const onLoad = () => {
        loadedCount++;
        if (loadedCount === 2) {
          requestAnimationFrame(() => {
            requestAnimationFrame(init);
          });
        }
      };

      if (!anchor.complete || anchor.naturalWidth === 0) {
        anchor.addEventListener("load", onLoad, { once: true });
      }
      if (!splash.complete || splash.naturalWidth === 0) {
        splash.addEventListener("load", onLoad, { once: true });
      }

      // If already loaded during setup
      if (loadedCount === 2) {
        requestAnimationFrame(() => {
          requestAnimationFrame(init);
        });
      }
    }

    return () => {
      ctx?.revert();

      // Reset all modified elements
      if (header) {
        gsap.set(header, { clearProps: "all" });
      }
      if (splash) {
        gsap.set(splash, { clearProps: "all" });
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-svh flex items-center justify-center overflow-hidden bg-black bg-cover bg-center"
      // style={{ backgroundImage: "url('/tedxbg.webp')" }}
    >
      {/* Background layers */}
      <div className="absolute inset-0 w-100% h-100%">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "mask-[radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[150%] skew-y-12",
          )}
        />
        <Particles
          particleColors={["#ffd8d8"]}
          particleCount={300}
          particleSpread={15}
          speed={0.02}
          particleBaseSize={100}
          moveParticlesOnHover={false}
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
          className="w-100% h-100%"
        />
      </div>

      <div className="absolute inset-0 bg-linear-to-b from-black/70 via-[#0a0a0a]/80 to-black/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,43,6,0.08)_0%,transparent_70%)]" />

      {/* Grain */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none hidden md:block"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/*
        Splash logo — position:fixed, starts large + centered.
        GSAP animates it to the anchor's exact bounding rect.
      */}
      <img
        ref={splashLogoRef}
        src="/logo-white.png"
        alt="TEDxFISAT"
        className="pointer-events-none select-none"
        style={{ width: "clamp(280px, 70vw, 680px)" }}
      />

      {/* Main hero content */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
        {/*
          Anchor logo — invisible, lives exactly where the logo should
          end up after scrolling. GSAP reads getBoundingClientRect() on
          this element to know the target position + size.
        */}
        <img
          ref={logoAnchorRef}
          src="/logo-white.png"
          alt=""
          aria-hidden="true"
          className="h-12 sm:h-16 md:h-20 w-auto mx-auto mb-6"
          style={{ opacity: 0 }}
        />

        {/* <p ref={taglineRef} className="mb-7 sm:mb-10">
          <div className="hidden sm:mb-8 sm:flex sm:justify-center">
            <div className="relative rounded-full px-3 py-1 text-sm/6 text-gray-400 ring-1 ring-white/10 hover:ring-white/20">
              Phase 1 ticket registration open{" "}
              <a
                href="https://tedxadmin.vercel.app/"
                className="font-semibold text-red-400"
              >
                <span aria-hidden="true" className="absolute inset-0"></span>
                Get tickets <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </p> */}
        <div ref={taglineRef} className="mb-7 sm:mb-10 flex justify-center">
          {/* <a
            href="https://tedxadmin.vercel.app/"
            className="relative inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs sm:text-sm text-gray-300 ring-1 ring-white/10 hover:ring-white/20 hover:bg-white/5 transition"
          >
            <span>Ticket sold out</span>
            <span className="opacity-70">•</span>

            <span className="font-semibold text-red-400 flex items-center gap-1">
              Get tickets
              <ArrowRight className="w-3 h-3" />{" "}
            </span>
          </a> */}
        </div>

        <h1
          ref={headlineRef}
          className="text-[clamp(2rem,10vw,5rem)] leading-[1.05] tracking-tight text-white mb-6 "
        >
          <span className="font-bold">The</span>{" "}
          <span className="font-bold">Paradox</span>{" "}
          <span className="font-light italic text-white/80">of</span>{" "}
          <span className="font-light italic text-white/80">Choice</span>
        </h1>

        <p
          ref={descRef}
          className="text-base sm:text-md text-white/50 max-w-xl mx-auto leading-relaxed mb-10 sm:mb-12"
        >
          In a generation that can do anything, the real question is: What will
          you choose — and why?
        </p>

        <div
          ref={metaRef}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/60 mb-10 sm:mb-14"
        >
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#ed0028]" />
            March 18, 2026
          </span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#ed0028]" />
            FISAT, Angamaly
          </span>
        </div>

        <div ref={ctaRef}>
          <ButtonWithIconDemo />
        </div>
      </div>

      {/* Scroll hint */}
      <div
        ref={scrollHintRef}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <div style={{ animation: "scrollBounce 2s ease-in-out infinite" }}>
          <ArrowDown className="w-5 h-5 text-white/30" />
        </div>
      </div>

      <style>{`
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(6px); }
        }
      `}</style>
    </section>
  );
}
