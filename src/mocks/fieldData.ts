import { FieldZone, TractorState } from "../types";

export const mockFieldZones: FieldZone[] = [
  {
    id: "A1",
    name: "Zona Norte",
    x: 10,
    y: 10,
    width: 30,
    height: 30,
    humidity: 45,
    cropMaturity: 90,
    yieldRisk: "low",
    status: "completed",
    priority: 3,
  },
  {
    id: "B2",
    name: "Zona Este",
    x: 50,
    y: 10,
    width: 40,
    height: 30,
    humidity: 80,
    cropMaturity: 95,
    yieldRisk: "high",
    status: "pending",
    priority: 1, // High priority due to high humidity/risk
  },
  {
    id: "C3",
    name: "Zona Centro",
    x: 10,
    y: 50,
    width: 40,
    height: 40,
    humidity: 60,
    cropMaturity: 85,
    yieldRisk: "medium",
    status: "pending",
    priority: 2,
  },
  {
    id: "D1",
    name: "Zona Sur",
    x: 60,
    y: 50,
    width: 30,
    height: 40,
    humidity: 30,
    cropMaturity: 70,
    yieldRisk: "low",
    status: "pending",
    priority: 4,
  },
];

export const initialTractorState: TractorState = {
  speed: 80, // km/h (too fast for a tractor, maybe it's percentage of max speed)
  fuelLevel: 65,
  waterLevel: 40,
  currentZoneId: "C3",
  heading: 0,
  isAutonomous: true,
  operationMode: "spraying",
};
