import React from "react";
import { motion } from "motion/react";

export default function BikeRabbit() {
  return (
    <div
      id="bike-rabbit-container"
      className="relative w-full max-w-[500px] aspect-[4/3] flex items-center justify-center select-none cursor-pointer"
    >
      {/* Sleek radial background behind the bike for contrast */}
      <div className="absolute w-[70%] h-[70%] bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none -z-10" />

      {/* Complete Interactive SVG */}
      <svg
        id="bike-rabbit-svg"
        viewBox="0 0 600 450"
        className="w-full h-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)]"
      >
        <defs>
          {/* Shading Gradients */}
          <radialGradient id="bikeBody" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3a3a45" />
            <stop offset="100%" stopColor="#1a1a22" />
          </radialGradient>

          <radialGradient id="glowRed" cx="50%" cy="50%" r="40%">
            <stop offset="0%" stopColor="#ff0055" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ff0055" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="metalFrame" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e2029" />
            <stop offset="50%" stopColor="#101116" />
            <stop offset="100%" stopColor="#08080c" />
          </linearGradient>

          <linearGradient id="neonCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00f3ff" />
            <stop offset="100%" stopColor="#0066aa" />
          </linearGradient>

          {/* Recycled rabbit skin gradients */}
          <radialGradient id="rabbitSkinDark" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#454550" />
            <stop offset="60%" stopColor="#222228" />
            <stop offset="100%" stopColor="#0d0d12" />
          </radialGradient>

          <linearGradient id="shortsBikeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ff3377" />
            <stop offset="100%" stopColor="#b3003b" />
          </linearGradient>
        </defs>

        {/* --- SECTION 1: EXERCISE BIKE FRAME BACKGROUND --- */}
        <g id="bike-legs-base">
          {/* Ground Support Legs */}
          <rect x="150" y="390" width="180" height="15" rx="7.5" fill="url(#metalFrame)" />
          <rect x="360" y="390" width="150" height="15" rx="7.5" fill="url(#metalFrame)" />
          <circle cx="165" cy="398" r="6" fill="#3a3a3a" />
          <circle cx="500" cy="398" r="6" fill="#3a3a3a" />
        </g>

        {/* --- FRONT FLYWHEEL (SPINNING RAPIDLY) --- */}
        <g id="spinning-flywheel" transform="translate(440, 310)">
          {/* Wheel outer rim */}
          <circle cx="0" cy="0" r="70" fill="none" stroke="#222" strokeWidth="12" />
          <circle cx="0" cy="0" r="64" fill="none" stroke="#ff0055" strokeWidth="3" opacity="0.4" />
          
          {/* Spinning inner spokes (controlled beautifully by infinite rotation animation) */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          >
            {/* Flywheel metallic pattern */}
            <circle cx="0" cy="0" r="58" fill="#111" />
            {/* High-speed spokes */}
            <line x1="-50" y1="0" x2="50" y2="0" stroke="#333" strokeWidth="4" />
            <line x1="0" y1="-50" x2="0" y2="50" stroke="#333" strokeWidth="4" />
            <line x1="-35" y1="-35" x2="35" y2="35" stroke="#444" strokeWidth="2" />
            <line x1="35" y1="-35" x2="-35" y2="35" stroke="#444" strokeWidth="2" />
            {/* Red accents */}
            <circle cx="0" cy="0" r="30" fill="none" stroke="#ff0055" strokeWidth="4" />
            <circle cx="0" cy="0" r="10" fill="#ff0055" />
          </motion.g>
        </g>

        {/* Diagonal main frame chassis */}
        <path
          d="M240,380 L440,310 M240,380 L320,180 M320,180 L420,140 M420,140 L440,310 Z"
          fill="none"
          stroke="url(#metalFrame)"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Handlebar Post & Glowing Tablet Display */}
        <path
          d="M420,140 L410,210"
          fill="none"
          stroke="url(#metalFrame)"
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* Laptop / Screen console structure */}
        <g id="bike-tablet" transform="translate(415, 125)">
          {/* Glowing support arm */}
          <rect x="-10" y="-85" width="22" height="6" fill="#1e2029" transform="rotate(-25)" />
          {/* Tablet border frame */}
          <rect x="-35" y="-80" width="70" height="48" rx="4" fill="#08080c" stroke="#222" strokeWidth="3" transform="rotate(-15)" />
          {/* Interactive screen glowing interface */}
          <rect x="-31" y="-76" width="62" height="40" rx="2" fill="#030712" transform="rotate(-15)" />
          
          {/* Cyan charts on tablet display */}
          <path
            d="M-25,-55 L-15,-62 L-5,-50 L10,-68 L20,-58"
            fill="none"
            stroke="url(#neonCyan)"
            strokeWidth="2.5"
            strokeLinecap="round"
            transform="rotate(-15)"
          />

          {/* Ambient screen aura glow overlay */}
          <circle cx="0" cy="-55" r="45" fill="url(#glowRed)" opacity="0.35" pointerEvents="none" />
        </g>

        {/* Seat / Saddle */}
        <path
          d="M230,175 L280,172 C285,172 290,177 280,183 L235,183 Z"
          fill="#0c0c0e"
          stroke="#1b1c22"
          strokeWidth="2"
        />

        {/* --- SECTION 2: THE COOL PEDAL CRANK SYSTEM (SYNCHRONIZED WITH LEGS!) --- */}
        {/* We animate the crank arm rotating, which anchors the bunny's legs */}
        <g id="pedal-center" transform="translate(320, 310)">
          {/* Core bottom bracket spindle */}
          <circle cx="0" cy="0" r="28" fill="#15151b" stroke="#333" strokeWidth="3" />

          {/* MAIN ROTATING CRANK DRIVER (Slightly slower than flywheel for realism) */}
          <motion.g
            id="rotating-cranks"
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
          >
            {/* LEFT SIDE CRANK (pointing one direction) */}
            <g id="left-crank">
              <line x1="0" y1="0" x2="0" y2="-65" stroke="url(#metalFrame)" strokeWidth="12" strokeLinecap="round" />
              {/* Left Pedal pad */}
              <rect x="-20" y="-72" width="40" height="10" rx="3" fill="#3a3a3a" />
            </g>

            {/* RIGHT SIDE CRANK (pointing 180 degrees opposite) */}
            <g id="right-crank" transform="rotate(180)">
              <line x1="0" y1="0" x2="0" y2="-65" stroke="url(#metalFrame)" strokeWidth="12" strokeLinecap="round" />
              {/* Right Pedal pad */}
              <rect x="-20" y="-72" width="40" height="10" rx="3" fill="#ff0055" />
            </g>
          </motion.g>
        </g>


        {/* --- SECTION 3: THE RABBIT CHARACTER IN ACTION MODES --- */}
        {/* Gently bouncing up and down to simulate high pedaling cadence */}
        <motion.g
          id="exercising-rabbit-skeleton"
          animate={{
            y: [0, -4, 2, -3, 0],
            rotate: [0, 0.5, -0.5, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 0.9,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "260px 180px" }}
        >
          {/* --- RABBIT EARS (FLUTTERING IN WIND) --- */}
          <motion.g
            id="ears"
            animate={{
              rotate: [12, 17, 12],
            }}
            transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut" }}
            style={{ transformOrigin: "230px 105px" }}
          >
            {/* Left Ear */}
            <path
              d="M175,100 C155,20 195,-5 208,5 C220,15 210,75 205,115"
              fill="url(#rabbitSkinDark)"
            />
            {/* Right Ear */}
            <path
              d="M210,105 C200,20 235,-10 248,3 C260,15 240,75 235,115"
              fill="url(#rabbitSkinDark)"
            />
          </motion.g>

          {/* --- HEAD & SPECTACLES IN TIGHT FOCUS --- */}
          {/* Head looking slightly right down towards the shiny tablet */}
          <g id="head" transform="translate(4,4)">
            <ellipse cx="230" cy="130" rx="55" ry="46" fill="url(#rabbitSkinDark)" />

            {/* Nose pointing towards screen */}
            <polygon points="268,135 275,138 268,142" fill="#ff0055" />

            {/* Dark Glasses reflecting screen aura */}
            <g id="glasses-exercise" transform="translate(20, -5)">
              {/* Sunglasses rim on exercise */}
              <path
                d="M215,122 C210,110 245,112 254,124 C255,134 220,136 215,122 Z"
                fill="#111"
                stroke="#222"
                strokeWidth="2"
              />
              {/* Glowing Screen reflection specular circle */}
              <polygon points="230,123  244,118  248,124  234,130" fill="#00f3ff" opacity="0.6" />
            </g>
          </g>

          {/* --- SLIGHTLY CURVED BACK & TORSO (HOODIE) --- */}
          <g id="puffy-torso">
            {/* Leaning Back Curve */}
            <path
              d="M175,260 C155,210 178,160 215,160 L260,160 C270,185 270,225 255,260 Z"
              fill="#181820"
            />
            {/* Soft shadow accent on hoodie */}
            <path d="M170,240 C160,200 175,180 195,170" fill="none" stroke="#0f0f13" strokeWidth="10" />

            {/* Custom Hoodie drawstring floating backwards */}
            <path
              d="M255,180 C275,185 290,195 292,205"
              fill="none"
              stroke="#ff0055"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </g>

          {/* --- ARMS HOLDING STYLISH HANDLEBARS (STRETCHED OUT FRONT) --- */}
          <g id="stretched-arms">
            <path
              d="M245,180 C290,185 350,165 375,155 L380,180"
              fill="none"
              stroke="#131318"
              strokeWidth="22"
              strokeLinecap="round"
            />
            {/* Bunny Hands/paw clasped on handlebar grips */}
            <circle cx="378" cy="160" r="13" fill="url(#rabbitSkinDark)" />
          </g>

          {/* --- COSY BIKE SHORTS --- */}
          <path
            d="M165,245 C165,245 178,285 210,285 C235,285 252,245 252,245 Z"
            fill="url(#shortsBikeGrad)"
          />
        </motion.g>

        {/* --- SECTION 4: THE DYNAMIC ANIMATED PEDALING LEGS --- */}
        {/*
          To create exceptionally real physical pedaling motion without massive code depth,
          we use two beautifully synchronized motion containers that flex/sway
          up & down in opposite sine cycles matching the cranks!
        */}
        {/* LEFT LEG (synchronized with left-crank) */}
        <motion.g
          id="pedal-leg-left"
          animate={{
            y: [8, -12, 8],
            rotate: [3, -5, 3]
          }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          style={{ transformOrigin: "185px 260px" }}
        >
          {/* Thigh (connected to pelvis at 185, 260) */}
          <path
            d="M185,260 L245,310"
            fill="none"
            stroke="url(#shortsBikeGrad)"
            strokeWidth="30"
            strokeLinecap="round"
          />
          {/* Shin to Foot */}
          <path
            d="M245,310 L285,355"
            fill="none"
            stroke="url(#rabbitSkinDark)"
            strokeWidth="22"
            strokeLinecap="round"
          />
          {/* Sneaker resting on pedal path */}
          <ellipse cx="288" cy="358" rx="18" ry="8" fill="#ffffff" />
          <path d="M272,360 L304,360" stroke="#ff0055" strokeWidth="3.5" />
        </motion.g>

        {/* RIGHT LEG (synchronized with right-crank - 180 deg shifted) */}
        <motion.g
          id="pedal-leg-right"
          animate={{
            y: [-12, 8, -12],
            rotate: [-5, 3, -5]
          }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          style={{ transformOrigin: "215px 260px" }}
        >
          {/* Thigh */}
          <path
            d="M215,260 L275,310"
            fill="none"
            stroke="url(#shortsBikeGrad)"
            strokeWidth="30"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Shin to Foot */}
          <path
            d="M275,310 L315,355"
            fill="none"
            stroke="url(#rabbitSkinDark)"
            strokeWidth="22"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Sneaker resting on pedal path */}
          <ellipse cx="318" cy="358" rx="18" ry="8" fill="#e5e5e5" opacity="0.85" />
          <path d="M302,360 L334,360" stroke="#ff0055" strokeWidth="3.5" opacity="0.85" />
        </motion.g>
      </svg>
    </div>
  );
}
