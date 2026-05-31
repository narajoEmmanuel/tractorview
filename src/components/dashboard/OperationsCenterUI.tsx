"use client";

import React, { useState, useEffect } from "react";
import { 
  Map as MapIcon, Settings, BarChart2, Bell, User, 
  Search, Filter, Plus, Star, ChevronDown, Check, Zap, Sprout,
  Activity, ArrowRight, CloudRain, Fuel, Tractor, Droplets, Leaf,
  SprayCan, Route, Layers, Clock
} from "lucide-react";
import { OperationsMap } from "../map/OperationsMap";
import { mockFieldZones, initialTractorState } from "@/mocks/fieldData";
import { getAiRecommendationById, alertPool } from "@/services/aiService";
import { TractorState } from "@/types";

export function OperationsCenterUI() {
  const [tractorState, setTractorState] = useState<TractorState>(initialTractorState);
  const [zones, setZones] = useState(mockFieldZones);
  
  // Tabs
  const [activeTab, setActiveTab] = useState<"map" | "simulation">("map");
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);

  // Simulation Live Telemetry State
  const [rain, setRain] = useState(12);
  const [fuel, setFuel] = useState(85);
  const [machinery, setMachinery] = useState(90);
  const [water, setWater] = useState(70);
  const [fertilizer, setFertilizer] = useState(80);

  const [altUsd, setAltUsd] = useState(15200);
  const [altConfidence, setAltConfidence] = useState(96);
  const [aiReaction, setAiReaction] = useState("Escaneando terreno... Estrategia de IA aplicada automáticamente.");
  
  // Lower money scale, base confidence lower than AI
  const baseUsd = 12400;
  const baseConfidence = 78;

  // Sync basic state from tractor view via localStorage (Polling for MVP simplicity)
  useEffect(() => {
    const interval = setInterval(() => {
      const storedState = localStorage.getItem("tractorStateSync");
      const storedZones = localStorage.getItem("zonesSync");
      if (storedState) setTractorState(JSON.parse(storedState));
      if (storedZones) setZones(JSON.parse(storedZones));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Simulate Live Telemetry (Automatic Sensor Reading)
  useEffect(() => {
    const telemetryInterval = setInterval(() => {
       // Randomly fluctuate sensor values slightly to simulate live data
       setRain(prev => Math.max(0, Math.min(100, prev + (Math.random() > 0.5 ? 1 : -1))));
       setWater(prev => Math.max(0, Math.min(100, prev + (Math.random() > 0.5 ? 1 : -1))));
       setFuel(prev => Math.max(0, prev > 10 ? prev - 0.5 : prev)); // Fuel slowly decreases
    }, 3000);
    return () => clearInterval(telemetryInterval);
  }, []);

  // Recalculate dynamic strategy when telemetry changes
  useEffect(() => {
    let newUsd = baseUsd + 2800; // AI is always more profitable
    let newConf = 95; // AI is always very confident
    let reactionText = "";

    if (rain > 50) {
      newUsd -= (rain - 50) * 15;
      newConf = 92;
      reactionText = "Alerta Meteorológica: Alta humedad. La IA prioriza zonas altas para evitar compactación de suelo.";
    } else if (rain > 20) {
      reactionText = "Condiciones óptimas. La IA maximiza el rendimiento de la flota y ajusta ventanas de pulverización.";
    } else {
      newUsd += (20 - rain) * 10;
      reactionText = "Terreno seco. La IA redirige rutas para priorizar hidratación en zonas C3 y B2.";
    }

    if (machinery < 70) {
      newUsd -= (70 - machinery) * 20;
      reactionText = `Disponibilidad de flota limitada. La IA recalcula rutas para cubrir el campo con los equipos activos.`;
    }
    
    if (fuel < 40) {
      newUsd += 300; // AI saves fuel money
      reactionText = `Niveles de combustible bajos. La IA optimiza trayectorias en tiempo real para modo ecológico.`;
    }

    setAltUsd(Math.max(baseUsd + 500, Math.floor(newUsd)));
    setAltConfidence(Math.max(baseConfidence + 5, Math.min(99, newConf)));
    setAiReaction(reactionText);
  }, [rain, fuel, machinery, water, fertilizer]);

  const handleDispatchAlert = (alertId: string) => {
    localStorage.setItem("pendingAiDispatch", alertId);
    window.dispatchEvent(new Event("storage"));
    alert("Misión despachada al tractor exitosamente.");
    setSelectedAlertId(null);
  };

  return (
    <div className="w-full h-full flex flex-col bg-gray-100 font-sans text-gray-800">
      
      {/* 1. Header (Operations Center Top Bar) */}
      <header className="bg-white h-14 border-b border-gray-300 flex items-center justify-between px-4 shadow-sm z-20">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#367c2b] flex items-center justify-center rounded-sm">
               <span className="text-[#ffde00] font-black text-xs">JD</span>
            </div>
            <span className="font-bold text-gray-700 text-lg">Operations Center</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-gray-600">
             <button 
                onClick={() => setActiveTab("map")}
                className={`px-3 py-1.5 rounded flex items-center gap-1 transition-colors ${activeTab === 'map' ? 'bg-gray-100 font-bold text-[#367c2b]' : 'hover:bg-gray-50'}`}
             >
                <MapIcon size={16}/> Mapa
             </button>
             <button 
                onClick={() => setActiveTab("simulation")}
                className={`px-3 py-1.5 rounded flex items-center gap-1 transition-colors ${activeTab === 'simulation' ? 'bg-gray-100 font-bold text-[#367c2b]' : 'hover:bg-gray-50'}`}
             >
                <Activity size={16}/> Simulación IA
             </button>
             <button className="px-3 py-1.5 hover:bg-gray-100 rounded flex items-center gap-1"><Settings size={16}/> Configuración <ChevronDown size={14}/></button>
             <button className="px-3 py-1.5 hover:bg-gray-100 rounded flex items-center gap-1"><BarChart2 size={16}/> Analizar <ChevronDown size={14}/></button>
          </nav>
        </div>
        
        <div className="flex items-center gap-4 text-gray-500">
           <button className="hover:text-gray-800"><Bell size={20} /></button>
           <div className="flex items-center gap-2 border-l pl-4 border-gray-300">
              <User size={20} />
              <span className="text-sm font-semibold text-gray-700">Demo Data Set</span>
           </div>
        </div>
      </header>

      {/* 2. Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar - Equipment & Fields (Only visible on Map tab) */}
        {activeTab === "map" && (
          <div className="w-80 bg-white border-r border-gray-300 flex flex-col z-10 shadow-lg">
            <div className="p-3 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-2 text-gray-400" size={16} />
                <input type="text" placeholder="Buscar..." className="w-full bg-gray-100 border-none rounded-full py-1.5 pl-9 pr-4 text-sm focus:ring-2 focus:ring-[#367c2b] outline-none" />
                <Filter className="absolute right-3 top-2 text-gray-400" size={16} />
              </div>
            </div>
            
            <div className="overflow-y-auto flex-1 p-2">
               <div className="mb-4">
                  <div className="flex items-center justify-between px-2 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded">
                     <span>Equipo Activo (1)</span>
                     <Plus size={14} />
                  </div>
                  <div className="mt-1 px-2 py-2 hover:bg-[#f0f8ef] rounded cursor-pointer border-l-4 border-[#367c2b] bg-white shadow-sm flex justify-between items-start">
                     <div>
                        <div className="font-bold text-sm text-[#367c2b]">7230J (Demo)</div>
                        <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                           <span className="w-2 h-2 rounded-full bg-green-500"></span> Trabajando
                        </div>
                     </div>
                     <Star size={16} className="text-gray-300" />
                  </div>
               </div>

               <div>
                  <div className="flex items-center justify-between px-2 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded">
                     <span>Campos (1)</span>
                  </div>
                  <div className="mt-1 px-2 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
                     Parcela Norte 75
                  </div>
               </div>
            </div>
          </div>
        )}

        {/* Center Area */}
        <div className="flex-1 relative bg-gray-200 overflow-y-auto">
          {activeTab === "map" ? (
             <OperationsMap zones={zones} tractorState={tractorState} />
          ) : (
             <div className="p-8 max-w-5xl mx-auto flex flex-col gap-10">
                {/* Header */}
                <div>
                   <div className="flex items-center gap-3 mb-2">
                     <h2 className="text-3xl font-black text-gray-800">Telemetría y Decisiones IA</h2>
                     <div className="bg-red-100 text-red-600 px-2 py-1 text-xs font-bold rounded animate-pulse flex items-center gap-1">
                        <span className="w-2 h-2 bg-red-600 rounded-full"></span> LIVE
                     </div>
                   </div>
                   <p className="text-gray-600">
                     El sistema lee automáticamente los sensores de campo. La Inteligencia Artificial recalcula de manera constante y autónoma la mejor estrategia para maximizar tu rentabilidad en base a la telemetría actual.
                   </p>
                </div>

                {/* 8-Card Grid (Adaptación Automática) */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Adaptación Automática en Tiempo Real</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                     <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col items-start relative transition-all duration-300">
                        <Check size={14} className="text-[#367c2b] absolute top-4 right-4" />
                        <div className="w-8 h-8 rounded-full bg-[#f0f8ef] flex items-center justify-center mb-3"><Droplets size={16} className="text-[#367c2b]" /></div>
                        <h4 className="font-bold text-sm text-gray-800">Agua</h4>
                        <p className="text-xs text-gray-500">{water < 50 ? `-15% consumo (Crítico)` : `-8% consumo (Óptimo)`}</p>
                     </div>
                     <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col items-start relative transition-all duration-300">
                        <Check size={14} className="text-[#367c2b] absolute top-4 right-4" />
                        <div className="w-8 h-8 rounded-full bg-[#f0f8ef] flex items-center justify-center mb-3"><Leaf size={16} className="text-[#367c2b]" /></div>
                        <h4 className="font-bold text-sm text-gray-800">Fertilizante</h4>
                        <p className="text-xs text-gray-500">{rain > 70 ? `Pausa preventiva (Lluvia)` : `Dosis ajustada al ${Math.floor(fertilizer)}%`}</p>
                     </div>
                     <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col items-start relative transition-all duration-300">
                        <Check size={14} className="text-[#367c2b] absolute top-4 right-4" />
                        <div className="w-8 h-8 rounded-full bg-[#f0f8ef] flex items-center justify-center mb-3"><SprayCan size={16} className="text-[#367c2b]" /></div>
                        <h4 className="font-bold text-sm text-gray-800">Pulverización</h4>
                        <p className="text-xs text-gray-500">{machinery < 60 ? `Solo zonas críticas` : `Aplicación general`}</p>
                     </div>
                     <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col items-start relative transition-all duration-300">
                        <Check size={14} className="text-[#367c2b] absolute top-4 right-4" />
                        <div className="w-8 h-8 rounded-full bg-[#f0f8ef] flex items-center justify-center mb-3"><Fuel size={16} className="text-[#367c2b]" /></div>
                        <h4 className="font-bold text-sm text-gray-800">Combustible</h4>
                        <p className="text-xs text-gray-500">{fuel < 40 ? `-${Math.round((50 - fuel) / 2 + 10)}% gasto (Eco)` : `Consumo operativo`}</p>
                     </div>
                     <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col items-start relative transition-all duration-300">
                        <Check size={14} className="text-[#367c2b] absolute top-4 right-4" />
                        <div className="w-8 h-8 rounded-full bg-[#f0f8ef] flex items-center justify-center mb-3"><Route size={16} className="text-[#367c2b]" /></div>
                        <h4 className="font-bold text-sm text-gray-800">Ruta</h4>
                        <p className="text-xs text-gray-500">{rain > 75 ? `Evasión de anegación` : `Maximizar cobertura`}</p>
                     </div>
                     <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col items-start relative transition-all duration-300">
                        <Check size={14} className="text-[#367c2b] absolute top-4 right-4" />
                        <div className="w-8 h-8 rounded-full bg-[#f0f8ef] flex items-center justify-center mb-3"><Layers size={16} className="text-[#367c2b]" /></div>
                        <h4 className="font-bold text-sm text-gray-800">Prioridad zonas</h4>
                        <p className="text-xs text-gray-500">{water < 40 ? `Zonas secas primero` : `Orden normal B2 -> C3`}</p>
                     </div>
                     <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col items-start relative transition-all duration-300">
                        <Check size={14} className="text-[#367c2b] absolute top-4 right-4" />
                        <div className="w-8 h-8 rounded-full bg-[#f0f8ef] flex items-center justify-center mb-3"><Tractor size={16} className="text-[#367c2b]" /></div>
                        <h4 className="font-bold text-sm text-gray-800">Asignación maq.</h4>
                        <p className="text-xs text-gray-500">{machinery > 80 ? `Flota completa activa` : `Optimizada a ${Math.max(1, Math.ceil(machinery / 20))} equipos`}</p>
                     </div>
                     <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col items-start relative transition-all duration-300">
                        <Check size={14} className="text-[#367c2b] absolute top-4 right-4" />
                        <div className="w-8 h-8 rounded-full bg-[#f0f8ef] flex items-center justify-center mb-3"><Clock size={16} className="text-[#367c2b]" /></div>
                        <h4 className="font-bold text-sm text-gray-800">Ventanas oper.</h4>
                        <p className="text-xs text-gray-500">{rain > 60 ? `Recortadas por clima` : `Jornada estándar`}</p>
                     </div>
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                   {/* Sensors (Read-only look) */}
                   <div className="flex-1 bg-white border border-gray-300 rounded-xl p-6 shadow-sm">
                      <h3 className="font-bold text-lg text-gray-800 mb-6 border-b pb-2 flex justify-between items-center">
                         Sensores de Campo
                         <span className="text-xs font-normal text-gray-400 bg-gray-100 px-2 py-1 rounded">Lectura Automática</span>
                      </h3>
                      
                      <div className="space-y-6 pointer-events-none opacity-90">
                        {/* Rain */}
                        <div>
                           <div className="flex justify-between items-center mb-2">
                              <div className="flex items-center gap-2 text-gray-600"><CloudRain size={16} /> <span className="text-sm font-semibold">Humedad Suelo / Lluvia</span></div>
                              <span className="text-[#367c2b] font-bold text-sm">{Math.floor(rain)}%</span>
                           </div>
                           <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${rain}%` }}></div>
                           </div>
                        </div>

                        {/* Fuel */}
                        <div>
                           <div className="flex justify-between items-center mb-2">
                              <div className="flex items-center gap-2 text-gray-600"><Fuel size={16} /> <span className="text-sm font-semibold">Combustible Global Flota</span></div>
                              <span className="text-[#367c2b] font-bold text-sm">{Math.floor(fuel)}%</span>
                           </div>
                           <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-[#367c2b] transition-all duration-1000" style={{ width: `${fuel}%` }}></div>
                           </div>
                        </div>

                        {/* Machinery */}
                        <div>
                           <div className="flex justify-between items-center mb-2">
                              <div className="flex items-center gap-2 text-gray-600"><Tractor size={16} /> <span className="text-sm font-semibold">Salud Maquinaria</span></div>
                              <span className="text-[#367c2b] font-bold text-sm">{Math.floor(machinery)}%</span>
                           </div>
                           <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-green-600 transition-all duration-1000" style={{ width: `${machinery}%` }}></div>
                           </div>
                        </div>

                        {/* Water */}
                        <div>
                           <div className="flex justify-between items-center mb-2">
                              <div className="flex items-center gap-2 text-gray-600"><Droplets size={16} /> <span className="text-sm font-semibold">Niveles Sistema Riego</span></div>
                              <span className="text-[#367c2b] font-bold text-sm">{Math.floor(water)}%</span>
                           </div>
                           <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-400 transition-all duration-1000" style={{ width: `${water}%` }}></div>
                           </div>
                        </div>

                        {/* Fertilizer */}
                        <div>
                           <div className="flex justify-between items-center mb-2">
                              <div className="flex items-center gap-2 text-gray-600"><Leaf size={16} /> <span className="text-sm font-semibold">Inventario Agroquímicos</span></div>
                              <span className="text-[#367c2b] font-bold text-sm">{Math.floor(fertilizer)}%</span>
                           </div>
                           <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${fertilizer}%` }}></div>
                           </div>
                        </div>
                      </div>
                   </div>

                   {/* Outputs */}
                   <div className="flex-1 flex flex-col gap-6">
                      
                      <div className="flex gap-4">
                         {/* Base */}
                         <div className="flex-1 bg-white border border-gray-300 rounded-xl p-6 shadow-sm opacity-80">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Estrategia Tradicional</p>
                            <h3 className="text-xl font-bold text-gray-800 mb-1">Plan Fijo</h3>
                            <p className="text-gray-500 text-sm mb-4">Manejo manual sin IA</p>
                            <div className="text-3xl font-black text-gray-700 mb-1">USD ${baseUsd.toLocaleString()}</div>
                            <div className="text-sm text-gray-500 font-semibold">Fiabilidad {baseConfidence}%</div>
                         </div>
                         
                         {/* Alt */}
                         <div className="flex-1 bg-[#f0f8ef] border-2 border-[#367c2b] rounded-xl p-6 shadow-md relative overflow-hidden">
                            <p className="text-xs font-bold text-[#367c2b] uppercase tracking-widest mb-2 relative z-10">Decisión Autónoma IA</p>
                            <h3 className="text-xl font-bold text-gray-800 mb-1 relative z-10">Plan Adaptativo</h3>
                            <p className="text-gray-600 text-sm mb-4 relative z-10">Optimizado en vivo</p>
                            <div className="text-3xl font-black text-[#367c2b] mb-1 relative z-10">USD ${altUsd.toLocaleString()}</div>
                            <div className="text-sm text-[#367c2b] font-semibold flex items-center gap-1 relative z-10">
                               <Check size={14} /> Fiabilidad Superior: {altConfidence}%
                            </div>
                         </div>
                      </div>

                      {/* Reaction */}
                      <div className="bg-[#1a1a1a] text-white border border-gray-800 rounded-xl p-6 shadow-lg relative overflow-hidden">
                         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ffde00] to-transparent opacity-50"></div>
                         <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                           <Sprout size={16} className="text-[#ffde00]" /> IA: Centro de Mando
                         </p>
                         <div className="text-[#ffde00] text-sm leading-relaxed font-mono">
                            {aiReaction}
                         </div>
                      </div>

                   </div>
                </div>
             </div>
          )}
        </div>

        {/* Right Sidebar - Field Advisor (AI) - Only visible on Map tab for dispatching */}
        {activeTab === "map" && (
          <div className="w-96 bg-[#1a1a1a] flex flex-col z-10 shadow-[-10px_0_20px_rgba(0,0,0,0.1)] overflow-hidden text-white border-l-4 border-[#ffde00]">
             <div className="p-4 bg-[#222] border-b border-[#333] flex items-center gap-2">
                <Sprout className="text-[#ffde00]" size={24} />
                <h2 className="text-lg font-black uppercase tracking-wider text-[#ffde00]">Field Advisor</h2>
             </div>
             
             <div className="p-4 flex-1 overflow-y-auto">
                <p className="text-sm text-gray-400 mb-6">
                  Evaluación macroscópica de riesgos y optimización de misiones generada por IA.
                </p>

                <h3 className="text-xs uppercase font-bold text-gray-500 mb-3 tracking-wider">Alertas Pendientes ({alertPool.length})</h3>
                
                <div className="flex flex-col gap-3">
                  {alertPool.map((alert) => (
                    <div 
                      key={alert.id}
                      onClick={() => setSelectedAlertId(alert.id)}
                      className={`p-3 rounded border cursor-pointer transition-colors ${
                        selectedAlertId === alert.id ? 'bg-[#367c2b] border-[#439635]' : 'bg-[#2a2a2a] border-[#444] hover:border-gray-400'
                      }`}
                    >
                      <div className="font-bold text-sm mb-1">{alert.title}</div>
                      <div className="text-xs text-gray-300 line-clamp-2">{alert.description}</div>
                    </div>
                  ))}
                </div>

                {selectedAlertId && (
                  <div className="mt-6 bg-[#222] p-4 rounded-lg border border-[#444] animate-in fade-in slide-in-from-bottom-4">
                     <h3 className="text-xs uppercase font-bold text-gray-500 mb-3 tracking-wider">Impacto de la Misión</h3>
                     
                     {(() => {
                        const rec = alertPool.find(a => a.id === selectedAlertId);
                        if (!rec) return null;
                        return (
                          <>
                            <div className="space-y-2 mb-4">
                              {rec.impact.yieldProtectionIncrease && (
                                <div className="flex justify-between items-center bg-[#111] px-3 py-2 rounded">
                                  <span className="text-xs text-gray-400">Protección de Cosecha</span>
                                  <span className="text-sm font-bold text-green-400">+{rec.impact.yieldProtectionIncrease}%</span>
                                </div>
                              )}
                              {rec.impact.fuelSavingsPercent && (
                                <div className="flex justify-between items-center bg-[#111] px-3 py-2 rounded">
                                  <span className="text-xs text-gray-400">Ahorro Combustible</span>
                                  <span className="text-sm font-bold text-green-400">{rec.impact.fuelSavingsPercent}%</span>
                                </div>
                              )}
                              {rec.impact.waterSavingsPercent && (
                                <div className="flex justify-between items-center bg-[#111] px-3 py-2 rounded">
                                  <span className="text-xs text-gray-400">Ahorro de Agua</span>
                                  <span className="text-sm font-bold text-blue-400">{rec.impact.waterSavingsPercent}%</span>
                                </div>
                              )}
                            </div>
                            
                            <button 
                              onClick={() => handleDispatchAlert(rec.id)}
                              className="w-full py-3 bg-[#ffde00] hover:bg-[#e5c700] text-black font-black uppercase text-xs rounded transition-colors flex items-center justify-center gap-2"
                            >
                              <Zap size={16} /> Despachar al Tractor
                            </button>
                          </>
                        );
                     })()}
                  </div>
                )}
             </div>
          </div>
        )}

      </div>
    </div>
  );
}
