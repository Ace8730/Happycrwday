"use client";

import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Plane, Star, Calendar, Heart, Award } from "lucide-react";
import confetti from "canvas-confetti";

export default function BoardingPass() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasConfettiTriggered, setHasConfettiTriggered] = useState(false);
  
  // Setup mouse tracking for the 3D card tilt effect
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth out spring physics
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { damping: 20, stiffness: 200 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { damping: 20, stiffness: 200 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isFlipped) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left - width / 2;
    const mouseY = event.clientY - rect.top - height / 2;
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
    
    // Trigger confetti on flip to reveal the love letter
    if (!hasConfettiTriggered) {
      setHasConfettiTriggered(true);
      
      // Beautiful gold and heart confetti shower
      const duration = 2.5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const interval: NodeJS.Timeout = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // Confetti colors matching branding
        const colors = ["#00ADEF", "#D4AF37", "#FFFFFF", "#001C94", "#FF69B4"];

        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors });
      }, 250);
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center my-16 px-4">
      {/* Title Header */}
      <div className="text-center mb-8">
        <span className="text-[#D4AF37] font-semibold text-sm uppercase tracking-wide flex items-center justify-center gap-1.5 mb-2">
          <Star className="w-4 h-4 fill-[#D4AF37]" /> First Class Boarding Pass <Star className="w-4 h-4 fill-[#D4AF37]" />
        </span>
        <h2 className="text-3xl md:text-4xl font-serif text-white text-glow-cyan">
          Your Ticket to Infinite Love
        </h2>
        <p className="text-[#B0C4DE] text-sm font-light mt-2">
          Hover to tilt, click to flip and reveal a special message
        </p>
      </div>

      {/* 3D Interactive Card Wrapper */}
      <div className="boarding-pass-container w-full max-w-pass flex justify-center">
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleCardClick}
          style={{
            rotateX: isFlipped ? 0 : rotateX,
            rotateY: isFlipped ? 180 : rotateY,
            transformStyle: "preserve-3d",
          }}
          className={`boarding-pass-card ${isFlipped ? "is-flipped" : ""}`}
        >
          {/* ================== FRONT FACE ================== */}
          <div className="boarding-pass-face boarding-pass-front flex flex-col justify-between p-6 md:p-8">
            {/* Top header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#00ADEF] flex items-center justify-center">
                  <Plane className="w-4 h-4 text-white -rotate-45" />
                </div>
                <div>
                  <h3 className="font-bold text-white tracking-widest text-sm font-sans flex items-center gap-1.5">
                    IndiGo <span className="text-[#00ADEF] font-light">TRIBUTE</span>
                  </h3>
                  <span className="text-tiny-9 uppercase tracking-wider text-[#778899]">
                    Cabin Crew Excellence
                  </span>
                </div>
              </div>
              
              <div className="text-right">
                <span className="inline-block text-[#D4AF37] text-tiny-10 uppercase font-bold tracking-widest px-3 py-1 rounded-full" style={{ backgroundColor: "rgba(212, 175, 55, 0.1)", border: "1px solid rgba(212, 175, 55, 0.3)" }}>
                  First Class Coupon
                </span>
              </div>
            </div>

            {/* Flight Path Graphic (From -> To) */}
            <div className="flex items-center justify-between my-4 md:my-6">
              <div className="text-left w-1/3">
                <h4 className="text-3xl md:text-4xl font-bold font-sans text-white tracking-wide">
                  BLR
                </h4>
                <p className="text-tiny-10 uppercase tracking-wider text-[#B0C4DE]">
                  Bengaluru (HQ)
                </p>
                <p className="text-xs font-semibold text-[#00ADEF] mt-1">
                  10:00 AM
                </p>
              </div>

              <div className="flex-1 flex flex-col items-center justify-center px-4 relative">
                {/* Simulated Plane flight arc */}
                <div className="w-full h-1px border-b border-white-trans-10 relative flex items-center justify-center" style={{ borderStyle: "dashed" }}>
                  <motion.div
                    animate={{ x: [-40, 40] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                    className="absolute bg-transparent"
                  >
                    <Plane className="w-4 h-4 text-[#D4AF37] rotate-90" />
                  </motion.div>
                </div>
                <span className="text-tiny-9 uppercase tracking-widest text-[#B0C4DE] mt-2 font-mono">
                  FLIGHT LOVE-2026
                </span>
              </div>

              <div className="text-right w-1/3">
                <h4 className="text-3xl md:text-4xl font-bold font-sans text-[#D4AF37] tracking-wide text-glow-gold">
                  HRT
                </h4>
                <p className="text-tiny-10 uppercase tracking-wider text-[#B0C4DE]">
                  My Entire Heart
                </p>
                <p className="text-xs font-semibold text-[#D4AF37] mt-1">
                  Forever
                </p>
              </div>
            </div>

            {/* Ticket Info Details Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-white-trans-20 text-left">
              <div>
                <span className="block text-tiny-8 uppercase tracking-wider text-[#778899]">
                  Passenger
                </span>
                <span className="block text-sm font-semibold text-white font-serif">
                  Shiksha Thapa
                </span>
              </div>
              
              <div>
                <span className="block text-tiny-8 uppercase tracking-wider text-[#778899]">
                  Seat Assign
                </span>
                <span className="block text-sm font-semibold text-[#D4AF37] font-mono">
                  1A (Window)
                </span>
              </div>

              <div>
                <span className="block text-tiny-8 uppercase tracking-wider text-[#778899]">
                  Gate / Zone
                </span>
                <span className="block text-sm font-semibold text-white">
                  Gate 1A / Priority
                </span>
              </div>

              <div>
                <span className="block text-tiny-8 uppercase tracking-wider text-[#778899]">
                  Boarding Date
                </span>
                <span className="block text-sm font-semibold text-[#00ADEF] flex items-center gap-1 font-mono">
                  <Calendar className="w-3.5 h-3.5" /> 31 MAY
                </span>
              </div>
            </div>

            {/* Perforated Stub Dividers */}
            <div className="boarding-pass-stub-line" />
            <div className="boarding-pass-notch-top" />
            <div className="boarding-pass-notch-bottom" />

            {/* Right Stub Section (Visible on screens larger than mobile) */}
            <div className="absolute right-0 top-0 bottom-0 w-1/4 pl-6 pr-8 py-8 flex-col justify-between hidden md:flex text-left">
              <div className="text-center border border-white-trans-10 rounded-xl p-2-5" style={{ backgroundColor: "rgba(212, 175, 55, 0.05)" }}>
                <Award className="w-5 h-5 text-[#D4AF37] mx-auto mb-1 animate-bounce" />
                <span className="block text-tiny-9 uppercase tracking-widest font-bold text-[#D4AF37]">
                  CABIN CREW
                </span>
                <span className="block text-tiny-8 text-[#B0C4DE] font-light">
                  OF THE YEAR
                </span>
              </div>

              <div className="my-3">
                <span className="block text-tiny-8 uppercase text-[#778899]">
                  BOARD TIME
                </span>
                <span className="block text-xs font-bold text-white font-mono">
                  09:30 AM
                </span>
              </div>

              {/* Barcode representation */}
              <div className="w-full flex flex-col items-center">
                <div 
                  className="w-full h-8 bg-transparent border-t border-b border-white-trans-20 flex justify-around opacity-60"
                  style={{ borderLeftWidth: "2px", borderRightWidth: "4px" }}
                >
                  <div className="h-full bg-white" style={{ width: "1px" }} />
                  <div className="h-full bg-white" style={{ width: "3px" }} />
                  <div className="h-full bg-white" style={{ width: "1px" }} />
                  <div className="h-full bg-white" style={{ width: "4px" }} />
                  <div className="h-full bg-white" style={{ width: "2px" }} />
                  <div className="h-full bg-white" style={{ width: "1px" }} />
                  <div className="h-full bg-white" style={{ width: "3px" }} />
                </div>
                <span className="text-tiny-7 text-white/40 tracking-widest mt-1 font-mono">
                  SHIKSHA2026
                </span>
              </div>
            </div>
          </div>

          {/* ================== BACK FACE ================== */}
          <div className="boarding-pass-face boarding-pass-back text-center flex flex-col justify-center items-center p-6 md:p-8">
            <Heart className="w-10 h-10 text-[#FF69B4] fill-[#FF69B4] mb-3 animate-pulse" />
            
            <span className="text-tiny-10 uppercase tracking-widest text-[#00ADEF] font-semibold mb-1">
              Private Message for Shiksha Thapa
            </span>
            <h3 className="text-2xl font-serif text-white mb-3">
              Happy International Cabin Crew Day!
            </h3>
            
            {/* Elegant Letter Content */}
            <div className="max-w-md bg-white-trans-5 border border-white-trans-10 rounded-xl p-4 mb-4">
              <p className="text-xs md:text-sm font-light leading-relaxed text-[#E2E8F0]">
                {"\"To my beautiful cabin crew girl, Shiksha: I am incredibly proud of how hard you work, representing IndiGo Airlines with such grace and charm at 35,000 feet. Today is your day! Thank you for always making my heart fly higher than any airplane in the sky. I love you!\""}
              </p>
            </div>
            
            <div className="flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold">
              <span>With all my love forever, Your Captain</span>
              <Heart className="w-3.5 h-3.5 text-[#FF69B4] fill-[#FF69B4]" />
            </div>
            
            <span className="text-tiny-9 text-[#778899] mt-3 uppercase tracking-widest font-mono">
              Click ticket to flip back
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
