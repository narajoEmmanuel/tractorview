"use client";

import React from "react";
import { DashboardUI } from "./DashboardUI";

export function JohnDeereMonitor() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-900 overflow-hidden relative">
      
      {/* Simulated Tractor Cab Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-90"
        style={{
          // Realistic blurry field background
          backgroundImage: "url('/fondotractor.png')",
          filter: "blur(2px)"
        }}
      />
      
      {/* Physical Monitor Bezel */}
      <div className="relative z-10 w-[1024px] h-[768px] bg-[#1c1c1c] rounded-[24px] shadow-[0_30px_60px_rgba(0,0,0,0.8)] p-6 border-b-8 border-r-8 border-black flex flex-col ring-1 ring-gray-700">
        
        {/* Bezel Top Branding */}
        <div className="w-full flex justify-center pb-3 pt-1">
           <h1 className="text-[#4a4a4a] font-extrabold text-[28px] tracking-[0.25em] font-sans drop-shadow-sm opacity-80">
             JOHN DEERE
           </h1>
        </div>

        {/* The Screen (Inner Display) */}
        <div className="flex-1 bg-black rounded-md overflow-hidden shadow-inner border-[16px] border-[#0a0a0a] relative">
          <DashboardUI />
          
          {/* Subtle screen glare/reflection effect */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 z-50"></div>
          
          {/* Subtle dirty glass/rain drops effect */}
          <div className="pointer-events-none absolute inset-0 opacity-20 z-50 mix-blend-screen"
               style={{
                 backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
               }}>
          </div>
        </div>
      </div>
    </div>
  );
}
