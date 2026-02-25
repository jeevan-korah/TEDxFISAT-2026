import { useEffect, useState } from "react";
import { motion } from "motion/react";
import logo from "../../public/logo-white.png";

export function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        return prev + 3;
      });
    }, 25);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-black z-50 flex items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: progress >= 100 ? 0 : 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="flex flex-col items-center">
        <motion.img
          src={logo}
          alt="TEDxFISAT"
          className="h-10 sm:h-14 w-auto mb-8"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        />

        {/* Minimal progress bar */}
        <div className="w-32 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#FF2B06] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.08, ease: "linear" }}
          />
        </div>
      </div>
    </motion.div>
  );
}

// import { useState } from "react";
// import { motion } from "motion/react";

// interface LoaderProps {
//   onComplete: () => void;
// }

// export function Loader({ onComplete }: LoaderProps) {
//   const [isReady, setIsReady] = useState(false);

//   return (
//     <motion.div
//       className="fixed inset-0 bg-black z-50 flex items-center justify-center"
//       initial={{ opacity: 1 }}
//       animate={{ opacity: isReady ? 1 : 0 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.3 }}
//     >
//       <video
//         autoPlay
//         muted
//         playsInline
//         preload="auto"
//         onLoadedData={() => setIsReady(true)}
//         onEnded={onComplete}
//         className={`w-48 h-auto transition-opacity duration-300 ${
//           isReady ? "opacity-100" : "opacity-0"
//         }`}
//       >
//         <source src="/loaderani.webm" type="video/webm" />
//       </video>
//     </motion.div>
//   );
// }
