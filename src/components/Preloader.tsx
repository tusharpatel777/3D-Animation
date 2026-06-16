import React, { useState, useEffect } from "react";
import { motion } from "motion/react";

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Futuristic boot-sequence preloader.
 * - Animated 0 -> 100 counter
 * - Glitch brand reveal
 * - System telemetry log lines
 * - Curtain wipe reveal on completion
 */
export default function Preloader({ onComplete }: PreloaderProps) {
  const [count, setCount] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  const BOOT_LOGS = [
    "INITIALIZING INNER-CIRCLE CORE...",
    "DECRYPTING ACCESS NODES...",
    "CALIBRATING VISUAL TELEMETRY...",
    "ESTABLISHING SECURE UPLINK...",
    "RENDER ENGINE ONLINE // 120 FPS",
  ];

  // Drive the counter from 0 -> 100
  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      // Ease-out style increment (fast then slow)
      const step = Math.max(1, Math.round((100 - current) / 12));
      current = Math.min(100, current + step);
      setCount(current);

      if (current >= 100) {
        clearInterval(interval);
        // Hold briefly on 100, then exit
        setTimeout(onComplete, 650);
      }
    }, 90);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Stream boot log lines in sequence
  useEffect(() => {
    BOOT_LOGS.forEach((line, i) => {
      setTimeout(() => setLogs((prev) => [...prev, line]), 280 + i * 320);
    });
  }, []);

  return (
    <motion.div
      id="preloader"
      className="fixed inset-0 z-[120] bg-black flex flex-col items-center justify-center overflow-hidden select-none"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Ambient pink core glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ff0055]/20 blur-[140px] rounded-full pointer-events-none" />

      {/* Rotating telemetry ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
        className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full border border-[#ff0055]/20 pointer-events-none"
      >
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#ff0055] shadow-[0_0_12px_#ff0055]" />
      </motion.div>
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
        className="absolute w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] rounded-full border border-white/5 pointer-events-none"
      />

      {/* Glitch brand */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center"
      >
        <div className="font-mono text-[10px] tracking-[0.5em] text-[#ff0055] uppercase mb-4">
          Exclusive Web3 Access
        </div>
        <h1
          className="preloader-glitch font-display text-4xl sm:text-6xl font-black tracking-tighter uppercase text-white"
          data-text="INNER CIRCLE"
        >
          INNER CIRCLE
        </h1>
      </motion.div>

      {/* Counter + progress bar */}
      <div className="relative z-10 mt-12 w-[260px] sm:w-[340px]">
        <div className="flex items-end justify-between mb-3">
          <span className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">
            Loading Core
          </span>
          <span className="font-display text-3xl sm:text-4xl font-black text-white tabular-nums leading-none">
            {count}
            <span className="text-[#ff0055]">%</span>
          </span>
        </div>

        <div className="h-[3px] w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#ff0055] to-[#ff2d75] rounded-full"
            style={{ width: `${count}%` }}
          />
        </div>

        {/* Boot telemetry logs */}
        <div className="mt-5 h-20 font-mono text-[9px] tracking-wider text-[#00ff44]/70 space-y-1 overflow-hidden">
          {logs.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="m-0 truncate"
            >
              &gt; {line}
            </motion.p>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
