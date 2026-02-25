"use client";
import { useRef } from "react";
import { motion } from "motion/react";
import { Button } from "../button";
import { ArrowUpRight } from "lucide-react";
import ButtonWithIconDemo from "../ButtonWithIcon";

type CTAProps = {
  className?: string;
};

const CTA = ({ className }: CTAProps) => {
  const ref = useRef(null);

  const bottomAnimation = {
    initial: { y: "5%", opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 1, delay: 0.8 },
  };

  return (
    <section id="cta">
      <div className="sm:py-20 py-8 bg-[#0a0a0a] relative overflow-hidden">
        {/* Gradient blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF2B06]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#FF2B06]/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-[#FF2B06]/5 rounded-full blur-2xl" />

        <div className="max-w-7xl mx-auto sm:px-16 px-4 relative z-10">
          <div
            ref={ref}
            className="relative overflow-hidden min-h-96 flex items-center justify-center px-6 rounded-3xl bg-[#FF2B06]/5 border border-[#FF2B06]/20 before:absolute before:w-full before:h-4/5 before:bg-gradient-to-r before:from-[#FF2B06]/10 before:from-40% before:via-transparent before:via-55% before:to-[#FF2B06]/10 before:to-60% before:rounded-full before:top-24 before:blur-3xl before:-z-10"
          >
            <motion.div
              {...bottomAnimation}
              className="flex flex-col gap-6 items-center mx-auto"
            >
              <div className="flex flex-col gap-3 items-center text-center font-sans">
                <h2 className="text-3xl md:text-5xl font-medium text-white/80">
                  Ready to experience
                  <br />
                  <span className="text-[#FF2B06]">ideas worth spreading?</span>
                </h2>
                <p className="max-w-2xl mx-auto text-white/50">
                  Be part of the conversation that shapes tomorrow.
                </p>
              </div>
              <ButtonWithIconDemo />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
