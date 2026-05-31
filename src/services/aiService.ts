import { AiRecommendation, FieldZone, TractorState } from "../types";

// Keep track of shown alerts to cycle through them
let alertIndex = 0;


// Array of modern AI alerts based on Hackathon MVP
export const alertPool: AiRecommendation[] = [
  {
    id: "rec-001",
    title: "Alerta de Riesgo: Exceso de Humedad",
    description: "La Zona B2 tiene 80% de humedad. Se detecta riesgo de compactación del suelo. Reducir velocidad y ajustar presión de aspersión.",
    actionShorthand: "Reducir vel. 50% y ajustar aspersión",
    impact: {
      fuelSavingsPercent: 12,
      yieldProtectionIncrease: 15,
    },
    suggestedStateChanges: {
      speed: 50,
    },
    targetZones: ["B2"],
  },
  {
    id: "rec-002",
    title: "Optimización de Recurso Hídrico",
    description: "El nivel de agua actual (40%) es insuficiente para la ruta planeada. Sugiero omitir la Zona D1 (baja prioridad) temporalmente para asegurar la cobertura en la Zona C3.",
    actionShorthand: "Omitir D1 temporalmente",
    impact: {
      waterSavingsPercent: 15,
      timeSavingsMinutes: 20
    },
    suggestedStateChanges: {
       // Changing current zone just for visual effect on acceptance
       currentZoneId: "C3"
    },
    targetZones: ["D1"]
  },
  {
    id: "rec-003",
    title: "Ventana Climática: Lluvia Inminente",
    description: "Sistema meteorológico indica lluvia en 45 mins. Aumentar velocidad operativa al 90% para proteger el valor de la cosecha en la zona actual.",
    actionShorthand: "Aumentar vel. a 90%",
    impact: {
      yieldProtectionIncrease: 25,
      timeSavingsMinutes: 40
    },
    suggestedStateChanges: {
      speed: 90
    },
    targetZones: ["A1"]
  }
];

export async function getAiRecommendation(
  state: TractorState,
  zones: FieldZone[]
): Promise<AiRecommendation | null> {
  // Return the next alert in the sequence
  const recommendation = alertPool[alertIndex];
  
  // Advance index for next time (loop around)
  alertIndex = (alertIndex + 1) % alertPool.length;

  return recommendation;
}

export async function getAiRecommendationById(id: string): Promise<AiRecommendation | null> {
  return alertPool.find(a => a.id === id) || null;
}
