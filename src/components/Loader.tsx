import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import logo from "../../public/logo-white.png";

export function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-gradient-to-br from-black via-[#0a0a0a] to-[#1a0505] z-50 flex items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: progress >= 100 ? 0 : 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative">
            <motion.div
              className="text-[80px] tracking-[-0.05em] font-bold"
              animate={{
                opacity: [1, 0.5, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {/* <span className="text-white">TED</span>
              <span className="text-[#FF2B06]">x</span>
              <span className="text-white">FISAT</span> */}
               <img
                        src={logo}
                        alt="TEDx College Logo"
                        className="h-20 w-auto"
                      />
            </motion.div>
            <motion.div
              className="absolute -bottom-2 left-0 right-0 h-1 bg-[#FF2B06]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-white/60 font-light"
        >
          Ideas Worth Spreading
        </motion.div>
      </div>
    </motion.div>
  );
}