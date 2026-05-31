import Link from "next/link";
import { Tractor, Monitor } from "lucide-react";

export default function Home() {
  return (
    <main className="w-full h-screen bg-[#1a1a1a] flex flex-col items-center justify-center font-sans">
      <div className="bg-[#367c2b] w-full p-8 text-center shadow-xl mb-12">
        <h1 className="text-white text-5xl font-black tracking-widest uppercase mb-2">
          Field Advisor
        </h1>
        <p className="text-[#ffde00] text-xl font-bold">
          Hackathon Demo Portal - Equipo 14
        </p>
      </div>

      <div className="flex gap-10 max-w-4xl w-full px-8">
        {/* Operations Center Card */}
        <Link href="/dashboard" className="flex-1 group relative overflow-hidden rounded-xl bg-white shadow-2xl transition-all hover:scale-105 hover:shadow-[#ffde00]/20 hover:shadow-2xl flex flex-col">
          <div className="h-48 bg-gray-200 flex items-center justify-center border-b border-gray-300">
            <Monitor size={80} className="text-[#367c2b] group-hover:scale-110 transition-transform duration-500" />
          </div>
          <div className="p-8 flex flex-col flex-1">
            <h2 className="text-3xl font-black text-gray-800 mb-4">Operations Center</h2>
            <p className="text-gray-600 text-lg leading-relaxed flex-1">
              Simulador del dashboard gerencial. Monitorea alertas macro, evalúa el impacto financiero de las recomendaciones de IA y despacha misiones al equipo de campo.
            </p>
            <div className="mt-6 flex items-center text-[#367c2b] font-bold text-lg">
              Entrar al Dashboard &rarr;
            </div>
          </div>
        </Link>

        {/* Tractor Vista Card */}
        <Link href="/vistatractor" className="flex-1 group relative overflow-hidden rounded-xl bg-[#333] border border-gray-700 shadow-2xl transition-all hover:scale-105 hover:shadow-[#367c2b]/30 hover:shadow-2xl flex flex-col">
          <div className="h-48 bg-[#222] flex items-center justify-center border-b border-black">
            <Tractor size={80} className="text-[#ffde00] group-hover:scale-110 transition-transform duration-500" />
          </div>
          <div className="p-8 flex flex-col flex-1">
            <h2 className="text-3xl font-black text-white mb-4">Vista Tractor (Cabina)</h2>
            <p className="text-gray-400 text-lg leading-relaxed flex-1">
              Simulador del monitor in-cab. Recibe las rutas proyectadas por IA, visualiza la telemetría en tiempo real y ejecuta ajustes mecánicos guiados.
            </p>
            <div className="mt-6 flex items-center text-[#ffde00] font-bold text-lg">
              Subir al Tractor &rarr;
            </div>
          </div>
        </Link>
      </div>
    </main>
  );
}
