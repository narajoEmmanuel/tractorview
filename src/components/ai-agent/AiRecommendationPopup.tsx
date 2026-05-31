"use client";

import React from "react";
import { AiRecommendation } from "@/types";
import { Check, X, AlertTriangle, Zap, Droplet, Clock } from "lucide-react";

interface AiRecommendationPopupProps {
  recommendation: AiRecommendation | null;
  onAccept: (rec: AiRecommendation) => void;
  onReject: () => void;
}

export function AiRecommendationPopup({
  recommendation,
  onAccept,
  onReject,
}: AiRecommendationPopupProps) {
  if (!recommendation) return null;

  return (
    <div className="absolute bottom-4 right-4 z-50 w-[320px] bg-[#1a1a1a] border-2 border-[#ffde00] shadow-2xl rounded-sm overflow-hidden animate-in slide-in-from-bottom-4 fade-in duration-300 flex flex-col">
      {/* Header */}
      <div className="bg-[#ffde00] px-3 py-2 flex items-center gap-1.5">
        <AlertTriangle className="text-black" size={18} />
        <h2 className="text-black font-extrabold text-xs uppercase tracking-wider m-0">
          {recommendation.title}
        </h2>
      </div>

      {/* Content */}
      <div className="p-3 text-white text-xs">
        <p className="text-gray-300 mb-3 text-[11px] leading-relaxed">
          {recommendation.description}
        </p>

        <div className="bg-[#2a2a2a] p-2 rounded mb-3 border border-gray-700">
           <h3 className="text-[9px] text-gray-400 uppercase font-extrabold mb-1">Impacto Esperado</h3>
           <div className="grid grid-cols-1 gap-1 text-[10px]">
              {recommendation.impact.fuelSavingsPercent && (
                <div className="flex items-center gap-1.5 text-green-400">
                   <Zap size={12} /> Ahorro comb. {recommendation.impact.fuelSavingsPercent}%
                </div>
              )}
              {recommendation.impact.yieldProtectionIncrease && (
                <div className="flex items-center gap-1.5 text-green-400">
                   <Check size={12} /> Cosecha prot. +{recommendation.impact.yieldProtectionIncrease}%
                </div>
              )}
              {recommendation.impact.waterSavingsPercent && (
                <div className="flex items-center gap-1.5 text-blue-400">
                   <Droplet size={12} /> Agua ahorrada {recommendation.impact.waterSavingsPercent}%
                </div>
              )}
              {recommendation.impact.timeSavingsMinutes && (
                <div className="flex items-center gap-1.5 text-yellow-400">
                   <Clock size={12} /> Ahorro tiempo {recommendation.impact.timeSavingsMinutes} min
                </div>
              )}
           </div>
        </div>

        {/* Action Shorthand */}
        <div className="text-center font-mono bg-[#333] py-1 rounded mb-3 border border-gray-600 text-[#ffde00] text-[10px] font-bold">
           {recommendation.actionShorthand}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 text-xs">
          <button
            onClick={onReject}
            className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded transition-colors text-[11px]"
          >
            <X size={14} />
            ANULAR
          </button>
          <button
            onClick={() => onAccept(recommendation)}
            className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-[#367c2b] hover:bg-[#439635] text-white font-bold rounded transition-colors text-[11px]"
          >
            <Check size={14} />
            ACEPTAR
          </button>
        </div>
      </div>
    </div>
  );
}
