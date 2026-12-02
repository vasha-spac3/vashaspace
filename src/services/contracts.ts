import type {
  Amenity,
  AvailabilityRecord,
  PropertyMedia,
  RentalUnit,
  Status,
  User,
  ViewingAppointment,
} from "../models";
import type { Polygon } from "geojson";
export interface GeographicSearch {
  polygon?: Polygon;
  bounds?: [number, number, number, number];
  landmark?: { coordinates: [number, number]; distanceMetres: number };
  rent?: [number, number];
  amenities?: Amenity[];
  status?: Status;
  cursor?: string;
}
export interface UnitService {
  search(
    criteria: GeographicSearch,
  ): Promise<{ units: RentalUnit[]; nextCursor?: string }>;
  confirmAvailability(
    unitId: string,
    record: AvailabilityRecord,
  ): Promise<RentalUnit>;
}
export interface AuthService {
  currentUser(): Promise<User | null>;
  signOut(): Promise<void>;
  subscribe(listener: (user: User | null) => void): () => void;
}
export interface RealtimeService {
  subscribeToUnits(
    ids: string[],
    onChange: (unit: RentalUnit) => void,
  ): () => void;
}
export interface MediaService {
  upload(unitId: string, file: File): Promise<PropertyMedia>;
  remove(mediaId: string): Promise<void>;
}
export interface ViewingService {
  request(
    appointment: Omit<ViewingAppointment, "id" | "status">,
  ): Promise<ViewingAppointment>;
}
// Implement on a trusted backend. Never expose Daraja credentials to Vite.
export interface PaymentService {
  requestCheckout(input: {
    unitId: string;
    amountKsh: number;
    phone: string;
    idempotencyKey: string;
  }): Promise<{ checkoutId: string; status: "Pending" }>;
}
