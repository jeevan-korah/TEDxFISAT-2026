// "use client";
// import { useRef } from "react";
// import { motion } from "motion/react";
// import { Button } from "../button";
// import { ArrowUpRight } from "lucide-react";
// import ButtonWithIconDemo from "../ButtonWithIcon";

// type CTAProps = {
//   className?: string;
// };

// const CTA = ({ className }: CTAProps) => {
//   const ref = useRef(null);

//   const bottomAnimation = {
//     initial: { y: "5%", opacity: 0 },
//     animate: { y: 0, opacity: 1 },
//     transition: { duration: 1, delay: 0.8 },
//   };

//   return (
//     <section id="cta">
//       <div className="sm:py-20 py-8 bg-[#0a0a0a] relative overflow-hidden">
//         {/* Gradient blobs */}
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF2B06]/10 rounded-full blur-3xl" />
//         <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#FF2B06]/8 rounded-full blur-3xl" />
//         <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-[#FF2B06]/5 rounded-full blur-2xl" />

//         <div className="max-w-7xl mx-auto sm:px-16 px-4 relative z-10">
//           <div
//             ref={ref}
//             className="relative overflow-hidden min-h-96 flex items-center justify-center px-6 rounded-3xl bg-[#FF2B06]/5 border border-[#FF2B06]/20 before:absolute before:w-full before:h-4/5 before:bg-gradient-to-r before:from-[#FF2B06]/10 before:from-40% before:via-transparent before:via-55% before:to-[#FF2B06]/10 before:to-60% before:rounded-full before:top-24 before:blur-3xl before:-z-10"
//           >
//             <motion.div
//               {...bottomAnimation}
//               className="flex flex-col gap-6 items-center mx-auto"
//             >
//               <div className="flex flex-col gap-3 items-center text-center font-sans">
//                 <h2 className="text-3xl md:text-5xl font-medium text-white/80">
//                   Ready to experience
//                   <br />
//                   <span className="text-[#FF2B06]">ideas worth spreading?</span>
//                 </h2>
//                 <p className="max-w-2xl mx-auto text-white/50">
//                   Be part of the conversation that shapes tomorrow.
//                 </p>
//               </div>
//               <ButtonWithIconDemo />
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CTA;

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
      <div className="sm:py-20 py-8 bg-gradient-to-b from-[#0f0f0f] via-[#0a0a0a] to-[#000000] relative overflow-hidden">
        {/* Enhanced gradient blobs for glassmorphism */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF2B06]/20 rounded-full blur-3xl animate-[pulse_4s_cubic-bezier(0.4,0,0.6,1)_infinite]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#FF2B06]/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-[#FF2B06]/10 rounded-full blur-2xl" />

        {/* Additional ambient light */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FF2B06]/3 via-transparent to-transparent" />

        <div className="max-w-7xl mx-auto sm:px-16 px-4 relative z-10">
          <div
            ref={ref}
            className="relative overflow-hidden min-h-96 flex items-center justify-center px-6 rounded-3xl
                       backdrop-blur-xl bg-white/[0.02] 
                       border border-white/10
                       shadow-[0_8px_32px_0_rgba(255,43,6,0.1)]
                       before:absolute before:inset-0 
                       before:bg-gradient-to-br before:from-white/[0.05] before:via-transparent before:to-transparent
                       before:rounded-3xl before:pointer-events-none
                       after:absolute after:inset-0
                       after:bg-gradient-to-t after:from-[#FF2B06]/5 after:via-transparent after:to-transparent
                       after:rounded-3xl after:pointer-events-none
                       hover:border-white/20 hover:shadow-[0_8px_32px_0_rgba(255,43,6,0.15)]
                       transition-all duration-500"
          >
            {/* Inner glow effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#FF2B06]/5 via-transparent to-[#FF2B06]/5 blur-xl opacity-50" />

            <motion.div
              {...bottomAnimation}
              className="flex flex-col gap-6 items-center mx-auto relative z-10"
            >
              <div className="flex flex-col gap-3 items-center text-center font-sans">
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-light italic text-white/90 drop-shadow-lg tracking-tight">
                  When everything is possible,
                  <br />
                  <span className="text-[#FF2B06] font-bold not-italic drop-shadow-[0_0_20px_rgba(255,43,6,0.3)] tracking-tight">
                    what will you choose?{" "}
                  </span>
                </h2>
                <p className="max-w-2xl mx-auto text-white/60 drop-shadow-md">
                  Discover clarity in a world of options.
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
