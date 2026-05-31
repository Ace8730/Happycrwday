"use client";

import React, { useRef, useState } from "react";
import { Shield, Sparkles, Smile, Coffee, Heart } from "lucide-react";
import { motion } from "framer-motion";

interface Superpower {
  title: string;
  badge: string;
  icon: React.ReactNode;
  tagline: string;
  description: string;
  colorTheme: string;
}

export default function Superpowers() {
  const powers: Superpower[] = [
    {
      title: "Safety Shield Officer",
      badge: "DGCA Master Class",
      icon: <Shield className="w-6 h-6 text-[#00ADEF]" />,
      tagline: "Secures a full Boeing cabin in under 60 seconds.",
      description: "Armed with complete knowledge of emergency slide deployment, cabin depressurization protocols, and aviation safety checklists, she ensures every flight is flawless. But more importantly, she holds the complete safety keys to my heart.",
      colorTheme: "var(--color-indigo-cyan)"
    },
    {
      title: "35k Ft Barbie Glow",
      badge: "Flawless Elegance",
      icon: <Sparkles className="w-6 h-6 text-[#D4AF37]" />,
      tagline: "Maintains absolute poise throughout 12hr red-eyes.",
      description: "How does she keep her hair bun absolutely perfect, her IndiGo scarf elegantly tied, and her makeup flawless after dealing with delayed flights, dry altitude air, and cramped galleys? It is a genuine real-life superpower that leaves me in awe.",
      colorTheme: "var(--color-gold)"
    },
    {
      title: "Atmospheric Cheerleader",
      badge: "Smiles at Altitude",
      icon: <Smile className="w-6 h-6 text-[#FF8A65]" />,
      tagline: "Turns a grumpy passenger into a smiling customer.",
      description: "With standard-setting hospitality, warmth, and grace, she manages crying babies, anxious first-time flyers, and demanding passengers with absolute grace, ensuring the entire aircraft remains calm and happy.",
      colorTheme: "#FF8A65"
    },
    {
      title: "Coffee, Tea, or Me?",
      badge: "Ultimate Beverage Service",
      icon: <Coffee className="w-6 h-6 text-[#FF69B4]" />,
      tagline: "The absolute favorite passenger choice.",
      description: "Ready to coordinate passenger meal services, hand out warm blankets, or pour refreshments at 35,000 feet. But once her cabin crew duties are complete, she is ready to come home and enjoy a hot cup of tea and a cozy hug.",
      colorTheme: "#FF69B4"
    }
  ];

  return (
    <div className="content-section py-20 relative">
      {/* Background radial highlight */}
      <div 
        className="absolute top-[40%] left-[50%] -translate-x-[50%] -translate-y-[50%] rounded-full pointer-events-none" 
        style={{
          width: "500px",
          height: "500px",
          backgroundColor: "rgba(0, 173, 239, 0.05)",
          filter: "blur(100px)"
        }}
      />

      {/* Header */}
      <div className="text-center mb-16">
        <span className="text-[#D4AF37] font-semibold text-sm uppercase tracking-[0.25em] mb-2 block">
          Crew Credentials
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">
          Shiksha's Cabin Superpowers
        </h2>
        <p className="text-[#B0C4DE] font-light max-w-xl mx-auto text-sm md:text-base">
          From extreme safety expertise to absolute uniform elegance, here are the professional superpowers that make her an elite flight attendant.
        </p>
      </div>

      {/* Grid of Superpowers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {powers.map((power, idx) => (
          <SuperpowerCard key={idx} power={power} index={idx} />
        ))}
      </div>
    </div>
  );
}

// Sub-component for individual card with interactive mouse border glow
function SuperpowerCard({ power, index }: { power: Superpower; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
      className="glass-panel relative p-8 overflow-hidden group cursor-default"
      style={{
        borderRadius: "24px"
      }}
    >
      {/* Interactive Radial Border Glow Effect */}
      {isHovered && (
        <div
          className="absolute pointer-events-none z-0"
          style={{
            width: "350px",
            height: "350px",
            top: `${coords.y - 175}px`,
            left: `${coords.x - 175}px`,
            background: `radial-gradient(circle, ${power.colorTheme}15 0%, transparent 70%)`,
            filter: "blur(20px)",
            transition: "opacity 0.2s ease"
          }}
        />
      )}

      {/* Corner design flourishes */}
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
        <Heart className="w-16 h-16" style={{ color: power.colorTheme }} />
      </div>

      <div className="relative z-10 flex flex-col justify-between h-full">
        {/* Header Section */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div 
              className="w-12 h-12 rounded-2xl flex items-center justify-center border transition-transform duration-300 group-hover:rotate-6 shadow-md"
              style={{ 
                backgroundColor: `${power.colorTheme}08`, 
                borderColor: `${power.colorTheme}30` 
              }}
            >
              {power.icon}
            </div>
            <div>
              <h3 className="text-xl font-serif text-white font-semibold">
                {power.title}
              </h3>
              <span 
                className="text-tiny-9 uppercase tracking-widest font-mono font-bold"
                style={{ color: power.colorTheme }}
              >
                {power.badge}
              </span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="text-left">
          <p className="text-[#FFFFFF] text-sm font-semibold mb-3 tracking-wide">
            "{power.tagline}"
          </p>
          <p className="text-[#B0C4DE] text-xs md:text-sm font-light leading-relaxed">
            {power.description}
          </p>
        </div>

        {/* Card Footer Design Indicator */}
        <div className="mt-8 pt-4 border-t border-white-trans-5 flex justify-between items-center text-tiny-9 uppercase tracking-wider text-[#778899]">
          <span>Indigo Crew ID: ST-9928</span>
          <span 
            className="font-semibold transition-colors"
            style={{ color: "rgba(255, 255, 255, 0.5)" }}
          >
            Verified Power ✓
          </span>
        </div>
      </div>
    </motion.div>
  );
}
