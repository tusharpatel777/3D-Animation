import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { 
  Sparkles, 
  Cpu, 
  Layers, 
  Monitor, 
  Compass, 
  Mail, 
  Send, 
  Github, 
  Twitter, 
  Instagram, 
  Linkedin, 
  CheckCircle2, 
  ArrowRight, 
  ArrowUpRight, 
  MessageSquare,
  AlertCircle,
  Clock,
  Terminal as TerminalIcon,
  HelpCircle
} from "lucide-react";

// Importing custom components
import Navbar from "./components/Navbar.tsx";
import HeroRabbit from "./components/HeroRabbit.tsx";
import BikeRabbit from "./components/BikeRabbit.tsx";
import Marquee from "./components/Marquee.tsx";
import CustomCursor from "./components/CustomCursor.tsx";
import Preloader from "./components/Preloader.tsx";
import SpaceBackground from "./components/SpaceBackground.tsx";
import ScrollReveal from "./components/ScrollReveal.tsx";

// Mock work data (futuristic portfolio items)
const WORK_PROJECTS = [
  {
    id: 1,
    title: "QUANTUM LOGIC",
    category: "Web3 Systems & Design",
    year: "2026",
    color: "from-pink-500/20 to-purple-500/20",
    description: "Architecting decentralized computing visual platforms with real-time consensus telemetry dashboards.",
    accent: "#ff0055"
  },
  {
    id: 2,
    title: "REBEL PROTOCOL",
    category: "AI Interaction Design",
    year: "2026",
    color: "from-purple-500/20 to-indigo-500/20",
    description: "Synthesizing deep-learning audio interfaces with tactile, dark responsive spatial frameworks.",
    accent: "#a855f7"
  },
  {
    id: 3,
    title: "VIRTUAL HORIZON",
    category: "3D Immersive Web",
    year: "2025",
    color: "from-indigo-400/20 to-blue-500/20",
    description: "Developing hyper-performant WebGL creative portfolios for high-fashion digital luxury labels.",
    accent: "#00f3ff"
  }
];

// Testimonials data
const TESTIMONIALS = [
  {
    id: 1,
    quote: "This is hands down the ultimate convergence of creative design and solid technical architecture. The team doesn't just build websites; they engineer digital realities.",
    author: "Elena Vance",
    role: "VP of Product, Solstice AI"
  },
  {
    id: 2,
    quote: "Their focus on micro-interactions, responsive typography, and flawless frame rates completely revolutionized our Web3 launch. Unmatched level of craft.",
    author: "Dorian Mercer",
    role: "Lead Creative, Neon Syndicate"
  }
];

// Cinematic "free-fall" entrance variants (Hollywood-style drop-in)
const dropContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14, delayChildren: 0.25 },
  },
};

const dropItem = {
  hidden: { y: -130, opacity: 0, filter: "blur(14px)", rotateX: -40 },
  show: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    rotateX: 0,
    transition: { type: "spring" as const, stiffness: 210, damping: 17, mass: 0.9 },
  },
};

// Scroll-triggered staggered container
const scrollContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16 } },
};

// 3D card reveal — tilts up out of the screen plane as it enters the viewport
const card3D = {
  hidden: { y: 90, opacity: 0, rotateX: 32, scale: 0.9 },
  show: {
    y: 0,
    opacity: 1,
    rotateX: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 120, damping: 18, mass: 0.8 },
  },
};

