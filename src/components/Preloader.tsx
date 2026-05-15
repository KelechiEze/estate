import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState, FC } from "react";

const letters = ["P", "R", "O", "F", "I", "T", " ", "G", "R", "O", "U", "P"];

export const Preloader: FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [showFull, setShowFull] = useState(false);

  useEffect(() => {
    // Stage 1: Staggered letters
    const timer1 = setTimeout(() => setShowFull(true), 2000);
    // Stage 2: Final transition out
    const timer2 = setTimeout(onComplete, 5000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 1.2, ease: [0.65, 0, 0.35, 1] } }}
      className="fixed inset-0 z-[1000] bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Animated Vector House - Black & White */}
      <div className="relative w-40 h-40 mb-12 flex items-end justify-center">
        {/* Smoke Blocks */}
        <div className="absolute top-0 right-10">
            {[1, 2, 3].map((s) => (
                <motion.div
                    key={s}
                    initial={{ opacity: 0, y: 10, scale: 0.5 }}
                    animate={{ 
                        opacity: [0, 1, 0],
                        y: [-20, -60],
                        x: [0, (s % 2 === 0 ? 15 : -15)],
                        scale: [0.5, 1.2, 0.8]
                    }}
                    transition={{ 
                        duration: 2.5, 
                        repeat: Infinity, 
                        delay: s * 0.8,
                        ease: "easeOut"
                    }}
                    className="absolute w-4 h-4 bg-white/40"
                />
            ))}
        </div>

        {/* Chimney */}
        <motion.div 
            initial={{ height: 0 }}
            animate={{ height: 40 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute top-10 right-12 w-4 bg-white"
        />

        {/* Roof (Triangle) */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="absolute top-0 w-32 h-20 overflow-hidden"
        >
            <div className="w-full h-full bg-white" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} />
        </motion.div>

        {/* Body (Square/Rectangle) */}
        <motion.div 
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-32 h-24 bg-white origin-bottom relative z-10"
        >
            {/* Windows */}
            <div className="grid grid-cols-2 gap-4 p-4">
                <div className="w-8 h-8 bg-black" />
                <div className="w-8 h-8 bg-black" />
            </div>
            {/* Door */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-12 bg-black" />
        </motion.div>
      </div>

      <div className="relative flex flex-col items-center">
        {!showFull ? (
          <div className="flex flex-row items-center gap-1 flex-wrap justify-center px-4">
            {letters.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.8,
                  ease: [0.33, 1, 0.68, 1],
                }}
                className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-[0.2em]"
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-white text-5xl sm:text-7xl lg:text-8xl font-bold font-display tracking-tighter text-center px-4 uppercase"
          >
            PROFIT GROUP
          </motion.div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 h-1 bg-white/10 overflow-hidden">
        <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 5, ease: "linear" }}
            className="w-full h-full bg-accent"
        />
      </div>

      {/* Subtle background glow */}
      <motion.div 
        animate={{ 
          opacity: [0.2, 0.4, 0.2],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute w-[600px] h-[600px] bg-white/5 blur-[150px] rounded-full pointer-events-none"
      />
    </motion.div>
  );
};
