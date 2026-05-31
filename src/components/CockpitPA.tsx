"use client";

import React, { useState, useEffect } from "react";
import { Mic, Volume2, Power, Heart, Zap, Radio } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function CockpitPA() {
  const [isPowerOn, setIsPowerOn] = useState(false);
  const [isMicActive, setIsMicActive] = useState(false);
  const [announcementText, setAnnouncementText] = useState("");
  const [charIndex, setCharIndex] = useState(0);

  const fullAnnouncement = 
    "Ladies and gentlemen, from the flight deck, this is your Captain speaking. We have reached our cruising altitude of infinite happiness. I would like to direct your cabin attention to our favorite crew member, Shiksha Thapa. Today, May 31st, we are officially celebrating her on International Cabin Crew Day. Thank you, Shiksha, for keeping our passengers safe and making every flight of my life so incredibly warm, secure, and magical. Sit back, relax, and prepare for a lifetime of love, laughter, and high-altitude adventures together. Over and out. ✈️💙";

  // Typewriter effect when Mic is active
  useEffect(() => {
    if (!isPowerOn || !isMicActive) {
      setAnnouncementText("");
      setCharIndex(0);
      return;
    }

    if (charIndex < fullAnnouncement.length) {
      const timer = setTimeout(() => {
        setAnnouncementText((prev) => prev + fullAnnouncement[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 35); // Fast typing speed
      return () => clearTimeout(timer);
    }
  }, [isPowerOn, isMicActive, charIndex]);

  const handlePowerToggle = () => {
    setIsPowerOn(!isPowerOn);
    if (isPowerOn) {
      setIsMicActive(false);
    }
  };

  const handleMicToggle = () => {
    if (!isPowerOn) return;
    setIsMicActive(!isMicActive);
    setAnnouncementText("");
    setCharIndex(0);
  };

  // Heart confetti shower for Shiksha
  const handleShowerLove = () => {
    const scalar = 2.5;
    const heart = confetti.shapeFromPath({
      path: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
    });

    const defaults = {
      spread: 360,
      ticks: 80,
      gravity: 0.8,
      decay: 0.94,
      startVelocity: 30,
      shapes: [heart],
      scalar
    };

    confetti({
      ...defaults,
      particleCount: 50,
      colors: ["#FF69B4", "#FF1493", "#FFC0CB"]
    });

    confetti({
      ...defaults,
      particleCount: 30,
      colors: ["#D4AF37", "#00ADEF", "#FFFFFF"]
    });
  };

  return (
    <div className="content-section py-20">
      <div className="max-w-3xl mx-auto glass-panel-gold p-8 relative rounded-3xl overflow-hidden bg-slate-950-trans-80">
        
        {/* Cockpit rivet panels decoration */}
        <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-slate-700-trans-50" />
        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-slate-700-trans-50" />
        <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-slate-700-trans-50" />
        <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-slate-700-trans-50" />

        {/* Panel Header */}
        <div className="flex flex-col md:flex-row items-center justify-between border-b border-slate-800 pb-6 mb-8 text-left">
          <div>
            <span className="text-[#D4AF37] text-xs font-mono font-bold tracking-widest block uppercase mb-1">
              Boeing 737 Overhead Panel
            </span>
            <h3 className="text-2xl font-serif text-white flex items-center gap-2">
              Captain's PA System <Radio className="w-5 h-5 text-[#00ADEF]" />
            </h3>
          </div>
          
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            {/* Status grid matrix */}
            <div className="grid grid-cols-3 gap-1 bg-black-trans-600 p-2 rounded border border-slate-800 font-mono text-tiny-8 text-left">
              <div className="flex items-center gap-1">
                <span className={`w-1-5 h-1-5 rounded-full ${isPowerOn ? "bg-green-500 shadow-green-led" : "bg-slate-700"}`} />
                <span className="text-[#778899]">PWR</span>
              </div>
              <div className="flex items-center gap-1">
                <span className={`w-1-5 h-1-5 rounded-full ${isMicActive ? "bg-green-500 shadow-green-led" : "bg-slate-700"}`} />
                <span className="text-[#778899]">TX</span>
              </div>
              <div className="flex items-center gap-1">
                <span className={`w-1-5 h-1-5 rounded-full ${isMicActive ? "bg-amber-500 animate-pulse shadow-amber-led" : "bg-slate-700"}`} />
                <span className="text-[#778899]">SPKR</span>
              </div>
            </div>
          </div>
        </div>

        {/* Control switches grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Switch 1: Cockpit Power */}
          <div className="flex flex-col items-center justify-center p-4 bg-slate-900-trans-60 border border-slate-800-trans-80 rounded-2xl">
            <span className="text-tiny-10 font-mono text-[#778899] mb-4 uppercase tracking-widest">
              SYSTEM POWER
            </span>
            <button
              onClick={handlePowerToggle}
              className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 cursor-pointer transition-all duration-300 ${
                isPowerOn 
                  ? "bg-green-500-trans-10 border-green-500 text-green-400 shadow-green-glow" 
                  : "bg-slate-900 border-slate-700 text-slate-500"
              }`}
            >
              <Power className="w-6 h-6" />
            </button>
            <span className={`text-tiny-9 font-mono mt-3 uppercase tracking-wider ${isPowerOn ? "text-green-400 font-bold" : "text-slate-600"}`}>
              {isPowerOn ? "ON / STANDBY" : "SYSTEM OFF"}
            </span>
          </div>

          {/* Switch 2: Cockpit Mic */}
          <div className="flex flex-col items-center justify-center p-4 bg-slate-900-trans-60 border border-slate-800-trans-80 rounded-2xl">
            <span className="text-tiny-10 font-mono text-[#778899] mb-4 uppercase tracking-widest">
              MIC TRANSMIT
            </span>
            <button
              onClick={handleMicToggle}
              disabled={!isPowerOn}
              className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all duration-300 ${
                !isPowerOn 
                  ? "bg-slate-950 border-slate-900 text-slate-800 cursor-not-allowed" 
                  : isMicActive 
                    ? "bg-cyan-trans-10 border-[#00ADEF] text-[#00ADEF] shadow-cyan-glow animate-pulse" 
                    : "bg-slate-900 border-slate-700 text-slate-500 cursor-pointer hover:border-slate-500"
              }`}
            >
              <Mic className="w-6 h-6" />
            </button>
            <span className={`text-tiny-9 font-mono mt-3 uppercase tracking-wider ${isMicActive ? "text-[#00ADEF] font-bold" : "text-slate-600"}`}>
              {isMicActive ? "MIC TRANSMITTING" : "MIC MUTED"}
            </span>
          </div>

          {/* Switch 3: Love Shower Trigger */}
          <div className="flex flex-col items-center justify-center p-4 bg-slate-900-trans-60 border border-slate-800-trans-80 rounded-2xl">
            <span className="text-tiny-10 font-mono text-[#778899] mb-4 uppercase tracking-widest">
              SHOWER LOVE
            </span>
            <button
              onClick={handleShowerLove}
              className="w-14 h-14 rounded-2xl flex items-center justify-center border-2 border-[#FF69B4] bg-[#FF69B4]/10 text-[#FF69B4] cursor-pointer hover:bg-[#FF69B4]/25 shadow-md shadow-[#FF69B4]/10 transition-all active:scale-95 duration-200"
            >
              <Heart className="w-6 h-6 fill-[#FF69B4]" />
            </button>
            <span className="text-tiny-9 font-mono text-[#FF69B4] mt-3 uppercase tracking-wider font-bold">
              LAUNCH LOVE BLAST
            </span>
          </div>

        </div>

        {/* Console Audio Visualizer screen & Announcement Text */}
        <div className="bg-black-trans-90 border border-slate-800 rounded-2xl p-6 min-h-[160px] flex flex-col justify-between font-mono relative overflow-hidden shadow-inner">
          {/* Grid visual overlay */}
          <div className="absolute inset-0 bg-matrix-grid pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between text-tiny-9 text-[#778899] border-b border-slate-800-trans-50 pb-2 mb-4">
            <span className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#D4AF37]" /> AUDIO CAPTAIN LOG
            </span>
            <span>FREQ: 121.5 MHZ (EMERGENCY LOVE)</span>
          </div>

          <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center">
            <AnimatePresence mode="wait">
              {!isPowerOn ? (
                <motion.div
                  key="power-off"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  exit={{ opacity: 0 }}
                  className="text-slate-600 text-xs tracking-wider"
                >
                  SYSTEM OFFLINE. FLIP SWITCH "SYSTEM POWER" ON STANDBY.
                </motion.div>
              ) : !isMicActive ? (
                <motion.div
                  key="mic-off"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  exit={{ opacity: 0 }}
                  className="text-amber-500/80 text-xs tracking-wider uppercase px-4"
                >
                  System Standby. Flight Chime Registered. <br />
                  <span className="text-[#00ADEF] font-bold mt-2 block animate-pulse">
                    Flip "MIC TRANSMIT" to open PA microphone!
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="speaking"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full text-left"
                >
                  {/* Typewriter message */}
                  <p className="text-[#00ADEF] text-xs md:text-sm leading-relaxed font-mono">
                    {announcementText}
                    <span className="w-2 h-4 bg-[#00ADEF] inline-block ml-0.5 animate-pulse" />
                  </p>

                  {/* Audio Visualizer Waves */}
                  <div className="flex items-end justify-center gap-1-5 h-10 mt-6 border-t border-slate-800-trans-50 pt-4">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((bar) => {
                      // Randomize animation durations for high realism
                      const randomDuration = 0.5 + Math.random() * 0.7;
                      return (
                        <div
                          key={bar}
                          className="w-1 bg-audio-wave rounded-full"
                          style={{
                            height: "100%",
                            animation: `audioWave ${randomDuration}s ease-in-out infinite alternate`
                          }}
                        />
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Embedded CSS for custom keyframe audio wave */}
      <style jsx global>{`
        @keyframes audioWave {
          0% { height: 10%; }
          100% { height: 100%; }
        }
      `}</style>
    </div>
  );
}
