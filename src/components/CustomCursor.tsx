import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth springs for lag follower effect
  const springConfig = { stiffness: 400, damping: 28 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Disable on mobile/touch interfaces for clean usage
    if (window.matchMedia("(max-width: 768px)").matches) {
      return;
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    // Listen to hovering on interactive tags
    const addHoverListeners = () => {
      const interactives = document.querySelectorAll(
        "a, button, select, [role='button'], .hover-magnetic, #hero-rabbit-container"
      );
      interactives.forEach((elem) => {
        elem.addEventListener("mouseenter", () => setIsHovered(true));
        elem.addEventListener("mouseleave", () => setIsHovered(false));
      });
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    
    // Add periodic scans for newly rendered dynamic buttons
    const interval = setInterval(addHoverListeners, 1000);
    addHoverListeners();

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      clearInterval(interval);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Primary Dot Follower */}
      <motion.div
        id="custom-mouse-follower-dot"
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-[#ff0055] rounded-full pointer-events-none z-50 mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* Main Halo Ring (glowing outer ring) */}
      <motion.div
        id="custom-mouse-follower-halo"
        className="fixed top-0 left-0 rounded-full pointer-events-none z-50 border border-[#ff0055]/40 bg-transparent flex items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? 64 : 32,
          height: isHovered ? 64 : 32,
          borderColor: isHovered ? "rgba(255, 0, 85, 0.9)" : "rgba(255, 0, 85, 0.4)",
          backgroundColor: isHovered ? "rgba(255, 0, 85, 0.08)" : "rgba(255, 0, 85, 0)",
          boxShadow: isHovered 
            ? "0 0 20px rgba(255, 0, 85, 0.35), inset 0 0 10px rgba(255, 0, 85, 0.15)"
            : "0 0 0px rgba(255, 0, 85, 0)"
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
      >
        {/* Subtle interior radar circle pattern when hovering */}
        {isHovered && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.2, opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "easeOut" }}
            className="w-full h-full rounded-full border border-[#ff3377]/60 pointer-events-none"
          />
        )}
      </motion.div>
    </>
  );
}
