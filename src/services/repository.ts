import { buildings as seedBuildings } from "../data/seed";
import { initialUnits as seedUnits } from "../data/inventory";
import type { RentalUnit, Building } from "../models";
export interface PropertyRepository {
  listUnits(): Promise<RentalUnit[]>;
  saveUnit(unit: RentalUnit): Promise<void>;
  listBuildings(): Promise<Building[]>;
}
// Replace this adapter with Supabase queries; UI depends on the contract, not Supabase.
export class LocalPropertyRepository implements PropertyRepository {
  async listUnits() {
    try {
      return (
        JSON.parse(localStorage.getItem("vashaspace-data") || "null")?.state
          ?.units || seedUnits
      );
    } catch {
      return seedUnits;
    }
  }
  async saveUnit(unit: RentalUnit) {
    const { useStore } = await import("../state/store");
    useStore.getState().updateUnit(unit);
  }
  async listBuildings() {
    return seedBuildings;
  }
}
export const repository: PropertyRepository = new LocalPropertyRepository();
export interface FutureServices {
  auth: "Supabase Auth";
  database: "PostgreSQL / PostGIS";
  realtime: "Supabase Realtime";
  media: "Supabase Storage";
  payments: "Server-side M-Pesa Daraja";
}
