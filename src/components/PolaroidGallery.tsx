"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Heart, Camera, Image } from "lucide-react";

interface PolaroidItem {
  id: number;
  rotation: number;
  xOffset: number;
  yOffset: number;
  caption: string;
  placeholderBg: string;
  imageAlt: string;
  imgSrc?: string;
  svgGraphic?: React.ReactNode;
}

export default function PolaroidGallery() {
  const constraintsRef = useRef<HTMLDivElement>(null);

  const polaroids: PolaroidItem[] = [
    {
      id: 1,
      rotation: -6,
      xOffset: -120,
      yOffset: -20,
      caption: "First Day in Blue ✈️",
      placeholderBg: "linear-gradient(135deg, #0A1931 0%, #001C94 100%)",
      imageAlt: "Uniform fitting first day",
      imgSrc: "/Photos/photo1.jpeg"
    },
    {
      id: 2,
      rotation: 5,
      xOffset: 120,
      yOffset: -40,
      caption: "Spreading Joy at 35k ft 🌟",
      placeholderBg: "linear-gradient(135deg, #050B1A 0%, #1A365D 100%)",
      imageAlt: "Smiling in the aircraft cabin",
      imgSrc: "/Photos/photo2.jpeg"
    },
    {
      id: 3,
      rotation: -3,
      xOffset: -40,
      yOffset: 120,
      caption: "Off-duty adventures 🍃",
      placeholderBg: "linear-gradient(135deg, #1A1A1A 0%, #333333 100%)",
      imageAlt: "Relaxed casual smile",
      imgSrc: "/Photos/photo3.jpeg"
    },
    {
      id: 4,
      rotation: 8,
      xOffset: 150,
      yOffset: 140,
      caption: "My Permanent Cabin Crew 💖",
      placeholderBg: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
      imageAlt: "Together sweet memory",
      imgSrc: "/Photos/photo4.jpeg"
    }
  ];

  return (
    <div className="content-section py-24 text-center relative overflow-hidden">
      {/* Header */}
      <div className="mb-12">
        <span className="text-[#00ADEF] font-semibold text-sm uppercase tracking-[0.25em] mb-2 block">
          Digital Cockpit Desk
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">
          Memory Polaroid Desk
        </h2>
        <p className="text-[#B0C4DE] font-light max-w-xl mx-auto text-sm md:text-base">
          Click and drag the polaroids to arrange them on the desk, overlap them, or slide them around!
        </p>
      </div>

      {/* Dragging boundary arena */}
      <div 
        ref={constraintsRef}
        className="w-full min-h-[500px] border border-dashed border-[#00ADEF]/25 bg-white-trans-2 backdrop-blur-sm rounded-3xl relative flex items-center justify-center p-6 overflow-hidden shadow-inner"
      >
        {/* Subtle camera icon in the background */}
        <div 
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ opacity: 0.02 }}
        >
          <Camera className="w-96 h-96 text-white" />
        </div>

        {/* Developer instruction note inside dashboard */}
        <div className="absolute bottom-4 left-4 right-4 text-center pointer-events-none z-10 select-none">
          <div className="inline-flex items-center gap-1-5 bg-black-trans-60 border border-white-trans-5 px-4 py-2 rounded-full text-tiny-10 text-[#778899]">
            <Image className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Interactive Gallery Desk: Drag, stack, and move these pictures around freely!</span>
          </div>
        </div>

        {/* Scattered Polaroids */}
        {polaroids.map((item) => (
          <motion.div
            key={item.id}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.1}
            dragTransition={{ power: 0.2, bounceDamping: 15 }}
            whileDrag={{ scale: 1.08, zIndex: 50, rotate: item.rotation * 1.5 }}
            whileHover={{ scale: 1.03 }}
            style={{
              x: item.xOffset,
              y: item.yOffset,
              rotate: item.rotation,
              position: "absolute",
              boxShadow: "0 10px 30px rgba(0,0,0,0.8)"
            }}
            className="w-60 bg-white p-4 pb-6 rounded flex flex-col items-center cursor-grab active:cursor-grabbing border border-black-trans-5"
          >
            {/* Visual Photo Card Spot */}
            <div 
              style={{ background: item.placeholderBg }}
              className="w-full h-44 rounded flex items-center justify-center relative overflow-hidden border border-black-trans-10 shadow-inner"
            >
              {item.imgSrc ? (
                <img 
                  src={item.imgSrc} 
                  alt={item.imageAlt} 
                  className="w-full h-full object-cover rounded"
                />
              ) : (
                <>
                  {/* Dynamic decorative cloud overlays inside placeholder */}
                  <div className="absolute w-20 h-20 bg-white-trans-10 rounded-full filter blur-md" style={{ top: "-20px", left: "-20px" }} />
                  <div className="absolute w-28 h-28 bg-cyan-trans-10 rounded-full filter blur-lg" style={{ bottom: "-30px", right: "-20px" }} />
                  
                  {/* SVG Graphic Placeholder representing the picture */}
                  {item.svgGraphic}
                </>
              )}
            </div>

            {/* Polaroid handwritten caption */}
            <div className="mt-4 text-center w-full">
              <span 
                className="text-2xl text-slate-800 tracking-wide font-normal inline-block"
                style={{ 
                  fontFamily: "var(--font-romantic)",
                  textShadow: "0.5px 0.5px 1px rgba(0,0,0,0.1)"
                }}
              >
                {item.caption}
              </span>
            </div>

            {/* Romantic paper staple/tape pin look */}
            <div 
              className="absolute w-12 h-6 border-t border-b border-black-trans-5 shadow-sm pointer-events-none" 
              style={{
                top: "-8px",
                backgroundColor: "rgba(254, 240, 138, 0.5)",
                transform: "rotate(2deg)"
              }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
