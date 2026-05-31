"use client";

import React, { useState, useEffect } from "react";
import { AiRecommendationPopup } from "../ai-agent/AiRecommendationPopup";
import { FieldMap } from "../map/FieldMap";
import { getAiRecommendation, getAiRecommendationById } from "@/services/aiService";
import { mockFieldZones, initialTractorState } from "@/mocks/fieldData";
import { AiRecommendation, TractorState } from "@/types";
import { cn } from "@/utils/cn";
import { 
  Menu, Settings, Navigation, RefreshCw, BarChart2, 
  Map, Activity, Truck, Power, Info, HelpCircle, Sun, Grid,
  Crosshair, MoveRight, ArrowRightLeft, AlignJustify, Zap
} from "lucide-react";

export function DashboardUI() {
  const [tractorState, setTractorState] = useState<TractorState>(initialTractorState);
  const [zones, setZones] = useState(mockFieldZones);
  const [activeRecommendation, setActiveRecommendation] = useState<AiRecommendation | null>(null);

  // AI Copilot States
  const [aiStatus, setAiStatus] = useState<"idle" | "monitoring" | "alerting" | "applying" | "cooldown">("monitoring");
  const [cooldownTime, setCooldownTime] = useState<number>(0);
  const [nextAlertTimer, setNextAlertTimer] = useState<number>(8); // Seconds to wait in monitoring state before first auto-alert

  // Toolbar states
  const [workOn, setWorkOn] = useState(false);
  const [autotracOn, setAutotracOn] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync state to Operations Center
  useEffect(() => {
    localStorage.setItem("tractorStateSync", JSON.stringify(tractorState));
    localStorage.setItem("zonesSync", JSON.stringify(zones));
  }, [tractorState, zones]);

  // Listen for manual AI alert dispatches from Operations Center
  useEffect(() => {
    const handleStorage = async () => {
      const pendingDispatch = localStorage.getItem("pendingAiDispatch");
      if (pendingDispatch) {
        localStorage.removeItem("pendingAiDispatch");
        const rec = await getAiRecommendationById(pendingDispatch);
        if (rec) {
          setAiStatus("alerting");
          setActiveRecommendation(rec);
        }
      }
    };
    window.addEventListener("storage", handleStorage);
    handleStorage(); // Check on mount
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // Trigger next recommendation from pool
  const triggerNextAlert = async () => {
    if (activeRecommendation || aiStatus === "alerting" || aiStatus === "applying") return;
    
    setAiStatus("alerting");
    const rec = await getAiRecommendation(tractorState, zones);
    if (rec) {
      setActiveRecommendation(rec);
    } else {
      setAiStatus("monitoring");
      setNextAlertTimer(15);
    }
  };

  // Tick timer for Cooldown & Monitoring states
  useEffect(() => {
    const timer = setInterval(() => {
      if (aiStatus === "cooldown") {
        setCooldownTime((prev) => {
          if (prev <= 1) {
            setAiStatus("monitoring");
            setNextAlertTimer(12); // Wait 12 seconds in monitoring state before next auto-alert
            return 0;
          }
          return prev - 1;
        });
      } else if (aiStatus === "monitoring") {
        setNextAlertTimer((prev) => {
          if (prev <= 1) {
            triggerNextAlert();
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [aiStatus, activeRecommendation, tractorState, zones]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAcceptRecommendation = (rec: AiRecommendation) => {
    // 1. Apply tractor state changes
    setTractorState((prev) => ({
      ...prev,
      ...rec.suggestedStateChanges,
    }));

    // 2. Apply zone changes based on recommendation ID to reflect it on the 3D map!
    setZones((prevZones) => {
      return prevZones.map((zone) => {
        if (rec.id === "rec-001" && zone.id === "B2") {
          return {
            ...zone,
            yieldRisk: "low" as const, // Risk resolved
            status: "completed" as const, // Marked safe/done
            humidity: 52, // Regulated humidity
          };
        }
        if (rec.id === "rec-002" && zone.id === "D1") {
          return {
            ...zone,
            status: "completed" as const, // Completed or bypassed
            priority: 4,
          };
        }
        if (rec.id === "rec-003" && zone.id === "C3") {
          return {
            ...zone,
            status: "completed" as const, // Fast harvest finished
            cropMaturity: 100,
          };
        }
        return zone;
      });
    });

    setActiveRecommendation(null);
    setAiStatus("applying");
    showToast(`Misión optimizada: ${rec.actionShorthand}`);

    // Wait 3 seconds in 'applying' state so they see the impact, then start cooldown
    setTimeout(() => {
      setAiStatus("cooldown");
      setCooldownTime(15); // 15 seconds to look at the screen/map!
    }, 3000);
  };

  const handleRejectRecommendation = () => {
    setActiveRecommendation(null);
    setAiStatus("cooldown");
    setCooldownTime(10); // 10 seconds cooldown
    showToast("Recomendación IA anulada.");
  };

  return (
    <div className="relative w-full h-full bg-[#3e483b] flex flex-col font-sans overflow-hidden text-[13px] select-none text-black">
      
      {/* Top Header - Dark Green */}
      <div className="bg-[#3e5f2c] text-white flex justify-between items-center px-4 h-8 border-b border-[#2e4720]">
        <div className="font-bold flex items-center gap-2 text-[15px]">
          <span>Guidance Run Page</span>
        </div>
        <div className="flex items-center gap-4 bg-black/40 px-3 h-full text-xs font-mono">
          <span>08:57</span>
          <div className="w-px h-full bg-white/30 mx-1"></div>
          <div className="flex items-center gap-1 text-[#a5d6a7]">
            <Activity size={14} /> SF3
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-row overflow-hidden relative">
        
        {/* Left Sidebar (Counters) */}
        <div className="w-[18%] bg-[#f5f5f5] border-r border-gray-400 flex flex-col z-10 shadow-lg">
          <div className="bg-[#4d4d4d] text-white text-[11px] px-2 py-[2px] font-bold text-center border-b border-black shadow-inner">
            Location
          </div>
          <div className="bg-white p-2 border-b border-gray-300">
            <div className="font-extrabold text-[#333] text-sm">North 75</div>
            <div className="text-gray-500 text-[10px]">Field</div>
          </div>
          
          <div className="bg-[#4d4d4d] text-white text-[11px] px-2 py-[2px] font-bold text-center border-b border-t border-black shadow-inner mt-1">
            Counters A
          </div>
          <div className="bg-white p-2 flex justify-between items-center border-b border-gray-300">
            <span className="text-xl font-bold text-[#111]">0.46</span>
            <div className="flex flex-col items-end leading-none">
              <BarChart2 size={16} className="text-[#367c2b]" />
              <span className="text-[10px] font-bold text-gray-500">ac</span>
            </div>
          </div>
          <div className="bg-white p-2 flex justify-between items-center border-b border-gray-300">
            <span className="text-xl font-bold text-[#111]">0.46</span>
            <div className="flex flex-col items-end leading-none">
              <BarChart2 size={16} className="text-[#367c2b]" />
              <span className="text-[10px] font-bold text-gray-500">ac</span>
            </div>
          </div>

          <div className="bg-[#4d4d4d] text-white text-[11px] px-2 py-[2px] font-bold text-center border-b border-t border-black shadow-inner mt-1">
            Next Track
          </div>
          <div className="bg-white p-2 flex flex-col gap-2 border-b border-gray-300">
            <div className="font-bold text-[#333] mb-1 text-sm">Trac 1</div>
            <button 
              className="bg-gradient-to-b from-[#fdfdfd] to-[#e0e0e0] border border-[#ccc] rounded-md py-2 font-bold shadow-sm active:shadow-inner text-[#333] flex justify-center items-center gap-2"
              onClick={() => showToast("Track Swapped")}
            >
              <RefreshCw size={14} className="text-gray-600" /> Swap
            </button>
          </div>

          {/* AI Copilot Status Panel */}
          <div className="bg-[#1c1c1c] text-[#ffde00] text-[11px] px-2 py-[4px] font-extrabold text-center border-b border-t border-black shadow-inner flex items-center justify-center gap-1.5 mt-auto">
            <Zap size={12} className="text-[#ffde00] animate-pulse" />
            <span>FIELD ADVISOR</span>
          </div>
          <div className="bg-[#121c11] p-3 flex flex-col gap-2 text-white border-b border-gray-400 shrink-0">
             <div className="flex items-center gap-2 text-xs">
                {aiStatus === "applying" && (
                  <>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500 animate-ping"></div>
                    <span className="font-bold text-yellow-400 font-sans">Ajustando...</span>
                  </>
                )}
                {aiStatus === "cooldown" && (
                  <>
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse"></div>
                    <span className="font-bold text-blue-300 font-sans">Escaneo en {cooldownTime}s</span>
                  </>
                )}
                {aiStatus === "monitoring" && (
                  <>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#79d750] animate-pulse"></div>
                    <span className="font-bold text-[#79d750] font-sans">Monitoreo Activo</span>
                  </>
                )}
                {aiStatus === "alerting" && (
                  <>
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></div>
                    <span className="font-bold text-red-400 font-sans">Optimización Lista</span>
                  </>
                )}
             </div>
             
             <div className="text-[10px] text-gray-400 leading-tight min-h-[40px]">
                {aiStatus === "applying" && "Ajustando automáticamente velocidad operativa y aspersores..."}
                {aiStatus === "cooldown" && "Suelo regulado con éxito. Analizando impacto de variables hidráulicas."}
                {aiStatus === "monitoring" && "Analizando humedad, pronóstico y consumo de combustible en tiempo real."}
                {aiStatus === "alerting" && "Se ha detectado una recomendación de IA para optimizar la cosecha."}
             </div>

             <button 
               onClick={triggerNextAlert}
               disabled={aiStatus === "alerting" || aiStatus === "applying"}
               className={cn(
                 "w-full text-center py-2 rounded font-bold shadow-md transition-all text-xs flex justify-center items-center gap-1.5 mt-1 border",
                 (aiStatus === "alerting" || aiStatus === "applying")
                   ? "bg-gray-800 text-gray-500 border-gray-700 cursor-not-allowed"
                   : "bg-[#367c2b] text-white border-[#367c2b] hover:bg-[#439635] active:shadow-inner"
               )}
             >
                <Zap size={12} />
                Optimizar Ahora
             </button>
          </div>
        </div>

        {/* Center Map Area */}
        <div className="flex-1 relative bg-[#95a092] flex flex-col shadow-inner">
          
          {/* Top overlay bars */}
          <div className="absolute top-0 inset-x-0 h-10 z-10 flex justify-between items-start pt-1 px-1">
             <div className="bg-[#e6e6e6] text-[#333] px-2 py-0.5 rounded-sm text-[11px] font-bold shadow-md border border-gray-400">
               <Grid size={12} className="inline mr-1"/>
               Corn - Coverage
             </div>
             
             {/* Center Compass / Heading */}
             <div className="text-white flex flex-col items-center drop-shadow-md">
                <span className="text-xl font-bold leading-tight">S</span>
                <span className="text-[11px] leading-tight">181°</span>
             </div>
             
             <div className="flex gap-1">
                <button className="bg-white/80 p-1.5 rounded-full border border-gray-400 shadow-md hover:bg-white text-black"><Info size={16} /></button>
             </div>
          </div>

          {/* AI Active Monitoring Overlay Badge */}
          <div className="absolute top-12 left-2 z-10 flex items-center gap-1.5 bg-black/75 text-white px-2.5 py-1 rounded-sm shadow-md border border-gray-700 text-[10px]">
            <div className={cn(
              "w-2 h-2 rounded-full",
              aiStatus === "monitoring" && "bg-green-500 animate-pulse",
              aiStatus === "cooldown" && "bg-blue-400 animate-pulse",
              aiStatus === "applying" && "bg-yellow-500 animate-ping",
              aiStatus === "alerting" && "bg-red-500 animate-pulse",
            )}></div>
            <span className="font-bold uppercase tracking-wider font-mono">
              IA: {
                aiStatus === "monitoring" ? `Escaneando terreno... (${nextAlertTimer}s)` :
                aiStatus === "cooldown" ? `Analizando impacto...` :
                aiStatus === "applying" ? `Optimizando maquinaria...` : "Recomendación disponible"
              }
            </span>
          </div>

          {/* Toast Notification */}
          {toastMessage && (
            <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 bg-[#367c2b] text-white px-4 py-2 rounded-full shadow-xl font-bold text-sm animate-in fade-in slide-in-from-top-4 border-2 border-white">
              {toastMessage}
            </div>
          )}

          {/* Big glowing overlay when AI settings are being applied */}
          {aiStatus === "applying" && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 bg-black/90 text-[#ffde00] px-5 py-3 rounded border-2 border-[#ffde00] shadow-2xl font-black text-xs animate-bounce tracking-wide flex items-center gap-3">
              <Zap className="animate-spin text-[#ffde00]" size={16} />
              APLICANDO PARÁMETROS DE IA Y REGULANDO MAQUINARIA EN TIEMPO REAL...
            </div>
          )}

          {/* Map Component in Perspective */}
          <div className="flex-1 w-full h-full overflow-hidden">
            <FieldMap zones={zones} tractorState={tractorState} workOn={workOn} activeRecommendation={activeRecommendation} />
          </div>

          {/* AI Recommendation Overlay Popup */}
          <AiRecommendationPopup 
            recommendation={activeRecommendation}
            onAccept={handleAcceptRecommendation}
            onReject={handleRejectRecommendation}
          />
        </div>

        {/* Right Sidebar */}
        <div className="w-[20%] bg-[#f5f5f5] border-l border-gray-400 flex flex-col z-10 shadow-[-4px_0_10px_rgba(0,0,0,0.1)]">
          <div className="bg-[#4d4d4d] text-white text-[11px] px-2 py-[2px] font-bold text-center border-b border-black shadow-inner">
            Guidance
          </div>
          <div className="p-2 border-b border-gray-300">
            <div className="font-extrabold text-[#333] mb-2 text-sm">Track 1</div>
            <button 
              className="w-full bg-gradient-to-b from-[#fdfdfd] to-[#e0e0e0] border border-[#ccc] rounded-md py-2.5 font-bold shadow-sm active:shadow-inner text-[#333] mb-3"
              onClick={() => showToast("Track Set")}
            >
              Set Track
            </button>
            <div className="text-[11px] text-gray-500 leading-tight">
              <span className="font-extrabold text-[#111] text-[15px]">30.000ft</span><br />
              Track Spacing
            </div>
          </div>
          
          <div className="bg-[#4d4d4d] text-white text-[11px] px-2 py-[2px] font-bold text-center border-b border-t border-black shadow-inner mt-1">
            Shift Track
          </div>
          <div className="p-2 flex-1 flex flex-col">
            <button 
              className="w-full bg-gradient-to-b from-[#fdfdfd] to-[#e0e0e0] border border-[#ccc] rounded-md py-2 shadow-sm flex justify-center items-center mb-2"
              onClick={() => showToast("Shift Reset")}
            >
               <MoveRight size={16} className="text-[#333]" />
               <MoveRight size={16} className="text-[#333] rotate-180" />
            </button>
            
            <div className="flex gap-2 mb-3">
              <button className="flex-1 bg-gradient-to-b from-[#fdfdfd] to-[#e0e0e0] border border-[#ccc] rounded-md py-2 shadow-sm flex justify-center items-center">
                 <span className="font-bold text-lg text-[#333]">|&larr;</span>
              </button>
              <button className="flex-1 bg-gradient-to-b from-[#fdfdfd] to-[#e0e0e0] border border-[#ccc] rounded-md py-2 shadow-sm flex justify-center items-center">
                 <span className="font-bold text-lg text-[#333]">&rarr;|</span>
              </button>
            </div>

            <div className="text-[11px] text-gray-500 leading-tight mt-auto pb-2">
              <span className="font-extrabold text-[#111] text-[15px]">6.0 in</span><br />
              Shift Increment
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Toolbar - Real John Deere Layout */}
      <div className="bg-[#f0f0f0] border-t border-gray-400 flex justify-between h-[12%] min-h-[60px] shrink-0 z-20 shadow-[0_-4px_6px_rgba(0,0,0,0.1)]">
        
        {/* Left Side Buttons */}
        <div className="flex h-full">
          <button onClick={() => showToast("Setup Menu")} className="w-[60px] flex flex-col items-center justify-center border-r border-gray-300 hover:bg-gray-200 text-[#444] active:bg-gray-300">
            <AlignJustify size={22} strokeWidth={2.5} />
            <span className="text-[9px] mt-1 font-bold">SETUP</span>
          </button>
          
          <button 
            onClick={() => { setWorkOn(!workOn); showToast(`Work: ${!workOn ? 'ON' : 'OFF'}`); }} 
            className="w-[60px] flex flex-col items-center justify-center border-r border-gray-300 bg-gradient-to-b from-gray-100 to-gray-200 text-[#444] active:bg-gray-300 relative"
          >
            <div className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center mb-1">
              <div className={cn("w-2 h-2 rounded-full", workOn ? "bg-black" : "bg-transparent")}></div>
            </div>
            <span className="text-[9px] font-bold">WORK</span>
            <div className={cn("absolute bottom-0 inset-x-0 h-1.5", workOn ? "bg-[#367c2b]" : "bg-gray-400")}></div>
            <div className="absolute bottom-1.5 inset-x-0 text-center text-[7px] font-bold text-black">{workOn ? 'ON' : 'OFF'}</div>
          </button>

          <button 
            onClick={() => { setAutotracOn(!autotracOn); showToast(`AutoTrac: ${!autotracOn ? 'ON' : 'OFF'}`); }} 
            className="w-[60px] flex flex-col items-center justify-center border-r border-gray-300 bg-gradient-to-b from-gray-100 to-gray-200 text-[#444] active:bg-gray-300 relative"
          >
            <div className="flex items-center justify-center mb-1 relative">
              <span className="font-extrabold text-[16px] leading-none absolute -top-1">A</span>
              <div className="w-6 h-6 border-2 border-current rounded-full mt-2"></div>
            </div>
            <span className="text-[9px] font-bold mt-0.5">AUTOTRAC</span>
            <div className={cn("absolute bottom-0 inset-x-0 h-1.5", autotracOn ? "bg-[#367c2b]" : "bg-gray-400")}></div>
            <div className="absolute bottom-1.5 inset-x-0 text-center text-[7px] font-bold text-black">{autotracOn ? 'ON' : 'OFF'}</div>
          </button>

          <button onClick={() => showToast("Guidance Menu")} className="w-[60px] flex flex-col items-center justify-center border-r border-gray-300 hover:bg-gray-200 text-[#444] active:bg-gray-300">
            <Crosshair size={22} strokeWidth={2} />
            <span className="text-[9px] mt-1 font-bold">GUIDANCE</span>
          </button>

          <button onClick={() => showToast("Quick Line")} className="w-[60px] flex flex-col items-center justify-center border-r border-gray-300 hover:bg-gray-200 text-[#444] active:bg-gray-300">
            <div className="h-6 w-1 border-l-2 border-dashed border-current mb-0.5 flex flex-col justify-between items-center relative">
               <div className="absolute -top-1 -left-1 w-2 h-2 rounded-full border border-current"></div>
               <div className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full border border-current bg-current"></div>
            </div>
            <span className="text-[9px] mt-1 font-bold leading-tight text-center">QUICK LINE</span>
          </button>

          <button onClick={() => showToast("Swap Track")} className="w-[60px] flex flex-col items-center justify-center border-r border-gray-300 hover:bg-gray-200 text-[#444] active:bg-gray-300">
            <ArrowRightLeft size={22} strokeWidth={2} className="rotate-90" />
            <span className="text-[9px] mt-1 font-bold leading-tight text-center">SWAP TRACK</span>
          </button>

          <button onClick={() => showToast("ISOBUS VT")} className="w-[60px] flex flex-col items-center justify-center border-r border-gray-300 hover:bg-gray-200 text-[#444] active:bg-gray-300">
            <div className="font-extrabold text-[14px]">ISO</div>
            <span className="text-[9px] mt-1 font-bold leading-tight text-center">ISOBUS VT</span>
          </button>

          <button onClick={() => showToast("Display Settings")} className="w-[60px] flex flex-col items-center justify-center border-r border-gray-300 hover:bg-gray-200 text-[#444] active:bg-gray-300">
            <Sun size={20} strokeWidth={2.5} />
            <span className="text-[9px] mt-1 font-bold">DISPLAY</span>
          </button>
        </div>
        
        {/* Right Side Buttons */}
        <div className="flex h-full">
          <button onClick={() => showToast("Help")} className="w-[60px] flex flex-col items-center justify-center border-l border-gray-300 hover:bg-gray-200 text-[#444] active:bg-gray-300">
            <HelpCircle size={24} strokeWidth={2.5} />
            <span className="text-[9px] mt-1 font-bold">HELP</span>
          </button>

          <button onClick={() => showToast("Main Menu")} className="w-[60px] flex flex-col items-center justify-center border-l border-gray-300 hover:bg-[#367c2b] hover:text-white text-[#367c2b] active:bg-[#2b6122] transition-colors bg-[#e6f0e4]">
            <Grid size={24} strokeWidth={2.5} />
            <span className="text-[9px] mt-1 font-bold">MENU</span>
            <div className="h-1.5 w-full bg-[#367c2b] absolute bottom-0"></div>
          </button>
        </div>
      </div>

    </div>
  );
}
