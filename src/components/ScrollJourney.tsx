"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Plane, Compass, ShieldAlert, Sun, ArrowDown } from "lucide-react";

interface Milestone {
  altitude: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  themeColor: string;
}

export default function ScrollJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of this container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Smooth the scroll tracking using a spring
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Map scroll progress to the vertical absolute position of the plane
  const planeY = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  
  // Dynamic rotation of the plane (slight wobbling representing atmospheric turbulence)
  const planeRotate = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [0, 5, -5, 3, 0]);

  const milestones: Milestone[] = [
    {
      altitude: "Altitude: 10,000 FT",
      title: "The Graceful Departure",
      icon: <Compass className="w-5 h-5 text-[#00ADEF]" />,
      description: "Whether waking up at 3:00 AM for early morning briefings, double-checking cabin galley supplies, or walking through airport terminals, you carry yourself with absolute poise. Your dedication to your craft shines brighter than any runway lights.",
      themeColor: "var(--color-indigo-cyan)"
    },
    {
      altitude: "Altitude: 20,000 FT",
      title: "Guardian of the Cabin",
      icon: <ShieldAlert className="w-5 h-5 text-[#D4AF37]" />,
      description: "While passengers see your warm smile, you carry the heavy responsibility of safety. Handling sudden turbulence, managing passenger anxieties, and remaining perfectly calm under pressure. You protect everyone in the cabin, but you also hold the safety card to my heart.",
      themeColor: "var(--color-gold)"
    },
    {
      altitude: "Altitude: 30,000 FT",
      title: "Sunshine Above the Storms",
      icon: <Sun className="w-5 h-5 text-[#FF8A65]" />,
      description: "At 30,000 feet, even when there are dark thunderclouds below, the cabin is filled with sunshine because of you. Your hospitality, kindness, and infectious energy turn stressful flights into pleasant, warm journeys.",
      themeColor: "#FF8A65"
    },
    {
      altitude: "Altitude: 35,000 FT",
      title: "Cruising Altitude of Happiness",
      icon: <Plane className="w-5 h-5 text-[#FF69B4]" />,
      description: "At the maximum cruising altitude, they say the sky is the limit. But our story goes far past the stratosphere. You belong in the skies, Shiksha, flying high, and I will always be on the ground waiting, incredibly proud of the amazing cabin crew member you are.",
      themeColor: "#FF69B4"
    }
  ];

  return (
    <div ref={containerRef} className="content-section relative min-h-[140vh] py-24">
      {/* Title Header */}
      <div className="text-center mb-20">
        <span className="text-[#00ADEF] font-semibold text-sm uppercase tracking-[0.25em] mb-2 block">
          Flight Radar Tracker
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">
          {"Shiksha's Flight Altitudes"}
        </h2>
        <p className="text-[#B0C4DE] font-light max-w-xl mx-auto text-sm md:text-base">
          Scroll down to guide her Indigo flight plan and watch the aircraft navigate through milestones of pride, duty, and love.
        </p>
        
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-6 flex justify-center text-[#778899]"
        >
          <ArrowDown className="w-5 h-5 text-[#00ADEF]" />
        </motion.div>
      </div>

      {/* Main Timeline Wrapper */}
      <div className="relative max-w-4xl mx-auto px-4 md:px-0">
        
        {/* ================== FLIGHT PATH LINE & PLANE ================== */}
        <div 
          className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0 -translate-x-1/2 z-20 flex justify-center"
        >
          {/* Vertical dashed line */}
          <div 
            className="border-l-2 border-dashed h-full" 
            style={{ 
              width: "2px", 
              borderColor: "rgba(0, 173, 239, 0.3)" 
            }}
          />
          
          {/* Active scroll path progress bar */}
          <motion.div 
            className="absolute top-0 origin-top"
            style={{ 
              width: "2.5px",
              height: "100%",
              scaleY: smoothProgress,
              background: "linear-gradient(to bottom, #00ADEF, #D4AF37, #FF69B4)"
            }}
          />

          {/* Animated Plane Indicator */}
          <motion.div
            style={{ 
              top: planeY,
              rotate: planeRotate,
              boxShadow: "0 0 15px rgba(0, 173, 239, 0.3)",
              transform: "translate(-50%, -50%)"
            }}
            className="absolute w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-[#001C94] to-[#0A1931] border-2 border-[#00ADEF] flex items-center justify-center z-40 transition-transform duration-300"
          >
            <Plane className="w-6 h-6 md:w-8 md:h-8 text-[#00ADEF] rotate-180" />
            
            {/* Plane engine glow effect */}
            <span 
              className="absolute rounded-full animate-ping" 
              style={{
                top: "-4px",
                width: "10px",
                height: "10px",
                backgroundColor: "rgba(0, 173, 239, 0.8)"
              }}
            />
          </motion.div>
        </div>

        {/* ================== MILESTONES STACK ================== */}
        <div className="flex flex-col gap-16 md:gap-24 relative z-10">
          {milestones.map((milestone, idx) => {
            const isLeft = idx % 2 === 0;

            return (
              <div 
                key={idx}
                className="grid grid-cols-[48px_1fr] md:grid-cols-[1fr_120px_1fr] items-center w-full min-h-[160px] relative"
              >
                {/* 1. Left Card Column (Desktop: Left Card for even idx, Mobile: Empty Space) */}
                <div className="col-start-2 md:col-start-1 flex justify-start md:justify-end items-center pr-0 md:pr-12 text-left md:text-right w-full">
                  {isLeft && (
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, type: "spring" }}
                      className="glass-panel p-6 md:p-8 max-w-md w-full relative group"
                    >
                      {/* Glowing side accent */}
                      <div 
                        className="absolute top-0 bottom-0 left-0 w-1.5 rounded-l-2xl" 
                        style={{ backgroundColor: milestone.themeColor }}
                      />
                      
                      <span 
                        className="text-xs font-mono font-bold tracking-widest block mb-2"
                        style={{ color: milestone.themeColor }}
                      >
                        {milestone.altitude}
                      </span>
                      
                      <h3 className="text-xl font-serif text-white mb-3 flex items-center justify-start md:justify-end gap-2">
                        <span className="md:hidden">
                          {milestone.title}
                        </span>
                        <span className="p-2 rounded-lg bg-white-trans-5 border border-white-trans-15">
                          {milestone.icon}
                        </span>
                        <span className="hidden md:inline">
                          {milestone.title}
                        </span>
                      </h3>
                      
                      <p className="text-xs md:text-sm font-light text-[#B0C4DE] leading-relaxed">
                        {milestone.description}
                      </p>
                    </motion.div>
                  )}
                </div>

                {/* 2. Middle Node Circle (Desktop: Column 2, Mobile: Column 1) */}
                <div className="col-start-1 md:col-start-2 flex justify-center items-center h-full relative z-30">
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="w-5 h-5 rounded-full border-2 bg-[#050B1A] flex items-center justify-center transition-colors duration-300"
                    style={{ borderColor: milestone.themeColor }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF] animate-pulse" />
                  </motion.div>
                </div>

                {/* 3. Right Card Column (Desktop: Right Card for odd idx, Mobile: Empty Space) */}
                <div className="col-start-2 md:col-start-3 flex justify-start items-center pl-0 md:pl-12 text-left w-full">
                  {!isLeft && (
                    <motion.div
                      initial={{ x: 50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, type: "spring" }}
                      className="glass-panel p-6 md:p-8 max-w-md w-full relative group"
                    >
                      {/* Glowing side accent */}
                      <div 
                        className="absolute top-0 bottom-0 left-0 w-1.5 rounded-l-2xl md:hidden" 
                        style={{ backgroundColor: milestone.themeColor }}
                      />
                      <div 
                        className="absolute top-0 bottom-0 right-0 w-1.5 rounded-r-2xl hidden md:block" 
                        style={{ backgroundColor: milestone.themeColor }}
                      />
                      
                      <span 
                        className="text-xs font-mono font-bold tracking-widest block mb-2"
                        style={{ color: milestone.themeColor }}
                      >
                        {milestone.altitude}
                      </span>
                      
                      <h3 className="text-xl font-serif text-white mb-3 flex items-center gap-2">
                        <span className="p-2 rounded-lg bg-white-trans-5 border border-white-trans-15">
                          {milestone.icon}
                        </span>
                        {milestone.title}
                      </h3>
                      
                      <p className="text-xs md:text-sm font-light text-[#B0C4DE] leading-relaxed">
                        {milestone.description}
                      </p>
                    </motion.div>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
