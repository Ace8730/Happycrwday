"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PreFlightLoader from "@/components/PreFlightLoader";
import BoardingPass from "@/components/BoardingPass";
import CockpitPA from "@/components/CockpitPA";
import ScrollJourney from "@/components/ScrollJourney";
import Superpowers from "@/components/Superpowers";
import PolaroidGallery from "@/components/PolaroidGallery";
import { Plane, Heart, Navigation, Star } from "lucide-react";

export default function Home() {
  const [isBoarded, setIsBoarded] = useState(false);

  return (
    <main className="min-h-screen w-full relative overflow-x-hidden">
      {/* 1. Cinematic Entry Pre-Flight Loader */}
      <PreFlightLoader onBoarded={() => setIsBoarded(true)} />

      {/* 2. Main High-Fidelity Tribute Dashboard */}
      <AnimatePresence>
        {isBoarded && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="main-wrapper"
          >
            {/* Global floating flight path accent */}
            <div 
              className="absolute pointer-events-none z-0"
              style={{
                top: "800px",
                right: "5%",
                opacity: 0.03
              }}
            >
              <Navigation 
                className="-rotate-12" 
                style={{ 
                  width: "600px", 
                  height: "600px",
                  color: "#FFFFFF" 
                }} 
              />
            </div>

            {/* A. Hero Banner (Sky Canopy Header) */}
            <header className="content-section text-center pt-24 pb-12 flex flex-col items-center relative">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="mb-6"
              >
                {/* Elite decorative wing badge */}
                <div 
                  className="flex items-center gap-3 px-4 py-2 rounded-full text-xs font-mono font-bold tracking-widest uppercase"
                  style={{
                    backgroundColor: "rgba(212, 175, 55, 0.1)",
                    border: "1px solid rgba(212, 175, 55, 0.3)",
                    color: "#D4AF37"
                  }}
                >
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37] animate-spin" style={{ animationDuration: '6s' }} />
                  IndiGo Special Tribute
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37] animate-spin" style={{ animationDuration: '6s' }} />
                </div>
              </motion.div>

              <motion.h1
                initial={{ y: 25, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight max-w-4xl"
              >
                Happy International <br />
                <span className="text-glow-cyan text-[#00ADEF]">Cabin Crew Day</span> <br />
                <span className="text-glow-gold text-[#D4AF37] font-semibold">Shiksha Thapa</span>
              </motion.h1>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-[#B0C4DE] font-light max-w-2xl text-base md:text-lg leading-relaxed mb-10"
              >
                Today, we honor your grace, safety leadership, and endless dedication walking down the aisles at 35,000 feet. You represent Indigo Airlines with unparalleled beauty, and you represent my entire world.
              </motion.p>

              {/* Dotted flight indicator line */}
              <div className="w-full flex items-center justify-center gap-3 opacity-60">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ADEF]" />
                <div 
                  className="w-32 h-1px border-b border-dashed" 
                  style={{ borderColor: "rgba(119, 136, 153, 0.3)" }}
                />
                <Plane className="w-4 h-4 text-[#D4AF37] -rotate-45" />
                <div 
                  className="w-32 h-1px border-b border-dashed" 
                  style={{ borderColor: "rgba(119, 136, 153, 0.3)" }}
                />
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ADEF]" />
              </div>
            </header>

            {/* B. The 3D Golden Boarding Pass Section */}
            <section id="boarding-pass">
              <BoardingPass />
            </section>

            {/* C. Pilot overhead PA console */}
            <section id="cockpit-panel">
              <CockpitPA />
            </section>

            {/* D. Scroll journey tracking altitudes */}
            <section id="flight-tracker" className="relative">
              {/* Decorative cloud drifting */}
              <div 
                className="absolute rounded-full pointer-events-none" 
                style={{
                  top: "20%",
                  left: "-200px",
                  width: "500px",
                  height: "300px",
                  backgroundColor: "rgba(0, 173, 239, 0.05)",
                  filter: "blur(120px)"
                }}
              />
              <ScrollJourney />
            </section>

            {/* E. Superpowers Grid */}
            <section id="credentials">
              <Superpowers />
            </section>

            {/* F. Polaroid Memory Gallery */}
            <section id="memories">
              <PolaroidGallery />
            </section>

            {/* G. Romantic Footer */}
            <footer className="w-full border-t border-slate-900 bg-slate-950-trans-80 py-12 px-6 text-center relative z-10">
              <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: "#001C94",
                    border: "1px solid rgba(0, 173, 239, 0.4)"
                  }}
                >
                  <Plane className="w-5 h-5 text-[#00ADEF] -rotate-45 animate-pulse" />
                </div>
                
                <span className="text-sm font-semibold tracking-wider text-[#D4AF37] font-sans uppercase">
                  Coordinated Flight: DEL to HRT (Direct)
                </span>
                
                <p className="text-xs text-[#778899] font-light max-w-md">
                  Thank you for keeping passengers safe, working tough shift rosters, and being the warmest, kindest soul. Happy Cabin Crew Day, Shiksha Thapa.
                </p>

                <div className="flex items-center gap-1.5 text-xs text-[#778899]/80 mt-4">
                  <span>Made with deep admiration and</span>
                  <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" />
                  <span>by your favorite passenger.</span>
                </div>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
