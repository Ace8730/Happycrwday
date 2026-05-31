"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plane, Radio, Heart } from "lucide-react";

interface PreFlightLoaderProps {
  onBoarded: () => void;
}

export default function PreFlightLoader({ onBoarded }: PreFlightLoaderProps) {
  const [isBoarding, setIsBoarding] = useState(false);

  // Synthesize a realistic dual-tone cabin crew chime using Web Audio API
  const playCabinChime = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      // First Tone (High)
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(554.37, ctx.currentTime); // C#5
      
      gain1.gain.setValueAtTime(0, ctx.currentTime);
      gain1.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.05);
      gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);

      osc1.connect(gain1);
      gain1.connect(ctx.destination);

      // Second Tone (Low, offset slightly)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(440.00, ctx.currentTime + 0.35); // A4

      gain2.gain.setValueAtTime(0, ctx.currentTime);
      gain2.gain.setValueAtTime(0, ctx.currentTime + 0.35);
      gain2.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.4);
      gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

      osc2.connect(gain2);
      gain2.connect(ctx.destination);

      osc1.start(ctx.currentTime);
      osc1.stop(ctx.currentTime + 0.9);

      osc2.start(ctx.currentTime);
      osc2.stop(ctx.currentTime + 1.3);
    } catch (e) {
      console.log("AudioContext not supported or blocked by browser autoplay policy.");
    }
  };

  const handleBoarding = () => {
    setIsBoarding(true);
    playCabinChime();
    
    // Allow animation to complete before transitioning state
    setTimeout(() => {
      onBoarded();
    }, 1200);
  };

  return (
    <AnimatePresence>
      {!isBoarding && (
        <motion.div
          className="fixed inset-0 z-max flex flex-col items-center justify-center bg-slate-950 px-4 text-center overflow-hidden"
          exit={{
            opacity: 0,
            scale: 1.1,
            filter: "blur(20px)",
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
          }}
        >
          {/* Drifting background clouds in loader */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <div 
              className="absolute bg-white rounded-full"
              style={{
                top: "20%",
                left: "-100px",
                width: "300px",
                height: "100px",
                filter: "blur(30px)",
                animation: "cloudDrift 40s linear infinite"
              }}
            />
            <div 
              className="absolute rounded-full"
              style={{
                bottom: "30%",
                right: "-150px",
                width: "450px",
                height: "150px",
                backgroundColor: "#00ADEF",
                filter: "blur(40px)",
                animation: "cloudDriftReverse 50s linear infinite"
              }}
            />
          </div>

          {/* Radar Scanner Graphic */}
          <motion.div
            className="relative mb-12 flex items-center justify-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Glowing outer rings */}
            <div 
              className="absolute rounded-full border border-dashed"
              style={{
                width: "192px",
                height: "192px",
                borderColor: "rgba(0, 173, 239, 0.3)",
                animation: "spin 40s linear infinite"
              }}
            />
            <div 
              className="absolute rounded-full border"
              style={{
                width: "144px",
                height: "144px",
                borderColor: "rgba(212, 175, 55, 0.2)"
              }}
            />
            <div 
              className="absolute rounded-full border border-dashed"
              style={{
                width: "96px",
                height: "96px",
                borderColor: "rgba(0, 173, 239, 0.4)",
                animation: "spin 20s linear infinite reverse"
              }}
            />

            {/* Radar sweep */}
            <div 
              className="absolute rounded-full"
              style={{
                width: "192px",
                height: "192px",
                background: "linear-gradient(45deg, transparent, rgba(0, 173, 239, 0.05), transparent)",
                animation: "spin 4s linear infinite"
              }}
            />

            {/* Jetliner Center Icon */}
            <div 
              className="relative w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
              style={{
                background: "linear-gradient(135deg, #001C94, #0A1931)",
                border: "1px solid #00ADEF",
                boxShadow: "0 0 15px rgba(0, 173, 239, 0.3)"
              }}
            >
              <motion.div
                animate={{ 
                  y: [0, -3, 0],
                  rotate: [0, 2, -2, 0]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 4, 
                  ease: "easeInOut" 
                }}
              >
                <Plane className="w-8 h-8 text-[#00ADEF]" />
              </motion.div>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="z-10 max-w-lg"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#00ADEF] font-semibold mb-3 block">
              System Pre-Flight Check
            </span>
            <h1 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">
              Preparing Flight <br />
              <span className="text-[#D4AF37] font-semibold">SHIKSHA - 2026</span>
            </h1>
            <p className="text-[#B0C4DE] font-light text-sm md:text-base mb-10 leading-relaxed px-6">
              Welcome to the premium digital dashboard dedicated to Indigo Cabin Crew member Shiksha Thapa. Please prepare for immediate boarding.
            </p>
          </motion.div>

          {/* Interactive Gate Ticket Boarding Button */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="z-10"
          >
            <button
              onClick={handleBoarding}
              className="group relative flex items-center gap-4 text-white px-8 py-5 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 shadow-xl overflow-hidden"
              style={{
                fontFamily: "var(--font-sans)",
                background: "linear-gradient(to right, #001C94, #0A1931)",
                border: "2px solid #D4AF37",
                boxShadow: "0 10px 30px rgba(212, 175, 55, 0.15)"
              }}
            >
              {/* Gold light sweep on hover */}
              <div 
                className="absolute inset-0 w-double h-full -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" 
                style={{
                  background: "linear-gradient(to right, transparent, rgba(255, 255, 255, 0.1), transparent)"
                }}
              />
              
              <div className="text-left">
                <span className="block text-[10px] uppercase tracking-widest text-[#B0C4DE]">
                  Departing Gate 1A
                </span>
                <span className="block text-lg font-bold text-[#D4AF37] tracking-wide">
                  BOARD FLIGHT
                </span>
              </div>
              
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                style={{
                  backgroundColor: "rgba(212, 175, 55, 0.1)"
                }}
              >
                <Plane className="w-5 h-5 text-[#D4AF37] group-hover:rotate-45 transition-transform duration-300" />
              </div>
            </button>

            {/* Flight crew warning note */}
            <div className="flex items-center justify-center gap-2 mt-6 text-[#778899] text-xs font-light">
              <Radio className="w-3.5 h-3.5 text-[#00ADEF]" />
              <span>Fasten your seatbelts, Cabin Chime will sound.</span>
            </div>
          </motion.div>

          {/* Bottom Love watermark */}
          <motion.div
            className="absolute bottom-6 flex items-center gap-1.5 text-xs text-[#778899]/50 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 1 }}
          >
            <span>Made with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />
            <span>for Shiksha Thapa</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
