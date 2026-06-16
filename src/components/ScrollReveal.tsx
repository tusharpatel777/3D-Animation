import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";

interface WordProps {
  children: string;
  range: [number, number];
  progress: MotionValue<number>;
  emphasized: boolean;
}

function Word({ children, range, progress, emphasized }: WordProps) {
  // Each word fades from dim -> bright across its slice of the scroll range
  const opacity = useTransform(progress, range, [0.15, 1]);
  const color = useTransform(
    progress,
    range,
    emphasized
      ? ["rgba(255,255,255,0.18)", "rgb(255,255,255)"]
      : ["rgba(255,255,255,0.15)", "rgba(255,255,255,0.72)"]
  );

  return (
    <span className="relative mr-[0.28em] inline-block">
      <motion.span
        style={{ opacity, color }}
        className={emphasized ? "font-bold" : ""}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface ScrollRevealProps {
  text: string;
  className?: string;
  /** Words rendered with extra emphasis (bold + brighter). Case-insensitive, punctuation-stripped. */
  highlight?: string[];
}

/**
 * Scroll-driven word-by-word text reveal.
 * Mirrors the reference video: copy starts dim and brightens word-by-word
 * as the block scrolls through the viewport.
 */
export default function ScrollReveal({
  text,
  className = "",
  highlight = [],
}: ScrollRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = text.split(" ");
  const highlightSet = new Set(highlight.map((w) => w.toLowerCase()));

  const clean = (w: string) => w.replace(/[^a-z0-9]/gi, "").toLowerCase();

  return (
    <p ref={ref} className={`flex flex-wrap ${className}`}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word
            key={i}
            range={[start, end]}
            progress={scrollYProgress}
            emphasized={highlightSet.has(clean(word))}
          >
            {word}
          </Word>
        );
      })}
    </p>
  );
}
