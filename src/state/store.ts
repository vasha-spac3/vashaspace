import { create } from "zustand";
import { persist } from "zustand/middleware";
import { buildings } from "../data/seed";
import { initialUnits as seedUnits } from "../data/inventory";
import type {
  RentalUnit,
  Building,
  ViewingAppointment,
  AuditLog,
  SavedSearch,
} from "../models";
interface Store {
  units: RentalUnit[];
  buildings: Building[];
  saved: string[];
  viewed: string[];
  appointments: ViewingAppointment[];
  searches: SavedSearch[];
  enquiries: { id: string; unitId: string; message: string }[];
  audit: AuditLog[];
  notifications: boolean;
  reconfirmDays: number;
  updateUnit: (unit: RentalUnit) => void;
  addBuilding: (b: Building) => void;
  toggleSave: (id: string) => void;
  view: (id: string) => void;
  book: (v: ViewingAppointment) => void;
  updateAppointment: (id: string, status: ViewingAppointment["status"]) => void;
  saveSearch: (name: string, query: string) => void;
  enquire: (unitId: string, message: string) => void;
  setNotifications: (v: boolean) => void;
  setPolicy: (days: number) => void;
}
export const useStore = create<Store>()(
  persist(
    (set) => ({
      units: seedUnits,
      buildings,
      saved: [],
      viewed: [],
      appointments: [],
      searches: [],
      enquiries: [],
      audit: [],
      notifications: true,
      reconfirmDays: 7,
      updateUnit: (unit) =>
        set((s) => ({
          units: s.units.some((u) => u.id === unit.id)
            ? s.units.map((u) =>
                u.id === unit.id
                  ? {
                      ...unit,
                      availability: {
                        ...unit.availability,
                        history:
                          u.availability.status !== unit.availability.status &&
                          unit.availability.history.length <=
                            u.availability.history.length
                            ? [
                                ...u.availability.history,
                                {
                                  status: u.availability.status,
                                  at: new Date().toISOString(),
                                },
                              ]
                            : unit.availability.history,
                      },
                    }
                  : u,
              )
            : [...s.units, unit],
          audit: [
            {
              id: crypto.randomUUID(),
              action: `Updated ${unit.id}: ${unit.availability.status}`,
              at: new Date().toISOString(),
            },
            ...s.audit,
          ],
        })),
      addBuilding: (b) => set((s) => ({ buildings: [...s.buildings, b] })),
      toggleSave: (id) =>
        set((s) => ({
          saved: s.saved.includes(id)
            ? s.saved.filter((v) => v !== id)
            : [...s.saved, id],
        })),
      view: (id) =>
        set((s) => ({
          viewed: [id, ...s.viewed.filter((v) => v !== id)].slice(0, 20),
        })),
      book: (v) => set((s) => ({ appointments: [...s.appointments, v] })),
      updateAppointment: (id, status) =>
        set((s) => ({
          appointments: s.appointments.map((a) =>
            a.id === id ? { ...a, status } : a,
          ),
        })),
      saveSearch: (name, query) =>
        set((s) => ({
          searches: [...s.searches, { id: crypto.randomUUID(), name, query }],
        })),
      enquire: (unitId, message) =>
        set((s) => ({
          enquiries: [
            ...s.enquiries,
            { id: crypto.randomUUID(), unitId, message },
          ],
        })),
      setNotifications: (notifications) => set({ notifications }),
      setPolicy: (reconfirmDays) => set({ reconfirmDays }),
    }),
    { name: "vashaspace-data", version: 1 },
  ),
);
