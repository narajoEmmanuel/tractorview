export type ZoneStatus = "pending" | "in-progress" | "completed" | "skipped";

export interface FieldZone {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  humidity: number; // 0 to 100
  cropMaturity: number; // 0 to 100
  yieldRisk: "low" | "medium" | "high";
  status: ZoneStatus;
  priority: number; // 1 (highest) to 5 (lowest)
}

export interface TractorState {
  speed: number;
  fuelLevel: number;
  waterLevel: number;
  currentZoneId: string | null;
  heading: number; // degrees
  isAutonomous: boolean;
  operationMode: "seeding" | "spraying" | "harvesting" | "plowing";
}

export interface AiRecommendation {
  id: string;
  title: string;
  description: string;
  actionShorthand: string;
  impact: {
    fuelSavingsPercent?: number;
    waterSavingsPercent?: number;
    yieldProtectionIncrease?: number;
    timeSavingsMinutes?: number;
  };
  suggestedStateChanges: Partial<TractorState>;
  targetZones?: string[];
}