// Simple fade-up for headings/copy
const fadeUp = {
  hidden: { y: 44, opacity: 0, filter: "blur(8px)" },
  show: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 140, damping: 18 },
  },
};

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  // Futuristic boot/loading screen state
  const [isLoading, setIsLoading] = useState(true);

  // Hero interactive points states
  const [isPointing, setIsPointing] = useState(false);
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);
  
  // Mouse coordinates tracking for character parallax
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Custom testimonials slider state
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Application form handling states
  const [formData, setFormData] = useState({ name: "", email: "", handle: "", bio: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success">("idle");
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);

  // Refs for scroll offsets
  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const workRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // Scroll animations tracking
  const { scrollYProgress } = useScroll({
    target: homeRef,
    offset: ["start start", "end start"]
  });

  // Scroll values to morph or transition values beautifully on scroll
  const backgroundRedOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const heroScaleFactor = useTransform(scrollYProgress, [0, 0.8], [1, 0.75]);
  const heroTranslateDown = useTransform(scrollYProgress, [0, 0.8], [0, 220]);

  // Handle cursor positioning coordinates
  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const width = window.innerWidth;
    const height = window.innerHeight;
    // Map coordinate space to center offset (-0.5 to 0.5)
    const relativeX = (clientX / width) - 0.5;
    const relativeY = (clientY / height) - 0.5;
    setMousePosition({ x: relativeX, y: relativeY });
  };

  // Section observer for updating navbar active index on scroll
  useEffect(() => {
    const sections = [
      { id: "home", ref: homeRef },
      { id: "about", ref: aboutRef },
      { id: "services", ref: servicesRef },
      { id: "work", ref: workRef },
      { id: "contact", ref: contactRef },
    ];

    const handleScrollUpdate = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      for (const section of sections) {
        if (!section.ref.current) continue;
        const top = section.ref.current.offsetTop;
        const height = section.ref.current.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          setActiveSection(section.id);
        }
      }
    };

    window.addEventListener("scroll", handleScrollUpdate, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollUpdate);
  }, []);

  // Smooth scroll trigger to target section
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    let targetElement: HTMLElement | null = null;
    if (sectionId === "home") targetElement = homeRef.current;
    if (sectionId === "about") targetElement = aboutRef.current;
    if (sectionId === "services") targetElement = servicesRef.current;
    if (sectionId === "work") targetElement = workRef.current;
    if (sectionId === "contact") targetElement = contactRef.current;

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Submitting secure mock visual terminal logging for application
  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setFormStatus("sending");
    setTerminalLogs(["INJECTING ENCRYPTED PAYLOAD...", "RESOLVING CLUB MEMBERSHIP HOST..."]);

    const appendLogs = [
      "SYNCHRONIZING INNER-CIRCLE PROTOCOL...",
      "VERIFYING PENDING APPLICATION INTEGRITY...",
      "ENCRYPTION KEY GENERATED FOR USER: " + formData.email.toUpperCase(),
      "SUCCESS: USER CREDENTIAL DATA TRANSFERRED SECURELY."
    ];

    appendLogs.forEach((log, index) => {
      setTimeout(() => {
        setTerminalLogs(prev => [...prev, log]);
        if (index === appendLogs.length - 1) {
          setFormStatus("success");
        }
      }, (index + 1) * 600);
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="bg-black text-white relative min-h-screen overflow-x-hidden selection:bg-[#ff0055] font-sans"
    >
      {/* Futuristic boot/loading sequence */}
      <AnimatePresence>
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* Deep-space animated starfield behind everything */}
      <SpaceBackground />

      {/* Absolute high-fidelity cursor overlay */}
      <CustomCursor />

      {/* Floating Glassmorphism Header */}
      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

      {/* ==================================== */}
      {/* SECTION 1: HERO SECTION             */}
      {/* ==================================== */}
      <section
        ref={homeRef}
        id="home"
        className="relative z-10 min-h-screen flex flex-col items-center justify-between overflow-hidden pt-28 md:pt-32"
      >
        {/* Cinematic Backdrop Glow Transition Layer */}
        <motion.div 
          style={{ opacity: backgroundRedOpacity }}
          className="absolute inset-0 bg-[#000000] z-0 pointer-events-none"
        >
          {/* Elegant Magazine Backlight Ambient Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#ff0055]/20 blur-[130px] rounded-full opacity-40" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-[#ff2d75]/10 blur-[100px] rounded-full" />
          
          {/* Soft vignette shading layer */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />
          
          {/* Modern Noise Texture Overlay */}
          <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-black via-white to-black mix-blend-overlay" />
        </motion.div>

        {/* --- MASSIVE TYPOGRAPHY (BACKGROUND LAYER) --- */}
        <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12 md:p-16 select-none pointer-events-none z-10 overflow-hidden">
          <motion.h1 
            style={{ y: useTransform(scrollYProgress, [0, 1], [0, -120]) }}
            className="text-[15vw] font-black tracking-tighter leading-none text-white/[0.04] font-display uppercase m-0 select-none"
          >
            INNER
          </motion.h1>
          <motion.h1 
            style={{ y: useTransform(scrollYProgress, [0, 1], [0, 120]) }}
            className="text-[15vw] font-black tracking-tighter leading-none text-white/[0.04] font-display uppercase self-end m-0 select-none"
          >
            CIRCLE
          </motion.h1>
        </div>

        {/* --- MAIN HERO INTERACTIVE PORTAL GRID --- */}
        <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center z-20 flex-grow relative">
          
          {/* Left side column: Interactive action capsules */}
          <motion.div
            variants={dropContainer}
            initial="hidden"
            animate={isLoading ? "hidden" : "show"}
            className="md:col-span-5 flex flex-col justify-center gap-4 text-left pointer-events-auto [perspective:1000px]"
          >

            {/* Modern subhead info badge */}
            <motion.div
              variants={dropItem}
              className="flex items-center gap-2 text-[#ff0055] font-mono text-xs tracking-[0.25em] uppercase font-semibold mb-2"
            >
              <Sparkles className="w-4 h-4" />
              EXCLUSIVE WEB3 ACCESS
            </motion.div>

            <motion.h1
              variants={dropItem}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-none text-white whitespace-pre-line"
            >
              CRAFTING THE{"\n"}<span className="text-[#ff0055]">NEXT FUTURE</span>{"\n"}DIGITAL REBELLION.
            </motion.h1>

            <motion.p
              variants={dropItem}
              className="text-white/60 text-xs sm:text-sm mt-3 max-w-md leading-relaxed"
            >
              Hover over the access nodes below to engage the visual telemetry core and trigger high-end custom responses.
            </motion.p>

            {/* INTERACTIVE ACCESS BUTTON CAPSULES MATCHING VIDEO (00:06) */}
            <motion.div variants={dropItem} className="flex flex-col gap-3 mt-6 lg:mt-8 w-full max-w-sm" id="hero-access-capsules">
              {[
                "Private Discord & Networking",
                "Weekly Market Alpha Drops",
                "Exclusive Web3 Tooling Access"
              ].map((text, i) => {
                const isItemActive = activeItemIndex === i;
                return (
                  <motion.div
                    key={i}
                    onMouseEnter={() => {
                      setIsPointing(true);
                      setActiveItemIndex(i);
                    }}
                    onMouseLeave={() => {
                      setIsPointing(false);
                      setActiveItemIndex(null);
                    }}
                    whileHover={{ scale: 1.02, x: 8 }}
                    transition={{ type: "spring", stiffness: 450, damping: 25 }}
                    className={`relative px-5 py-4 rounded-full border cursor-pointer select-none transition-all duration-300 pointer-events-auto flex items-center justify-between ${
                      isItemActive 
                        ? "bg-white text-black border-white shadow-[0_0_25px_rgba(255,255,255,0.4)]" 
                        : "bg-white/[0.04] text-white border-white/10 hover:border-white/20 hover:bg-white/[0.07]"
                    }`}
                    id={`access-capsule-${i}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[10px] font-bold ${isItemActive ? 'bg-black text-white' : 'bg-white/10 text-[#ff0055]'}`}>
                        {i + 1}
                      </span>
                      <span className="font-sans text-xs sm:text-sm font-bold tracking-wide">{text}</span>
                    </div>
                    <ArrowRight className={`w-4 h-4 transition-transform ${isItemActive ? 'translate-x-0.5 text-black' : 'text-white/30'}`} />
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Center Column: Huge 3D Standing Rabbit Character */}
          <div className="md:col-span-7 flex justify-center items-center h-full relative pointer-events-none md:pointer-events-auto">
            <motion.div
              initial={{ y: -280, opacity: 0, rotate: -7 }}
              animate={isLoading ? { y: -280, opacity: 0 } : { y: 0, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 80, damping: 11, mass: 1.3, delay: 0.55 }}
              className="relative w-full flex justify-center"
            >
            <motion.div
              style={{
                scale: heroScaleFactor,
                y: heroTranslateDown
              }}
              className="relative w-full flex justify-center"
            >
              <HeroRabbit
                isPointing={isPointing}
                activeItemIndex={activeItemIndex}
                mousePosition={mousePosition}
              />
            </motion.div>
            </motion.div>
          </div>

        </div>

        {/* --- MASSIVE TYPOGRAPHY AT BOTTOM: "INNER CIRCLE" (STRETCHED) --- */}
        <div className="w-full relative py-6 z-10 selection:bg-white select-none pointer-events-none bg-gradient-to-t from-black via-black/30 to-transparent">
          <motion.div 
            initial={{ letterSpacing: "0.05em", scale: 0.95, opacity: 0 }}
            animate={{ letterSpacing: "0.22em", scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-center font-display text-[10vw] sm:text-[9vw] font-black tracking-[0.25em] text-white leading-none uppercase select-none opacity-95"
            style={{
              fontStretch: "extra-expanded",
              textShadow: "0 10px 30px rgba(0,0,0,0.8)"
            }}
          >
            INNER CIRCLE
          </motion.div>
        </div>

        {/* --- EDITORIAL BOTTOM DECK (SCROLL EXPLORATION & BEYOND THE MIRROR) --- */}
        <div className="w-full max-w-7xl mx-auto px-6 pb-8 pt-4 flex flex-col sm:flex-row items-center justify-between z-20 border-t border-white/5 font-mono text-[9px] uppercase tracking-[0.3em] text-white/40 gap-4 select-none">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#ff0055] rounded-full animate-ping" />
            <span>Scroll Exploration</span>
          </div>
          <div className="text-center font-bold tracking-[0.4em] text-white/80">
            BEYOND THE MIRROR // IC_PROJECT_92E
          </div>
          <div className="flex items-center gap-4">
            <span>SYS_OK // 120 FPS</span>
            <div className="w-16 h-[1px] bg-white/20" />
          </div>
        </div>

      </section>

      {/* ==================================== */}
      {/* SECTION 2: SCROLL TRANSITION / ABOUT */}
      {/* ==================================== */}
      <section
        ref={aboutRef}
        id="about"
        className="relative z-10 bg-gradient-to-b from-black/95 via-[#030303]/85 to-[#08080c]/90 py-24 sm:py-32 overflow-hidden border-t border-white/5"
      >
        <div className="absolute inset-0 bg-radial-[circle_at_bottom_right,_var(--tw-gradient-stops)] from-purple-500/5 via-transparent to-transparent pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Column Left: Elite large editorial typography paragraphs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Custom styled badge */}
            <div className="flex items-center gap-1.5 text-white/40 font-mono text-xs tracking-[0.25em] uppercase font-bold mb-6">
              <span className="w-2 h-2 rounded-full bg-[#ff0055]" />
              THE CLUB CORE / PROTOCOLS
            </div>

            <div
              className="space-y-8 font-sans leading-relaxed selection:bg-[#ff0055]"
              id="editorial-text-container"
            >
              {/* Scroll-driven word-by-word reveal (mirrors reference video) */}
              <ScrollReveal
                className="text-xl sm:text-2xl lg:text-3xl font-display tracking-tight leading-snug"
                text="Welcome to the ultimate convergence of digital rebels, underground creators, and top-tier product builders who refuse to follow guidelines."
                highlight={[
                  "ultimate", "convergence", "digital", "rebels",
                  "top-tier", "product", "builders", "guidelines",
                ]}
              />

              <div className="border-l-2 border-[#ff0055] pl-4">
                <ScrollReveal
                  className="text-xs sm:text-sm font-mono tracking-wider italic"
                  text="This is where high-end design aesthetics meet pure technical execution without the corporate bureaucracy and meaningless standard aesthetics."
                  highlight={["high-end", "technical", "execution"]}
                />
              </div>

              <ScrollReveal
                className="text-sm sm:text-base"
                text="We gather in the shadows to build the next generation of scalable interfaces, automated workflows, and decentralized assets that move the cultural needle forward. Experience zero-bullshit networking, weekly alpha allocations, and unreleased toolkits to shape the Internet's landscape."
                highlight={[
                  "next", "generation", "scalable", "interfaces",
                  "automated", "workflows", "decentralized", "assets",
                  "cultural", "needle", "alpha", "allocations", "unreleased",
                ]}
              />

              <ScrollReveal
                className="text-sm sm:text-base"
                text="This is not another social club for casual enthusiasts or template consumers. This is a highly selective environment engineered for hyper-productive creators, UI/UX visionaries, and AI prompt architects who operate at the absolute limits of digital product creation."
                highlight={[
                  "not", "another", "highly", "selective", "environment",
                  "hyper-productive", "creators", "UIUX", "visionaries",
                  "AI", "prompt", "architects", "absolute", "limits",
                ]}
              />
            </div>

            {/* Quick specifications row info */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/10 mt-10">
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-bold text-white leading-none">120+</span>
                <span className="block font-mono text-[9px] uppercase tracking-widest text-white/40 mt-1">Global Rebels</span>
              </div>
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-bold text-[#ff0055] leading-none">$4.2M</span>
                <span className="block font-mono text-[9px] uppercase tracking-widest text-white/40 mt-1">Alpha Generated</span>
              </div>
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-bold text-white leading-none">24/7</span>
                <span className="block font-mono text-[9px] uppercase tracking-widest text-white/40 mt-1">Node Telemetry</span>
              </div>
            </div>

          </div>

          {/* Column Right: Exercise bike pedaling rabbit setup */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ delay: 0.15, duration: 0.8, type: "spring" }}
              className="w-full flex justify-center relative bg-gradient-to-tr from-white/[0.02] to-transparent p-4 sm:p-6 rounded-3xl border border-white/5 shadow-2xl"
            >
              {/* Spinning corner neon light bars */}
              <div className="absolute top-0 left-0 w-8 h-[1px] bg-gradient-to-r from-[#ff0055] to-transparent" />
              <div className="absolute top-0 left-0 h-8 w-[1px] bg-gradient-to-b from-[#ff0055] to-transparent" />
              <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-gradient-to-l from-indigo-500 to-transparent" />
              <div className="absolute bottom-0 right-0 h-8 w-[1px] bg-gradient-to-t from-indigo-500 to-transparent" />

              {/* Glowing Exercise Bike Rabbit */}
              <BikeRabbit />
            </motion.div>
          </div>

        </div>

        {/* Slow seamless moving horizontal logos row */}
        <div className="mt-20 sm:mt-28">
          <Marquee />
        </div>

      </section>

      {/* ==================================== */}
      {/* SECTION 3: SERVICES (INTERACTIVE)    */}
      {/* ==================================== */}
      <section
        ref={servicesRef}
        id="services"
        className="relative z-10 bg-[#050508]/85 py-24 sm:py-32 overflow-hidden border-t border-white/5"
      >
        <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-[#ff0055]/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Futuristic space layer: drifting orbs, perspective grid, scanline */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[15%] left-[8%] w-2 h-2 rounded-full bg-[#ff0055]/60 blur-[1px] animate-float-slow" />
          <div className="absolute top-[60%] left-[20%] w-1.5 h-1.5 rounded-full bg-indigo-400/50 blur-[1px] animate-float-slow [animation-delay:-3s]" />
          <div className="absolute top-[30%] right-[15%] w-1.5 h-1.5 rounded-full bg-purple-400/50 blur-[1px] animate-float-slow [animation-delay:-5s]" />
          <div className="absolute bottom-[20%] left-[40%] w-1 h-1 rounded-full bg-white/40 animate-float-slow [animation-delay:-1.5s]" />
          {/* Faint perspective grid floor */}
          <div className="absolute bottom-0 left-0 right-0 h-[35%] opacity-[0.07] bg-[linear-gradient(to_right,#ff0055_1px,transparent_1px),linear-gradient(to_bottom,#ff0055_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_top,black,transparent)]" />
          {/* Sweeping scanline */}
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#ff0055]/10 to-transparent animate-scan" />
        </div>

        <div className="w-full max-w-7xl mx-auto px-6 relative">

          <motion.div
            variants={scrollContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6"
          >
            <motion.div variants={fadeUp} className="text-left">
              <span className="font-mono text-xs tracking-[0.25em] text-[#ff0055] uppercase font-bold block mb-3">Capabilities / Core</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white m-0">
                OUR DIGITAL SERVICES
              </h2>
            </motion.div>
            <motion.p variants={fadeUp} className="text-white/50 text-xs sm:text-sm max-w-sm m-0 text-left md:text-right leading-relaxed">
              We deliver award-winning microservices, cutting-edge interactive WebGL designs, and custom AI products optimized for conversion.
            </motion.p>
          </motion.div>

          {/* BENTO CARD GRID */}
          <motion.div
            variants={scrollContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 [perspective:1400px]"
            id="services-bento-grid"
          >

            {/* Bento Card 1: AI Design (Tall 4-column) */}
            <motion.div
              variants={card3D}
              whileHover={{ y: -10, rotateX: -4, rotateY: 4 }}
              className="md:col-span-4 bg-gradient-to-b from-white/[0.04] to-black border border-white/5 p-8 rounded-3xl flex flex-col justify-between min-h-[340px] text-left relative group overflow-hidden [transform-style:preserve-3d]"
              id="service-card-ai"
            >
              {/* Glow overlay */}
              <div className="absolute inset-0 bg-[#ff0055]/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="absolute -right-12 -top-12 w-32 h-32 bg-[#ff0055]/10 rounded-full blur-2xl group-hover:bg-[#ff0055]/20 transition-all duration-500" />
              
              <div className="bg-white/5 w-12 h-12 rounded-2xl flex items-center justify-center text-[#ff0055] border border-white/10 group-hover:bg-[#ff0055] group-hover:text-white transition-all duration-300">
                <Cpu className="w-6 h-6" />
              </div>

              <div>
                <span className="font-mono text-[10px] tracking-widest uppercase text-white/40 block mb-2">INTELLIGENT PRODUCTION</span>
                <h3 className="font-display text-xl font-bold uppercase text-white mb-2">AI Design</h3>
                <p className="text-white/50 text-xs sm:text-sm leading-relaxed m-0">
                  Synthesizing next-level generative layouts, custom prompt vectors, and visual models optimized for premium branding campaigns.
                </p>
              </div>
            </motion.div>

            {/* Bento Card 2: Web Experiences (Wide 8-column) */}
            <motion.div
              variants={card3D}
              whileHover={{ y: -10, rotateX: -4, rotateY: -3 }}
              className="md:col-span-8 bg-gradient-to-b from-white/[0.04] to-black border border-white/5 p-8 rounded-3xl flex flex-col justify-between min-h-[340px] text-left relative group overflow-hidden [transform-style:preserve-3d]"
              id="service-card-web"
            >
              <div className="absolute inset-0 bg-indigo-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="absolute right-0 bottom-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-all duration-500" />

              <div className="flex justify-between items-start">
                <div className="bg-white/5 w-12 h-12 rounded-2xl flex items-center justify-center text-indigo-400 border border-white/10 group-hover:bg-indigo-400 group-hover:text-black transition-all duration-300">
                  <Monitor className="w-6 h-6" />
                </div>
                <div className="font-mono text-[10px] bg-[#ff1493]/10 text-[#ff1493] px-3 py-1 rounded-full uppercase tracking-widest font-black">
                  POPULAR
                </div>
              </div>

              <div className="max-w-md">
                <span className="font-mono text-[10px] tracking-widest uppercase text-white/40 block mb-2">WebGL & THREEJS LAYOUTS</span>
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-white mb-2">Web Experiences</h3>
                <p className="text-white/50 text-xs sm:text-sm leading-relaxed m-0">
                  Building interactive 3D frontends, butter-smooth scroll-triggered interfaces, and full-stack bespoke client tools that render flawlessly at 120 FPS.
                </p>
              </div>
            </motion.div>

            {/* Bento Card 3: Creative Direction (Wide 8-column) */}
            <motion.div
              variants={card3D}
              whileHover={{ y: -10, rotateX: -4, rotateY: 3 }}
              className="md:col-span-8 bg-gradient-to-b from-white/[0.04] to-black border border-white/5 p-8 rounded-3xl flex flex-col justify-between min-h-[340px] text-left relative group overflow-hidden [transform-style:preserve-3d]"
              id="service-card-direction"
            >
              <div className="absolute inset-0 bg-purple-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="absolute left-1/3 top-1/4 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl" />

              <div className="bg-white/5 w-12 h-12 rounded-2xl flex items-center justify-center text-purple-400 border border-white/10 group-hover:bg-purple-400 group-hover:text-black transition-all duration-300">
                <Compass className="w-6 h-6" />
              </div>

              <div className="max-w-lg">
                <span className="font-mono text-[10px] tracking-widest uppercase text-white/40 block mb-2">BRAND ELEVATION</span>
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-white mb-2">Creative Direction</h3>
                <p className="text-white/50 text-xs sm:text-sm leading-relaxed m-0">
                  Defining the fundamental visual tone, digital systems, typographic hierarchies, and styling directives to separate high-end brands from commercial noise.
                </p>
              </div>
            </motion.div>

            {/* Bento Card 4: Motion Graphics (Tall 4-column) */}
            <motion.div
              variants={card3D}
              whileHover={{ y: -10, rotateX: -4, rotateY: -4 }}
              className="md:col-span-4 bg-gradient-to-b from-white/[0.04] to-black border border-white/5 p-8 rounded-3xl flex flex-col justify-between min-h-[340px] text-left relative group overflow-hidden [transform-style:preserve-3d]"
              id="service-card-motion"
            >
              <div className="absolute inset-0 bg-emerald-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="absolute -left-12 -bottom-12 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all duration-500" />

              <div className="bg-white/5 w-12 h-12 rounded-2xl flex items-center justify-center text-emerald-400 border border-white/10 group-hover:bg-emerald-400 group-hover:text-black transition-all duration-300">
                <Layers className="w-6 h-6" />
              </div>

              <div>
                <span className="font-mono text-[10px] tracking-widest uppercase text-white/40 block mb-2">INTERACTIVE ANIMATION</span>
                <h3 className="font-display text-xl font-bold uppercase text-white mb-2">Motion Graphics</h3>
                <p className="text-white/50 text-xs sm:text-sm leading-relaxed m-0">
                  Drafting flawless cinematic loops, particle visualizers, and state-transitions designed to capture user focus instantly.
                </p>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </section>

      {/* ==================================== */}
      {/* SECTION 4: WORK (FEATURED GRID)      */}
      {/* ==================================== */}
      <section
        ref={workRef}
        id="work"
        className="relative z-10 bg-gradient-to-b from-[#050508]/85 to-black/90 py-24 sm:py-32 overflow-hidden border-t border-white/5"
      >
        <div className="absolute inset-0 bg-radial-[circle_at_bottom_left,_var(--tw-gradient-stops)] from-[#ff0055]/5 via-transparent to-transparent pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-6">
          
          <motion.div
            variants={scrollContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6"
          >
            <motion.div variants={fadeUp} className="text-left">
              <span className="font-mono text-xs tracking-[0.25em] text-[#ff0055] uppercase font-bold block mb-3">Portfolio / Selected</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white m-0">
                FEATURED WORK
              </h2>
            </motion.div>
            <motion.p variants={fadeUp} className="text-white/50 text-xs sm:text-sm max-w-sm m-0 text-left md:text-right leading-relaxed">
              Take a look at our curated releases where technical performance integrates with bold digital style.
            </motion.p>
          </motion.div>

          {/* Cinematic Work Project Columns */}
          <motion.div
            variants={scrollContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 [perspective:1400px]"
            id="work-cinematic-grid"
          >
            {WORK_PROJECTS.map((project, i) => (
              <motion.div
                key={project.id}
                id={`work-project-card-${project.id}`}
                variants={card3D}
                whileHover={{ y: -12, rotateX: -5, rotateY: 4 }}
                className="group relative bg-[#0e0e12]/60 rounded-3xl overflow-hidden border border-white/5 flex flex-col justify-between h-[450px] text-left hover:border-white/10 hover:shadow-[0_20px_40px_rgba(0,0,0,0.8)] transition-all duration-300 [transform-style:preserve-3d]"
              >
                {/* Colored visual placeholder box at the top */}
                <div className={`h-48 w-full bg-gradient-to-tr ${project.color} relative overflow-hidden flex items-center justify-center`}>
                  {/* Subtle visual grid motif representing design guidelines */}
                  <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_14px]" />
                  
                  {/* Holographic glowing sphere inside card */}
                  <motion.div 
                    animate={{ 
                      scale: [1, 1.15, 1], 
                      rotate: [0, 180, 360] 
                    }}
                    transition={{ repeat: Infinity, duration: 6 + i * 2, ease: "linear" }}
                    className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center relative bg-black/40 shadow-inner"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#ff0055] to-indigo-500 blur-md opacity-75" />
                    <Sparkles className="w-4 h-4 text-white absolute z-10" />
                  </motion.div>

                  {/* Absolute metadata pill */}
                  <div className="absolute top-4 left-4 font-mono text-[9px] bg-black/75 backdrop-blur-md px-3 py-1 rounded-full text-white/60 tracking-widest border border-white/1.0 font-bold">
                    {project.year} • RELEASED
                  </div>
                </div>

                {/* Info body representation */}
                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="font-mono text-[10px] tracking-widest text-[#ff0055] uppercase font-bold block">
                      {project.category}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#ff0055] transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-white/55 text-xs sm:text-sm leading-relaxed m-0">
                      {project.description}
                    </p>
                  </div>

                  {/* Open Link Indicator */}
                  <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono tracking-widest uppercase text-white/50 group-hover:text-white transition-colors">
                    <span>LAUNCH PORTAL</span>
                    <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Curated Client Quotes slider panel */}
          <div className="mt-24 bg-gradient-to-tr from-white/[0.02] to-transparent p-8 sm:p-12 rounded-3xl border border-white/5 max-w-5xl mx-auto" id="quotes-slider">
            <div className="flex justify-between items-start mb-6">
              <MessageSquare className="w-8 h-8 text-[#ff0055] opacity-85" />
              
              {/* Manual slides dots */}
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentTestimonial(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      currentTestimonial === idx ? "bg-[#ff0055] w-6" : "bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Slide block with simple cross-fades */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="text-left"
              >
                <blockquote className="font-display text-lg sm:text-xl lg:text-2xl text-white font-medium tracking-tight leading-relaxed m-0">
                  "{TESTIMONIALS[currentTestimonial].quote}"
                </blockquote>
                
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#ff0055] to-indigo-500 p-[1px] flex items-center justify-center">
                    <div className="w-full h-full rounded-full bg-black flex items-center justify-center font-mono text-xs font-bold text-[#ff0055]">
                      {TESTIMONIALS[currentTestimonial].author[0]}
                    </div>
                  </div>
                  <div>
                    <span className="block font-sans text-xs sm:text-sm font-bold text-white">
                      {TESTIMONIALS[currentTestimonial].author}
                    </span>
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-white/50 mt-0.5">
                      {TESTIMONIALS[currentTestimonial].role}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* ==================================== */}
      {/* SECTION 5: APPLICATION FORM          */}
      {/* ==================================== */}
      <section
        ref={contactRef}
        id="contact"
        className="relative z-10 bg-black/80 py-24 sm:py-32 overflow-hidden border-t border-white/5"
      >
        {/* Glowing central node */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-[#ff0055]/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="w-full max-w-4xl mx-auto px-6 relative z-10 text-center">
          
          <div className="max-w-2xl mx-auto mb-16">
            <span className="font-mono text-xs tracking-[0.25em] text-[#ff0055] uppercase font-black px-4 py-1.5 rounded-full bg-[#ff0055]/10 border border-[#ff0055]/20 inline-block mb-4">
              MEMBERSHIP REGISTRATION
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white mt-2 mb-4">
              JOIN THE CIRCLE
            </h2>
            <p className="text-white/60 text-xs sm:text-sm leading-relaxed max-w-md mx-auto m-0">
              Submit your encrypted developer handles to initiate core authorization screening and gain immediate community access keys.
            </p>
          </div>

          {/* Secure Interactive Application Hub Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch text-left">
            
            {/* Column Left: High-end Form Card */}
            <div className="md:col-span-7 bg-[#050508] border border-white/5 p-6 sm:p-8 rounded-3xl shadow-xl">
              <form onSubmit={handleApply} className="space-y-5" id="member-form">
                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-widest text-white/50 mb-2 font-black">
                    What is your handle name?
                  </label>
                  <input
                    type="text"
                    required
                    disabled={formStatus !== "idle"}
                    placeholder="e.g. Rebel Neo"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-4 py-3.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#ff0055] focus:ring-1 focus:ring-[#ff0055] transition-all disabled:opacity-40"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-widest text-white/50 mb-2 font-black">
                    Secure Contact Electronic Mail
                  </label>
                  <input
                    type="email"
                    required
                    disabled={formStatus !== "idle"}
                    placeholder="neo@rebelprotocol.xyz"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-4 py-3.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#ff0055] focus:ring-1 focus:ring-[#ff0055] transition-all disabled:opacity-40"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-widest text-white/50 mb-2 font-black">
                      Social Link/X Handle
                    </label>
                    <input
                      type="text"
                      disabled={formStatus !== "idle"}
                      placeholder="@neo_rebel"
                      value={formData.handle}
                      onChange={(e) => setFormData(prev => ({ ...prev, handle: e.target.value }))}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-4 py-3.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#ff0055] transition-all disabled:opacity-40"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-widest text-white/50 mb-2 font-black">
                      Primary craft/Node
                    </label>
                    <select
                      disabled={formStatus !== "idle"}
                      className="w-full bg-[#0d0d12] border border-white/10 rounded-2xl px-4 py-3.5 text-xs text-white/60 focus:outline-none focus:border-[#ff0055] transition-all disabled:opacity-40 appearance-none"
                    >
                      <option>AI Visual Integrator</option>
                      <option>Full-stack Engineer</option>
                      <option>Creative UI/UX Designer</option>
                      <option>Crypto Trader/Alpha Node</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-widest text-white/50 mb-2 font-black">
                    State brief bio / capabilities payload
                  </label>
                  <textarea
                    rows={3}
                    disabled={formStatus !== "idle"}
                    placeholder="We ship fast responsive code at 120fps..."
                    value={formData.bio}
                    onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-4 py-3.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#ff0055] focus:ring-1 focus:ring-[#ff0055] transition-all disabled:opacity-40 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus !== "idle"}
                  className="w-full bg-gradient-to-r from-[#ff0055] to-[#ff2d75] hover:opacity-95 text-white text-xs font-bold uppercase tracking-widest py-4 rounded-2xl shadow-[0_5px_15px_rgba(255,0,85,0.25)] transition-all flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50"
                >
                  {formStatus === "idle" && (
                    <>
                      SUBMIT APPLICATION PAYLOAD
                      <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  )}
                  {formStatus === "sending" && "TRANSMITTING DATA CORE..."}
                  {formStatus === "success" && "PAYLOAD UPLOADED SUCCESSFULLY"}
                </button>
              </form>
            </div>

            {/* Column Right: Live Terminal Action logs */}
            <div className="md:col-span-5 bg-black border border-white/10 p-6 rounded-3xl flex flex-col justify-between font-mono text-xs text-[#00ff44] overflow-hidden min-h-[300px]">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff0055]" />
                    <span className="font-bold tracking-widest text-white text-[10px]">CORE_LOG_CMD</span>
                  </div>
                  <span className="text-[9px] text-white/30 truncate">PORT: 3000 // SECURE</span>
                </div>

                {/* Simulated live telemetry log outputs */}
                <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                  <p className="text-white/40 leading-normal m-0">[SYSTEM] SECURE CORE CONNECTED.</p>
                  <p className="text-white/40 leading-normal m-0">[SYSTEM] AWWWARDS ENVELOPE ONLINE.</p>
                  
                  {terminalLogs.length === 0 && (
                    <p className="text-white/30 italic animate-pulse m-0">Awaiting payload injection to trigger logging stream...</p>
                  )}

                  {terminalLogs.map((log, i) => (
                    <p 
                      key={i} 
                      className={`leading-normal m-0 ${
                        log.startsWith("SUCCESS") ? "text-[#00ff44]" : "text-white/90"
                      }`}
                    >
                      &gt; {log}
                    </p>
                  ))}
                </div>
              </div>

              {/* Status footer inside terminal */}
              <div className="border-t border-white/10 pt-3 mt-6 flex items-center justify-between text-[10px] text-white/50">
                <span className="flex items-center gap-1.5">
                  <TerminalIcon className="w-3.5 h-3.5 text-[#ff0055]" />
                  ACTIVE CONSOLE
                </span>
                <span className="text-white/30 font-mono text-[9px] tracking-wider font-semibold">128-SHA KEYS</span>
              </div>
            </div>

          </div>

          {/* Large bottom luxury call-to-action */}
          <div className="mt-28 border-t border-white/10 pt-20 max-w-3xl mx-auto" id="epic-cta-box">
            <span className="font-mono text-[#ff0055] tracking-[0.3em] uppercase text-[10px] font-black block mb-4">
              LET'S COOPERATE
            </span>
            <h3 className="font-display text-2xl sm:text-3.5xl lg:text-4.5xl font-extrabold uppercase text-white tracking-tight leading-tight mb-8">
              Let's Build Something Extraordinary
            </h3>
            
            <button 
              onClick={() => handleNavigate("contact")}
              id="center-magnetic-explore-btn"
              className="px-8 py-4 bg-white text-black font-mono text-xs font-bold tracking-widest uppercase rounded-full hover:bg-[#ff0055] hover:text-white transition-all transform hover:scale-[1.05] active:scale-95 duration-300 shadow-[0_10px_25px_rgba(255,255,255,0.15)] flex items-center gap-3.5 mx-auto hover-magnetic"
            >
              Get Authorised Keys
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* ==================================== */}
      {/* FOOTER SECTION: MINIMAL LUXURY DECK  */}
      {/* ==================================== */}
      <footer className="relative z-10 bg-[#030303]/90 text-white/40 font-mono text-xs border-t border-white/5 py-12 select-none">
        <div className="w-full max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          {/* Logo brand copyrights */}
          <div className="flex flex-col gap-1.5 text-center md:text-left">
            <span className="text-white font-bold uppercase tracking-widest text-sm leading-none flex items-center justify-center md:justify-start gap-2">
              <span className="w-3.5 h-3.5 rounded-md bg-[#ff0055] inline-block" />
              INNER CIRCLE
            </span>
            <span className="text-[10px] uppercase tracking-wider text-white/30">
              © 2026 Inner Circle Club. All rights reserved. Registered node.
            </span>
          </div>

          {/* Social Icons Links list */}
          <div className="flex items-center gap-5 justify-center">
            {[
              { icon: Github, link: "https://github.com" },
              { icon: Twitter, link: "https://twitter.com" },
              { icon: Instagram, link: "https://instagram.com" },
              { icon: Linkedin, link: "https://linkedin.com" }
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.link}
                target="_blank"
                rel="no-referrer"
                className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 hover:border-white/30 hover:bg-[#ff0055]/10 hover:text-white text-white/50 transition-all flex items-center justify-center cursor-pointer"
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          {/* Secondary micro regulatory links */}
          <div className="flex gap-4 text-[10px] tracking-wider uppercase font-semibold text-white/30">
            <button onClick={() => handleNavigate("home")} className="hover:text-white transition-colors cursor-pointer">Back to top</button>
            <span>•</span>
            <span className="select-none">SHA_256 SECURED</span>
          </div>

        </div>
      </footer>
    </div>
  );
}
