import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Terminal, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Keep visible at top
      if (currentScrollY < 100) {
        setIsVisible(true);
      } else {
        // Hide when scrolling down, show when scrolling up
        if (currentScrollY > lastScrollY) {
          setIsVisible(false); // scrolling down
        } else {
          setIsVisible(true); // scrolling up
        }
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <motion.nav
        id="main-floating-navbar"
        initial={{ y: -100, opacity: 0 }}
        animate={{ 
          y: isVisible ? 0 : -100,
          opacity: isVisible ? 1 : 0 
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-8 left-0 right-0 z-50 flex justify-center px-4 w-full"
      >
        <div className="w-full max-w-5xl bg-white/5 backdrop-blur-xl rounded-full border border-white/10 shadow-2xl px-8 py-3 flex items-center justify-between gap-4 md:gap-8">
          
          {/* Logo Brand Group */}
          <div 
            onClick={() => onNavigate("home")} 
            className="flex items-center gap-2.5 cursor-pointer hover:opacity-90 active:scale-95 transition-all group pointer-events-auto"
            id="navbar-logo-group"
          >
            {/* Custom stylized B / Infinite Loop Logo representing convergence */}
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-[#ff0055] to-[#ff2d75] flex items-center justify-center overflow-hidden">
              <span className="font-mono text-base font-black text-white select-none group-hover:scale-110 transition-transform duration-300">B</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
            </div>
            
            <div className="flex flex-col">
              <span className="font-sans text-sm font-bold tracking-widest text-white leading-none">INNER</span>
              <span className="font-mono text-[9px] tracking-widest uppercase text-white/50 leading-none mt-1">Circle</span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/5 px-2 py-1 rounded-full text-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => onNavigate(item.id)}
                  className={`relative px-4 py-1.5 rounded-full transition-all duration-300 text-xs font-semibold uppercase tracking-widest ${
                    isActive ? "text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBG"
                      className="absolute inset-0 bg-[#ff0055] rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Action CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={() => onNavigate("contact")}
              id="navbar-cta-button"
              className="flex items-center gap-2 bg-gradient-to-r from-[#ff0055] to-[#ff2d75] hover:opacity-95 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full shadow-[0_0_15px_rgba(255,0,85,0.4)] transition-all transform hover:scale-[1.03] active:scale-95 group"
            >
              Apply Club
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white/75 hover:text-white transition-colors"
              id="navbar-mobile-trigger"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Backdrop & Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col justify-center px-8 md:hidden"
            id="mobile-nav-panel"
          >
            <div className="flex flex-col gap-6 text-center">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate(item.id);
                  }}
                  className={`text-2xl font-black uppercase tracking-widest ${
                    activeSection === item.id ? "text-[#ff0055]" : "text-white/60 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="h-px bg-white/10 my-4" />
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate("contact");
                }}
                id="mobile-nav-cta"
                className="w-full max-w-[280px] mx-auto bg-gradient-to-r from-[#ff0055] to-[#ff2d75] py-4 rounded-full text-white font-bold uppercase tracking-widest text-sm shadow-[0_5px_15px_rgba(255,0,85,0.4)]"
              >
                Apply Club
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
