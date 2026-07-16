/**
 * Shared booking + equipment domain types.
 * Kept UI-agnostic so both the client form and the API route reuse them.
 */

export type EquipmentCategory =
  | "Excavators"
  | "Loaders"
  | "Dump Trucks"
  | "Dozers"
  | "Cranes"
  | "Backhoes"
  | "Compactors"
  | "Mixers";

export type EquipmentClass = "Compact" | "Standard" | "Heavy";

export type EquipmentAvailability = "Available" | "Limited";

/** Keys for the inline duotone marks in components/equipment/equipment-svg.tsx */
export type EquipmentSvgKey =
  | "excavator"
  | "loader"
  | "dumptruck"
  | "dozer"
  | "crane"
  | "backhoe"
  | "roller"
  | "mixer";

export interface Equipment {
  id: string;
  name: string;
  maker: string;
  category: EquipmentCategory;
  class: EquipmentClass;
  /** Indicative daily rate in PHP (placeholder — configurable). */
  ratePerDay: number;
  availability: EquipmentAvailability;
  specs: string[];
  svg: EquipmentSvgKey;
}

export const OPERATOR_OPTIONS = [
  "With certified operator",
  "Bare rental (no operator)",
] as const;

export type OperatorOption = (typeof OPERATOR_OPTIONS)[number];

/** JSON payload POSTed to /api/bookings (dates as ISO yyyy-mm-dd strings). */
export interface BookingRequest {
  equipmentId: string;
  pickup: string;
  ret: string;
  operator: OperatorOption;
  name: string;
  company?: string;
  phone: string;
  email: string;
  site: string;
  notes?: string;
}

export interface BookingResponse {
  ok: boolean;
  ref?: string;
  error?: string;
}
