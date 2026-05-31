"use client";

import React from "react";
import { FieldZone, TractorState } from "@/types";
import { Tractor } from "lucide-react";

interface OperationsMapProps {
  zones: FieldZone[];
  tractorState: TractorState;
}

export function OperationsMap({ zones, tractorState }: OperationsMapProps) {
  // Flat 2D Map simulating John Deere Operations Center Satellite view
  return (
    <div className="relative w-full h-full bg-[#e8eae6] overflow-hidden">
      {/* Fake satellite background / base map layer */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
         backgroundImage: "radial-gradient(#444 1px, transparent 1px)",
         backgroundSize: "20px 20px"
      }}></div>
      
      {/* 2D SVG Container */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 w-full h-full p-4 drop-shadow-md"
      >
        {/* Draw the zones as flat polygons */}
        {zones.map((zone) => {
          let fillColor = "rgba(100, 150, 255, 0.15)";
          let strokeColor = "#3b82f6"; // Blue for pending/default

          if (zone.status === "completed") {
             fillColor = "rgba(40, 167, 69, 0.2)"; // Green
             strokeColor = "#28a745";
          } else if (zone.yieldRisk === "high") {
             fillColor = "rgba(220, 53, 69, 0.2)"; // Red
             strokeColor = "#dc3545";
          } else if (zone.yieldRisk === "medium") {
             fillColor = "rgba(255, 193, 7, 0.2)"; // Yellow
             strokeColor = "#ffc107";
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
                strokeWidth="0.8"
                className="transition-all duration-500 hover:fill-opacity-50 cursor-pointer"
              />
              <text
                x={zone.x + zone.width / 2}
                y={zone.y + zone.height / 2}
                fill="#333"
                fontSize="3"
                textAnchor="middle"
                alignmentBaseline="middle"
                className="font-bold pointer-events-none"
              >
                {zone.name}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Tractor position indicator */}
      {(() => {
        const currentZone = zones.find(z => z.id === tractorState.currentZoneId);
        if (!currentZone) return null;

        const tractorX = currentZone.x + currentZone.width / 2;
        const tractorY = currentZone.y + currentZone.height / 2;

        return (
          <div
            className="absolute transition-all duration-1000 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none"
            style={{
              left: `calc(4% + ${tractorX * 0.92}%)`, 
              top: `calc(4% + ${tractorY * 0.92}%)`,
            }}
          >
            <div className="bg-white p-1 rounded-full shadow-lg border-2 border-gray-300">
               <Tractor size={16} className="text-[#367c2b]" />
            </div>
          </div>
        );
      })()}
      
      {/* Zoom / Settings Controls (Dummy) */}
      <div className="absolute right-4 top-4 flex flex-col gap-1 bg-white p-1 rounded shadow-md border border-gray-300">
         <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 font-bold">+</button>
         <div className="h-px bg-gray-200 mx-1"></div>
         <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 font-bold">-</button>
      </div>
    </div>
  );
}
