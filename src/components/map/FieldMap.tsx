"use client";

import React from "react";
import { FieldZone, TractorState, AiRecommendation } from "@/types";
import { cn } from "@/utils/cn";
import { Tractor } from "lucide-react";

interface FieldMapProps {
  zones: FieldZone[];
  tractorState: TractorState;
  workOn?: boolean;
  activeRecommendation?: AiRecommendation | null;
}

export function FieldMap({ zones, tractorState, workOn, activeRecommendation }: FieldMapProps) {
  // Use a realistic muddy/dirt texture background for the 3D plane
  return (
    <div 
      className="relative w-full h-full bg-[#525252] overflow-hidden rounded-md border-t-2 border-l-2 border-black/50 shadow-inner"
      style={{ perspective: "1000px" }}
    >
      
      {/* 3D Container */}
      <div 
        className="absolute inset-0 w-full h-full transition-transform duration-1000"
        style={{
          transform: "rotateX(48deg) scale(1.3) translateY(-10%)",
          transformStyle: "preserve-3d",
        }}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
          className="absolute inset-0 w-full h-full"
        >
          {/* Draw a grid pattern for the field resembling tracks */}
          <defs>
            {/* Neon Glow Filters */}
            <filter id="neon-purple" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="blur1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="neon-blue" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="0.8" result="blur1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#777" strokeWidth="0.2"/>
              {/* Add secondary track lines */}
              <path d="M 5 0 L 5 10" fill="none" stroke="#666" strokeWidth="0.1" strokeDasharray="1,1"/>
            </pattern>
            
            {/* Dirt texture pattern using SVG filters/rects */}
            <radialGradient id="dirt" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6b6459" />
              <stop offset="100%" stopColor="#4a443a" />
            </radialGradient>
          </defs>

          {/* Base realistic ground */}
          <rect width="100" height="100" fill="url(#dirt)" />
          
          {/* Grid lines overlay */}
          <rect width="100" height="100" fill="url(#grid)" />

          {/* Field Boundary Line (Morado Fosfo) */}
          <rect
            x="5"
            y="5"
            width="90"
            height="90"
            fill="none"
            stroke="#b026ff"
            strokeWidth="0.6"
            strokeDasharray="3 1"
            filter="url(#neon-purple)"
            className="opacity-90"
          />

          {/* If work is ON, draw a green path behind the tractor */}
          {workOn && (
            <path 
              d={`M ${zones.find(z => z.id === tractorState.currentZoneId)?.x! + 20} 100 L ${zones.find(z => z.id === tractorState.currentZoneId)?.x! + 20} ${zones.find(z => z.id === tractorState.currentZoneId)?.y! + 20}`}
              stroke="rgba(40, 167, 69, 0.4)" 
              strokeWidth="4" 
              fill="none" 
            />
          )}

          {/* Draw the zones */}
          {zones.map((zone) => {
            let fillColor = "rgba(255, 255, 255, 0.05)"; // Default
            let strokeColor = "rgba(255, 255, 255, 0.2)";
            
            // Contextual AI Colors
            if (zone.status === "completed") {
               fillColor = "rgba(40, 167, 69, 0.2)"; // Greenish
               strokeColor = "rgba(40, 167, 69, 0.6)";
            } else if (zone.yieldRisk === "high") {
               fillColor = "rgba(220, 53, 69, 0.2)"; // Reddish (high risk)
               strokeColor = "rgba(220, 53, 69, 0.6)";
            } else if (zone.yieldRisk === "medium") {
               fillColor = "rgba(255, 193, 7, 0.2)"; // Yellowish
               strokeColor = "rgba(255, 193, 7, 0.6)";
            }

            return (
              <g key={zone.id}>
                <rect
                  x={zone.x}
                  y={zone.y}
                  width={zone.width}
                  height={zone.height}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth="0.5"
                  className="transition-all duration-1000"
                />
                <text
                  x={zone.x + zone.width / 2}
                  y={zone.y + zone.height / 2}
                  fill="rgba(255,255,255,0.7)"
                  fontSize="4"
                  textAnchor="middle"
                  alignmentBaseline="middle"
                  className="font-bold drop-shadow-md"
                  style={{ transform: "rotateX(-48deg)", transformOrigin: `${zone.x + zone.width / 2}px ${zone.y + zone.height / 2}px` }}
                >
                  {zone.name}
                </text>
              </g>
            );
          })}

          {/* AI Recommended Route (Azul Fosfo) */}
          {activeRecommendation?.targetZones && activeRecommendation.targetZones.length > 0 && (() => {
            const currentZone = zones.find(z => z.id === tractorState.currentZoneId);
            if (!currentZone) return null;
            
            const startX = currentZone.x + currentZone.width / 2;
            const startY = currentZone.y + currentZone.height / 2;

            // Route to the first target zone
            const targetZone = zones.find(z => z.id === activeRecommendation.targetZones![0]);
            if (!targetZone) return null;

            const endX = targetZone.x + targetZone.width / 2;
            const endY = targetZone.y + targetZone.height / 2;

            return (
              <g>
                {/* Glowing Dashed Line */}
                <path
                  d={`M ${startX} ${startY} L ${endX} ${endY}`}
                  fill="none"
                  stroke="#00e5ff"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                  filter="url(#neon-blue)"
                  opacity="0.8"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    values="4;0"
                    dur="0.5s"
                    repeatCount="indefinite"
                  />
                </path>
                
                {/* Target Ping Marker */}
                <circle
                  cx={endX}
                  cy={endY}
                  r="4"
                  fill="none"
                  stroke="#00e5ff"
                  strokeWidth="0.5"
                  filter="url(#neon-blue)"
                >
                  <animate
                    attributeName="r"
                    values="1;5"
                    dur="1.5s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="1;0"
                    dur="1.5s"
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            );
          })()}
        </svg>

        {/* Render the tractor position */}
        {(() => {
          const currentZone = zones.find(z => z.id === tractorState.currentZoneId);
          if (!currentZone) return null;

          const tractorX = currentZone.x + currentZone.width / 2;
          const tractorY = currentZone.y + currentZone.height / 2;

          return (
            <div
              className="absolute transition-all duration-1000 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center pointer-events-none"
              style={{
                left: `${tractorX}%`,
                top: `${tractorY}%`,
                // Reverse rotate the tractor icon to stand up in 3D
                transform: `translate(-50%, -50%) rotateX(-48deg)`,
              }}
            >
               <div className={cn(
                  "p-2 rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.5)] border-2 border-white relative",
                  tractorState.speed > 0 ? "bg-[#367c2b]" : "bg-gray-500", // Green if moving
                  "transition-colors duration-500"
               )}>
                  <Tractor size={24} className="text-white relative z-10" />
                  
                  {/* Glow effect if Work is ON */}
                  {workOn && (
                    <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-50 z-0"></div>
                  )}
               </div>
               
               <div className="mt-2 bg-black/80 text-[#ffde00] text-[10px] px-2 py-0.5 rounded font-mono shadow-md border border-white/20 backdrop-blur-sm">
                 {tractorState.speed}% Vel
               </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
