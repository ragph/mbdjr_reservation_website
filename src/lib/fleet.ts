import type { Equipment, EquipmentCategory } from "@/types/booking";

/**
 * Fleet data — seeded verbatim from reference/prototype.html (8 units).
 * Rates are indicative PHP daily rates and are meant to be edited here.
 * NOTE: Compactors reuse the "roller" SVG mark, matching the prototype.
 */
export const FLEET: Equipment[] = [
  {
    id: "ex320",
    name: "CAT 320 Hydraulic Excavator",
    maker: "Caterpillar",
    category: "Excavators",
    class: "Standard",
    ratePerDay: 18000,
    availability: "Available",
    specs: ["20 t op. weight", "121 kW", "1.2 m³ bucket"],
    svg: "excavator",
  },
  {
    id: "wa320",
    name: "Komatsu WA320 Wheel Loader",
    maker: "Komatsu",
    category: "Loaders",
    class: "Standard",
    ratePerDay: 15000,
    availability: "Available",
    specs: ["2.8 m³ bucket", "127 kW", "14.6 t"],
    svg: "loader",
  },
  {
    id: "dt10",
    name: "Isuzu 10-Wheeler Dump Truck",
    maker: "Isuzu",
    category: "Dump Trucks",
    class: "Heavy",
    ratePerDay: 9500,
    availability: "Available",
    specs: ["12 m³ bed", "15 t payload", "Euro 4"],
    svg: "dumptruck",
  },
  {
    id: "d6",
    name: "CAT D6 Bulldozer",
    maker: "Caterpillar",
    category: "Dozers",
    class: "Heavy",
    ratePerDay: 22000,
    availability: "Limited",
    specs: ["20 t", "158 kW", "SU blade"],
    svg: "dozer",
  },
  {
    id: "rt25",
    name: "Tadano 25T Rough-Terrain Crane",
    maker: "Tadano",
    category: "Cranes",
    class: "Heavy",
    ratePerDay: 28000,
    availability: "Limited",
    specs: ["25 t lift", "30.5 m boom", "4×4×4"],
    svg: "crane",
  },
  {
    id: "jcb3cx",
    name: "JCB 3CX Backhoe Loader",
    maker: "JCB",
    category: "Backhoes",
    class: "Compact",
    ratePerDay: 11000,
    availability: "Available",
    specs: ["1.0 m³ loader", "8 t", "4-in-1 bucket"],
    svg: "backhoe",
  },
  {
    id: "sv540",
    name: "Sakai SV540 Vibratory Roller",
    maker: "Sakai",
    category: "Compactors",
    class: "Standard",
    ratePerDay: 8500,
    availability: "Available",
    specs: ["10 t drum", "Soil compaction", "Smooth drum"],
    svg: "roller",
  },
  {
    id: "mx6",
    name: "Transit Concrete Mixer 6m³",
    maker: "Isuzu",
    category: "Mixers",
    class: "Standard",
    ratePerDay: 12000,
    availability: "Available",
    specs: ["6 m³ drum", "Self-loading", "Rear discharge"],
    svg: "mixer",
  },
];

/** Distinct categories in fleet order (for tabs + the search dropdown). */
export const CATEGORIES: EquipmentCategory[] = [
  ...new Set(FLEET.map((f) => f.category)),
];

/** Label used for the "no filter" tab / option. */
export const ALL_CATEGORIES = "All Equipment" as const;

export type CategoryFilter = typeof ALL_CATEGORIES | EquipmentCategory;

export function getEquipmentById(id: string): Equipment | undefined {
  return FLEET.find((f) => f.id === id);
}

export function filterFleet(category: CategoryFilter): Equipment[] {
  return category === ALL_CATEGORIES
    ? FLEET
    : FLEET.filter((f) => f.category === category);
}
