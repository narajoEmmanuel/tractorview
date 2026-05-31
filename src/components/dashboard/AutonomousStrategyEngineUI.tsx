"use client";

import React, { useState, useEffect } from "react";
import { 
  Droplets, Leaf, SprayCan, Fuel, Route, 
  Layers, Tractor, Clock, CheckCircle2, CloudRain,
  Activity, ArrowRight
} from "lucide-react";

export function AutonomousStrategyEngineUI() {
  // Slider States (Percentages 0-100)
  const [rain, setRain] = useState(40);
  const [fuel, setFuel] = useState(70);
  const [machinery, setMachinery] = useState(80);
  const [water, setWater] = useState(65);
  const [fertilizer, setFertilizer] = useState(60);

  // Dynamic Output States
  const [altUsd, setAltUsd] = useState(90600);
  const [altConfidence, setAltConfidence] = useState(90);
  const [aiReaction, setAiReaction] = useState("Condiciones estables: se mantiene la estrategia óptima base.\\nLa IA mantendría la estrategia óptima actual.");

  // Base Original Values
  const baseUsd = 84000;
  const baseConfidence = 92;

  // Recalculate dynamic strategy when sliders move
  useEffect(() => {
    // Math logic for the demo:
    // Rain is bad for harvesting. If rain > 70%, USD drops, Confidence drops, text changes.
    // Low machinery is very bad for USD.
    
    let newUsd = 90600; // Base optimistic alternative
    let newConf = 90;
    let reactionText = "";

    // 1. Analyze Rain
    if (rain > 75) {
      newUsd -= (rain - 75) * 200; // Penalty for rain
      newConf -= Math.floor((rain - 75) / 2);
      reactionText = "Alerta: Alta probabilidad de tormenta. La IA altera la misión, detiene riego y prioriza recolección acelerada en Zonas de alto riesgo.";
    } else if (rain > 40) {
      reactionText = "Condiciones moderadas. La IA ajusta ligeramente las ventanas operativas para evitar humedad en el suelo.";
    } else {
      newUsd += (40 - rain) * 50; // Bonus for good weather
      reactionText = "Clima óptimo. La IA mantendrá la estrategia actual, operando al máximo rendimiento.";
    }

    // 2. Analyze Machinery & Fuel
    if (machinery < 50) {
      newUsd -= (50 - machinery) * 500; // Heavy penalty for missing tractors
      newConf -= Math.floor((50 - machinery) / 1.5);
      reactionText = `Déficit de maquinaria (${machinery}%). La IA recorta misiones de baja prioridad y concentra esfuerzos en las zonas B2 y C3.`;
    }
    
    if (fuel < 30) {
      newUsd -= (30 - fuel) * 100;
      reactionText = `Combustible crítico (${fuel}%). Se han recalibrado las rutas para minimizar consumo.`;
    }

    // 3. Analyze Water & Fertilizer
    if (water < 40 && rain < 20) {
      newUsd -= (40 - water) * 150;
      reactionText = "Déficit hídrico detectado sin pronóstico de lluvia. La IA reduce pulverización y prioriza hidratación vital.";
    }

    setAltUsd(Math.max(40000, Math.floor(newUsd)));
    setAltConfidence(Math.max(10, Math.min(99, newConf)));
    setAiReaction(reactionText);

  }, [rain, fuel, machinery, water, fertilizer]);


  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans overflow-y-auto selection:bg-[#367c2b] selection:text-white">
      
      {/* Fake Grid Background Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{
         backgroundImage: "linear-gradient(#367c2b 1px, transparent 1px), linear-gradient(90deg, #367c2b 1px, transparent 1px)",
         backgroundSize: "40px 40px"
      }}></div>

      {/* --- HEADER --- */}
      <header className="border-b border-[#222] bg-[#0a0a0a]/90 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-8 py-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#367c2b] rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-xl font-mono">M</span>
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-widest text-white">AUTONOMOUS STRATEGY ENGINE</h1>
            <h2 className="text-[#367c2b] text-xs font-mono tracking-widest uppercase">Motor Autónomo - John Deere</h2>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-8 text-[11px] font-mono tracking-widest text-gray-400 uppercase">
          <span className="cursor-pointer hover:text-white transition-colors">01 Operación</span>
          <span className="cursor-pointer hover:text-white transition-colors">02 Simulación</span>
          <span className="cursor-pointer hover:text-white transition-colors">03 Decisiones</span>
          <span className="cursor-pointer hover:text-white transition-colors">04 Inteligencia</span>
          <span className="cursor-pointer text-[#367c2b]">05 Recursos</span>
          <span className="cursor-pointer text-white border-b border-white pb-1">06 Centro Sim.</span>
          <span className="cursor-pointer hover:text-white transition-colors">07 Evolución</span>
        </nav>

        <div className="flex items-center gap-2 border border-[#367c2b] bg-[#367c2b]/10 px-4 py-1.5 rounded-full">
          <div className="w-2 h-2 rounded-full bg-[#367c2b] animate-pulse"></div>
          <span className="text-[#367c2b] text-[10px] font-bold tracking-widest uppercase">Autonomous Mode</span>
        </div>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-7xl mx-auto px-8 py-12 relative z-10">
        
        {/* SECTION 1: Static Grid */}
        <div className="mb-20">
          <p className="text-[#367c2b] text-xs font-mono tracking-widest uppercase mb-4">Adaptación Automática</p>
          <h2 className="text-5xl font-bold mb-6 tracking-tight">La IA ajusta los recursos por sí sola</h2>
          <p className="text-gray-400 max-w-xl text-sm leading-relaxed mb-10">
            Todo sin intervención humana. El motor reasigna recursos en tiempo real según las condiciones.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             {/* Card 1 */}
             <div className="bg-[#111] border border-[#222] rounded-2xl p-6 hover:border-[#367c2b]/50 transition-colors relative group">
                <div className="absolute top-6 right-6"><CheckCircle2 size={16} className="text-[#367c2b]" /></div>
                <div className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-12 group-hover:bg-[#367c2b]/20 transition-colors"><Droplets size={20} className="text-[#367c2b]" /></div>
                <h3 className="font-bold text-lg mb-1">Agua</h3>
                <p className="text-gray-500 text-sm">-8% consumo</p>
             </div>
             {/* Card 2 */}
             <div className="bg-[#111] border border-[#222] rounded-2xl p-6 hover:border-[#367c2b]/50 transition-colors relative group">
                <div className="absolute top-6 right-6"><CheckCircle2 size={16} className="text-[#367c2b]" /></div>
                <div className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-12 group-hover:bg-[#367c2b]/20 transition-colors"><Leaf size={20} className="text-[#367c2b]" /></div>
                <h3 className="font-bold text-lg mb-1">Fertilizante</h3>
                <p className="text-gray-500 text-sm">Dosis optimizada</p>
             </div>
             {/* Card 3 */}
             <div className="bg-[#111] border border-[#222] rounded-2xl p-6 hover:border-[#367c2b]/50 transition-colors relative group">
                <div className="absolute top-6 right-6"><CheckCircle2 size={16} className="text-[#367c2b]" /></div>
                <div className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-12 group-hover:bg-[#367c2b]/20 transition-colors"><SprayCan size={20} className="text-[#367c2b]" /></div>
                <h3 className="font-bold text-lg mb-1">Pulverización</h3>
                <p className="text-gray-500 text-sm">Aplicación selectiva</p>
             </div>
             {/* Card 4 */}
             <div className="bg-[#111] border border-[#222] rounded-2xl p-6 hover:border-[#367c2b]/50 transition-colors relative group">
                <div className="absolute top-6 right-6"><CheckCircle2 size={16} className="text-[#367c2b]" /></div>
                <div className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-12 group-hover:bg-[#367c2b]/20 transition-colors"><Fuel size={20} className="text-[#367c2b]" /></div>
                <h3 className="font-bold text-lg mb-1">Combustible</h3>
                <p className="text-gray-500 text-sm">-12% gasto</p>
             </div>
             {/* Card 5 */}
             <div className="bg-[#111] border border-[#222] rounded-2xl p-6 hover:border-[#367c2b]/50 transition-colors relative group">
                <div className="absolute top-6 right-6"><CheckCircle2 size={16} className="text-[#367c2b]" /></div>
                <div className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-12 group-hover:bg-[#367c2b]/20 transition-colors"><Route size={20} className="text-[#367c2b]" /></div>
                <h3 className="font-bold text-lg mb-1">Ruta</h3>
                <p className="text-gray-500 text-sm">Recalculada</p>
             </div>
             {/* Card 6 */}
             <div className="bg-[#111] border border-[#222] rounded-2xl p-6 hover:border-[#367c2b]/50 transition-colors relative group">
                <div className="absolute top-6 right-6"><CheckCircle2 size={16} className="text-[#367c2b]" /></div>
                <div className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-12 group-hover:bg-[#367c2b]/20 transition-colors"><Layers size={20} className="text-[#367c2b]" /></div>
                <h3 className="font-bold text-lg mb-1">Prioridad de zonas</h3>
                <p className="text-gray-500 text-sm">B2 • C3 primero</p>
             </div>
             {/* Card 7 */}
             <div className="bg-[#111] border border-[#222] rounded-2xl p-6 hover:border-[#367c2b]/50 transition-colors relative group">
                <div className="absolute top-6 right-6"><CheckCircle2 size={16} className="text-[#367c2b]" /></div>
                <div className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-12 group-hover:bg-[#367c2b]/20 transition-colors"><Tractor size={20} className="text-[#367c2b]" /></div>
                <h3 className="font-bold text-lg mb-1">Asignación maquinaria</h3>
                <p className="text-gray-500 text-sm">3 equipos</p>
             </div>
             {/* Card 8 */}
             <div className="bg-[#111] border border-[#222] rounded-2xl p-6 hover:border-[#367c2b]/50 transition-colors relative group">
                <div className="absolute top-6 right-6"><CheckCircle2 size={16} className="text-[#367c2b]" /></div>
                <div className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-12 group-hover:bg-[#367c2b]/20 transition-colors"><Clock size={20} className="text-[#367c2b]" /></div>
                <h3 className="font-bold text-lg mb-1">Ventanas operativas</h3>
                <p className="text-gray-500 text-sm">Ajustadas a clima</p>
             </div>
          </div>
        </div>

        {/* SECTION 2: Interactive Simulation Center */}
        <div>
          <p className="text-[#367c2b] text-xs font-mono tracking-widest uppercase mb-4">Centro de Simulación Estratégica</p>
          <h2 className="text-5xl font-bold mb-6 tracking-tight">Centro de Simulación Estratégica</h2>
          <p className="text-gray-400 max-w-xl text-sm leading-relaxed mb-12">
            Explora cómo habría reaccionado la IA bajo diferentes condiciones, arrastrando los controles en tiempo real.
          </p>

          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left: Sliders Panel */}
            <div className="flex-1 bg-[#111] border border-[#222] rounded-3xl p-8">
               <h3 className="font-bold text-lg mb-8">Modifica las condiciones</h3>

               <div className="space-y-8">
                 {/* Rain Slider */}
                 <div>
                    <div className="flex justify-between items-center mb-3">
                       <div className="flex items-center gap-2 text-gray-300"><CloudRain size={16} /> <span className="text-sm">Lluvia</span></div>
                       <span className="text-[#367c2b] font-mono text-sm">{rain}%</span>
                    </div>
                    <div className="relative h-2 bg-[#222] rounded-full overflow-hidden flex items-center">
                       <input type="range" min="0" max="100" value={rain} onChange={(e) => setRain(Number(e.target.value))} 
                              className="absolute w-full h-full opacity-0 cursor-pointer z-10" />
                       <div className="h-full bg-[#367c2b] pointer-events-none" style={{ width: `${rain}%` }}></div>
                    </div>
                 </div>

                 {/* Fuel Slider */}
                 <div>
                    <div className="flex justify-between items-center mb-3">
                       <div className="flex items-center gap-2 text-gray-300"><Fuel size={16} /> <span className="text-sm">Combustible disponible</span></div>
                       <span className="text-[#367c2b] font-mono text-sm">{fuel}%</span>
                    </div>
                    <div className="relative h-2 bg-[#222] rounded-full overflow-hidden flex items-center">
                       <input type="range" min="0" max="100" value={fuel} onChange={(e) => setFuel(Number(e.target.value))} 
                              className="absolute w-full h-full opacity-0 cursor-pointer z-10" />
                       <div className="h-full bg-[#367c2b] pointer-events-none" style={{ width: `${fuel}%` }}></div>
                    </div>
                 </div>

                 {/* Machinery Slider */}
                 <div>
                    <div className="flex justify-between items-center mb-3">
                       <div className="flex items-center gap-2 text-gray-300"><Tractor size={16} /> <span className="text-sm">Maquinaria disponible</span></div>
                       <span className="text-[#367c2b] font-mono text-sm">{machinery}%</span>
                    </div>
                    <div className="relative h-2 bg-[#222] rounded-full overflow-hidden flex items-center">
                       <input type="range" min="0" max="100" value={machinery} onChange={(e) => setMachinery(Number(e.target.value))} 
                              className="absolute w-full h-full opacity-0 cursor-pointer z-10" />
                       <div className="h-full bg-[#367c2b] pointer-events-none" style={{ width: `${machinery}%` }}></div>
                    </div>
                 </div>

                 {/* Water Slider */}
                 <div>
                    <div className="flex justify-between items-center mb-3">
                       <div className="flex items-center gap-2 text-gray-300"><Droplets size={16} /> <span className="text-sm">Disponibilidad de agua</span></div>
                       <span className="text-[#367c2b] font-mono text-sm">{water}%</span>
                    </div>
                    <div className="relative h-2 bg-[#222] rounded-full overflow-hidden flex items-center">
                       <input type="range" min="0" max="100" value={water} onChange={(e) => setWater(Number(e.target.value))} 
                              className="absolute w-full h-full opacity-0 cursor-pointer z-10" />
                       <div className="h-full bg-[#367c2b] pointer-events-none" style={{ width: `${water}%` }}></div>
                    </div>
                 </div>

                 {/* Fertilizer Slider */}
                 <div>
                    <div className="flex justify-between items-center mb-3">
                       <div className="flex items-center gap-2 text-gray-300"><Leaf size={16} /> <span className="text-sm">Disponibilidad de fertilizante</span></div>
                       <span className="text-[#367c2b] font-mono text-sm">{fertilizer}%</span>
                    </div>
                    <div className="relative h-2 bg-[#222] rounded-full overflow-hidden flex items-center">
                       <input type="range" min="0" max="100" value={fertilizer} onChange={(e) => setFertilizer(Number(e.target.value))} 
                              className="absolute w-full h-full opacity-0 cursor-pointer z-10" />
                       <div className="h-full bg-[#367c2b] pointer-events-none" style={{ width: `${fertilizer}%` }}></div>
                    </div>
                 </div>
               </div>
            </div>

            {/* Right: Output Panel */}
            <div className="flex-1 flex flex-col gap-4">
               
               {/* Strategy Comparison Cards */}
               <div className="flex flex-col sm:flex-row gap-4 items-stretch">
                  {/* Original Strategy */}
                  <div className="flex-1 bg-[#111] border border-[#222] rounded-3xl p-8 opacity-70">
                     <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-4">Estrategia Original</p>
                     <h3 className="text-2xl font-bold mb-1">Estrategia A</h3>
                     <p className="text-gray-400 text-sm mb-6">Priorizar B2 y C3</p>
                     
                     <div className="text-4xl font-black text-white mb-2">USD ${baseUsd.toLocaleString()}</div>
                     <div className="text-xs text-gray-500">Confianza {baseConfidence}%</div>
                  </div>

                  <div className="flex items-center justify-center text-gray-600 hidden sm:flex">
                     <ArrowRight size={24} />
                  </div>

                  {/* Alternative AI Strategy */}
                  <div className="flex-1 bg-[#1a2e18] border border-[#367c2b]/40 rounded-3xl p-8 relative overflow-hidden transition-all duration-300">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-[#367c2b]/20 blur-3xl rounded-full translate-x-10 -translate-y-10"></div>
                     <p className="text-[10px] font-mono text-[#367c2b] uppercase tracking-widest mb-4 relative z-10">Estrategia Alternativa</p>
                     <h3 className="text-2xl font-bold mb-1 relative z-10">Estrategia Dinámica</h3>
                     <p className="text-gray-300 text-sm mb-6 relative z-10">Adaptada por IA</p>
                     
                     <div className="text-4xl font-black text-[#4ade80] mb-2 transition-all duration-300 relative z-10">
                        USD ${altUsd.toLocaleString()}
                     </div>
                     <div className="text-xs text-[#367c2b] relative z-10">Confianza {altConfidence}%</div>
                  </div>
               </div>

               {/* AI Reaction Text Box */}
               <div className="bg-[#111] border border-[#222] rounded-3xl p-8 mt-2 h-full">
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-4">Cómo reaccionaría la IA</p>
                  
                  <div className="text-[#4ade80] text-sm leading-relaxed transition-all duration-300">
                     {aiReaction}
                  </div>
               </div>

            </div>

          </div>
        </div>

      </main>
    </div>
  );
}
