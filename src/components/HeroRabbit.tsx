import React, { useEffect } from "react";
import { motion, useSpring } from "motion/react";

interface HeroRabbitProps {
  isPointing: boolean;
  activeItemIndex?: number | null;
  mousePosition: { x: number; y: number };
}

/**
 * Soft 3D "clay" rabbit mascot, modelled to match the reference video:
 * matte-black body, pale dusty-pink shorts, cream sneakers, oversized black
 * tee with a skull, reflective white-framed sunglasses, and long rounded ears.
 * The head/ears actively track the cursor; arms rest naturally and raise into
 * a relaxed point when an access node is hovered.
 */
export default function HeroRabbit({ isPointing, activeItemIndex, mousePosition }: HeroRabbitProps) {
  // Whole-body lean toward cursor
  const translateX = useSpring(0, { stiffness: 60, damping: 20 });
  const translateY = useSpring(0, { stiffness: 60, damping: 20 });
  const rotateX = useSpring(0, { stiffness: 60, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 60, damping: 20 });

  // Head + ears track the cursor more sharply ("looking" at it)
  const headX = useSpring(0, { stiffness: 130, damping: 16 });
  const headY = useSpring(0, { stiffness: 130, damping: 16 });
  const headTilt = useSpring(0, { stiffness: 130, damping: 16 });

  useEffect(() => {
    translateX.set(mousePosition.x * 30);
    translateY.set(mousePosition.y * 18);
    rotateY.set(mousePosition.x * 14);
    rotateX.set(-mousePosition.y * 12);

    headX.set(mousePosition.x * 46);
    headY.set(mousePosition.y * 28);
    headTilt.set(mousePosition.x * 9);
  }, [mousePosition, translateX, translateY, rotateX, rotateY, headX, headY, headTilt]);

  // Vertical aim of the pointing arm, by which node is hovered
  let pointOffsetY = 0;
  if (isPointing) {
    if (activeItemIndex === 0) pointOffsetY = -26;
    else if (activeItemIndex === 1) pointOffsetY = 0;
    else if (activeItemIndex === 2) pointOffsetY = 26;
  }

  return (
    <motion.div
      id="hero-rabbit-container"
      style={{
        x: translateX,
        y: translateY,
        rotateY: rotateY,
        rotateX: rotateX,
        perspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full max-w-[460px] aspect-square flex items-center justify-center select-none cursor-pointer"
    >
      {/* Soft hot-pink rim glow behind the rabbit for depth */}
      <div className="absolute w-[78%] h-[78%] bg-[#ff0055]/25 rounded-full blur-[90px] pointer-events-none -z-10 animate-pulse [animation-duration:3.5s]" />

      <svg
        id="hero-rabbit-svg"
        viewBox="0 0 500 540"
        className="w-full h-full drop-shadow-[0_30px_45px_rgba(0,0,0,0.6)]"
      >
        <defs>
          {/* Matte clay body shading — top-lit, dark falloff */}
          <radialGradient id="bodyMatte" cx="42%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#4a4a55" />
            <stop offset="45%" stopColor="#26262d" />
            <stop offset="100%" stopColor="#08080b" />
          </radialGradient>

          {/* Dark warm inner ear */}
          <radialGradient id="earInner" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#7a2c40" />
            <stop offset="55%" stopColor="#43182558" />
            <stop offset="100%" stopColor="#1a0a10" />
          </radialGradient>

          {/* Oversized matte black tee */}
          <linearGradient id="teeGrad" x1="25%" y1="0%" x2="75%" y2="100%">
            <stop offset="0%" stopColor="#2a2a31" />
            <stop offset="45%" stopColor="#141418" />
            <stop offset="100%" stopColor="#070709" />
          </linearGradient>

          {/* Pale dusty-pink shorts */}
          <linearGradient id="shortsGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f7ced6" />
            <stop offset="100%" stopColor="#e29aa9" />
          </linearGradient>

          {/* Cream/pink sneakers */}
          <linearGradient id="sneakerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fff1f3" />
            <stop offset="100%" stopColor="#f0c7cf" />
          </linearGradient>

          {/* Glossy dark lenses */}
          <linearGradient id="lensGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34343c" />
            <stop offset="45%" stopColor="#101013" />
            <stop offset="100%" stopColor="#000000" />
          </linearGradient>

          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="9" floodOpacity="0.45" />
          </filter>
        </defs>

        {/* ===================== LEGS + SNEAKERS (behind body) ===================== */}
        <g id="rabbit-legs">
          {/* Ankles */}
          <rect x="212" y="452" width="24" height="40" rx="11" fill="url(#bodyMatte)" />
          <rect x="266" y="452" width="24" height="40" rx="11" fill="url(#bodyMatte)" />

          {/* Left sneaker */}
          <g filter="url(#softShadow)">
            <path
              d="M196,500 C194,484 210,476 232,478 C242,479 246,490 248,502 C249,512 240,517 222,517 C206,517 197,511 196,500 Z"
              fill="url(#sneakerGrad)"
            />
            <ellipse cx="222" cy="486" rx="14" ry="6" fill="#ffffff" opacity="0.5" />
          </g>
          {/* Right sneaker */}
          <g filter="url(#softShadow)">
            <path
              d="M252,502 C254,490 258,479 268,478 C290,476 306,484 304,500 C303,511 294,517 278,517 C260,517 251,512 252,502 Z"
              fill="url(#sneakerGrad)"
            />
            <ellipse cx="278" cy="486" rx="14" ry="6" fill="#ffffff" opacity="0.5" />
          </g>
        </g>

        {/* ===================== SHORTS ===================== */}
        <g id="rabbit-shorts" filter="url(#softShadow)">
          <path
            d="M183,432 C183,432 178,470 198,472 C214,473 224,452 236,452 L236,468 L264,468 L264,452 C276,452 286,473 302,472 C322,470 317,432 317,432 Z"
            fill="url(#shortsGrad)"
          />
          {/* Soft shading under tee hem */}
          <path d="M183,432 L317,432 C317,440 300,446 250,446 C200,446 183,440 183,432 Z" fill="#00000022" />
        </g>

        {/* ===================== LEFT ARM (rabbit's right / viewer-left) ===================== */}
        {/* Hanging pose */}
        <motion.g
          id="left-arm-rest"
          animate={{ opacity: isPointing ? 0 : 1 }}
          transition={{ duration: 0.25 }}
        >
          <path
            d="M183,318 C150,330 138,380 146,418 C150,436 168,440 178,432"
            fill="none"
            stroke="url(#bodyMatte)"
            strokeWidth="44"
            strokeLinecap="round"
          />
          <circle cx="160" cy="430" r="22" fill="url(#bodyMatte)" />
        </motion.g>

        {/* Relaxed pointing pose (extends toward the access nodes) */}
        <motion.g
          id="left-arm-point"
          animate={{
            opacity: isPointing ? 1 : 0,
            y: pointOffsetY,
          }}
          transition={{ type: "spring", stiffness: 140, damping: 16 }}
          style={{ transformOrigin: "188px 312px" }}
        >
          <path
            d="M188,318 C150,318 108,322 86,326"
            fill="none"
            stroke="url(#bodyMatte)"
            strokeWidth="42"
            strokeLinecap="round"
          />
          {/* Paw + extended index finger */}
          <circle cx="86" cy="326" r="21" fill="url(#bodyMatte)" />
          <path
            d="M70,326 C52,326 44,322 44,318 C44,314 52,312 68,314"
            fill="url(#bodyMatte)"
            stroke="#1c1c22"
            strokeWidth="1.5"
          />
        </motion.g>

        {/* ===================== RIGHT ARM (viewer-right) ===================== */}
        <g id="right-arm">
          <path
            d="M317,318 C350,330 362,380 354,418 C350,436 332,440 322,432"
            fill="none"
            stroke="url(#bodyMatte)"
            strokeWidth="44"
            strokeLinecap="round"
          />
          <circle cx="340" cy="430" r="22" fill="url(#bodyMatte)" />
        </g>

        {/* ===================== TORSO (OVERSIZED TEE) ===================== */}
        <g id="rabbit-tee" filter="url(#softShadow)">
          <path
            d="M176,300 C162,286 200,270 250,270 C300,270 338,286 324,300 C342,332 346,418 334,434 C322,448 178,448 166,434 C154,418 158,332 176,300 Z"
            fill="url(#teeGrad)"
          />
          {/* Crew neck */}
          <ellipse cx="250" cy="280" rx="38" ry="13" fill="#0c0c10" />
          <ellipse cx="250" cy="278" rx="38" ry="11" fill="#1c1c22" />
          {/* Subtle fabric sheen */}
          <path d="M196,300 C210,292 240,290 250,292 C235,300 215,320 206,350 C198,330 194,312 196,300 Z" fill="#ffffff" opacity="0.04" />

          {/* Skull chest patch */}
          <g id="skull-patch" transform="translate(228, 330) scale(0.7)">
            <ellipse cx="15" cy="14" rx="13" ry="12" fill="#f2f2f2" />
            <rect x="7" y="20" width="16" height="9" rx="3" fill="#f2f2f2" />
            <circle cx="10" cy="14" r="3" fill="#111" />
            <circle cx="20" cy="14" r="3" fill="#111" />
            <line x1="11" y1="26" x2="11" y2="30" stroke="#111" strokeWidth="1.6" />
            <line x1="15" y1="26" x2="15" y2="31" stroke="#111" strokeWidth="1.6" />
            <line x1="19" y1="26" x2="19" y2="30" stroke="#111" strokeWidth="1.6" />
          </g>
        </g>

        {/* ===================== UPPER BODY (EARS + HEAD) — TRACKS CURSOR ===================== */}
        <motion.g
          id="rabbit-upper"
          style={{ x: headX, y: headY, rotate: headTilt, transformOrigin: "250px 300px" }}
        >
          {/* LEFT EAR */}
          <motion.g
            id="left-ear"
            animate={{ rotate: [2, -2, 2] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
            style={{ transformOrigin: "212px 200px" }}
          >
            <path d="M196,205 C182,120 184,40 210,32 C236,40 234,120 228,205 Z" fill="url(#bodyMatte)" />
            <path d="M203,190 C193,118 196,58 210,52 C224,58 222,118 217,190 Z" fill="url(#earInner)" opacity="0.85" />
          </motion.g>

          {/* RIGHT EAR */}
          <motion.g
            id="right-ear"
            animate={{ rotate: [-2, 2, -2] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            style={{ transformOrigin: "288px 200px" }}
          >
            <path d="M272,205 C266,120 264,40 290,32 C316,40 318,120 304,205 Z" fill="url(#bodyMatte)" />
            <path d="M283,190 C278,118 276,58 290,52 C304,58 307,118 297,190 Z" fill="url(#earInner)" opacity="0.85" />
          </motion.g>

          {/* HEAD */}
          <motion.g
            id="rabbit-head"
            animate={{ y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            style={{ transformOrigin: "250px 225px" }}
          >
            <ellipse cx="250" cy="222" rx="94" ry="82" fill="url(#bodyMatte)" />
            {/* Top sheen highlight */}
            <ellipse cx="222" cy="180" rx="46" ry="30" fill="#ffffff" opacity="0.10" />
            {/* Cheek ambient occlusion */}
            <ellipse cx="250" cy="270" rx="70" ry="30" fill="#000000" opacity="0.18" />

            {/* Nose */}
            <path d="M243,250 C243,246 257,246 257,250 C257,255 250,260 250,260 C250,260 243,255 243,250 Z" fill="#ff2d6a" />

            {/* SUNGLASSES */}
            <g id="sunglasses" filter="url(#softShadow)">
              {/* Left lens */}
              <path
                d="M186,206 C186,190 240,190 244,210 C244,230 192,234 186,206 Z"
                fill="url(#lensGrad)"
                stroke="#f3f3f3"
                strokeWidth="5"
              />
              <line x1="198" y1="222" x2="228" y2="200" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
              {/* Right lens */}
              <path
                d="M314,206 C314,190 260,190 256,210 C256,230 308,234 314,206 Z"
                fill="url(#lensGrad)"
                stroke="#f3f3f3"
                strokeWidth="5"
              />
              <line x1="270" y1="222" x2="300" y2="200" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
              {/* Bridge */}
              <rect x="242" y="202" width="16" height="6" rx="3" fill="#f3f3f3" />
            </g>
          </motion.g>
        </motion.g>
      </svg>
    </motion.div>
  );
}
