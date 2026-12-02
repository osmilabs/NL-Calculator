import type { CalculatorInput, VehicleType } from "@/lib/types";

/** Body shape, used to pick the generic silhouette shown on the vehicle card. */
export type BodyType = "hatch" | "sedan" | "suv" | "large-suv" | "ute";

export type VehiclePreset = {
  id: string;
  name: string;
  trim: string;
  spec: string;
  type: VehicleType;
  body: BodyType;
  /** Indicative drive-away price in AUD. Review alongside the calculator assumptions. */
  price: number;
  /** Paint colour for the card's silhouette. */
  accent: string;
};

export const VEHICLES: VehiclePreset[] = [
  { id: "tesla-model-y", name: "Tesla Model Y", trim: "RWD", spec: "455 km range", type: "ev", body: "suv", price: 65400, accent: "#dc2626" },
  { id: "byd-atto-3", name: "BYD Atto 3", trim: "Extended", spec: "420 km range", type: "ev", body: "suv", price: 44999, accent: "#0ea5e9" },
  { id: "toyota-rav4", name: "Toyota RAV4", trim: "Hybrid GXL", spec: "4.8 L per 100km", type: "non-ev", body: "suv", price: 48990, accent: "#4a7470" },
  { id: "ford-ranger", name: "Ford Ranger", trim: "XLT 4x4", spec: "7.6 L per 100km", type: "non-ev", body: "ute", price: 67990, accent: "#1f2937" },
  { id: "kia-ev5", name: "Kia EV5", trim: "Air Std", spec: "400 km range", type: "ev", body: "suv", price: 56770, accent: "#84cc16" },
  { id: "toyota-hilux", name: "Toyota HiLux", trim: "SR5", spec: "8.0 L per 100km", type: "non-ev", body: "ute", price: 62500, accent: "#dc2626" },
];

export const DEFAULT_VEHICLE = VEHICLES[0];

/** Where the calculator and the provider comparison start. */
export const DEFAULT_INPUT: CalculatorInput = {
  salary: 120000,
  carPrice: DEFAULT_VEHICLE.price,
  leaseTermMonths: 48,
  kilometresPerYear: 15000,
  vehicleType: DEFAULT_VEHICLE.type,
};
