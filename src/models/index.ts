export type Status =
  "Available" | "Occupied" | "Reserved" | "Upcoming vacancy" | "Unconfirmed";
export interface User {
  id: string;
  name: string;
  role: "tenant" | "landlord" | "caretaker" | "agent" | "administrator";
}
export interface Landlord {
  id: string;
  name: string;
  contact?: string;
}
export interface Building {
  id: string;
  name: string;
  neighbourhood: string;
  landlordId: string;
}
export interface AvailabilityRecord {
  status: Status;
  confirmedAt: string;
  availableFrom: string;
  verified: boolean;
  responsibleId: string;
  history: { status: Status; at: string }[];
}
export interface PropertyMedia {
  id: string;
  url: string;
  alt: string;
  type: "image" | "video" | "360";
  attribution: string;
}
export type Amenity =
  "Parking" | "Water" | "Internet" | "Security" | "Furnished" | "Pet-friendly";
export interface RentalUnit {
  slug?: string;
  publication?: {
    status: "draft" | "published" | "deleted";
    isSample: boolean;
    contentVerified: boolean;
    updatedAt: string;
    seo?: {
      title?: string;
      description?: string;
      socialImage?: string;
      noindex?: boolean;
    };
  };
  id: string;
  buildingId: string;
  title: string;
  neighbourhood: string;
  coordinates: [number, number];
  rent: number;
  deposit: number;
  beds: number;
  baths: number;
  area: number;
  type: string;
  amenities: Amenity[];
  description: string;
  availability: AvailabilityRecord;
  media: PropertyMedia[];
}
export interface Listing {
  id: string;
  unitId: string;
  published: boolean;
}
export interface Neighbourhood {
  name: string;
  coordinates: [number, number];
  approximate: boolean;
  description: string;
}
export interface ViewingAppointment {
  id: string;
  unitId: string;
  name: string;
  date: string;
  status: "Requested" | "Confirmed" | "Cancelled";
}
export interface SavedProperty {
  unitId: string;
  savedAt: string;
}
export interface VerificationRecord {
  id: string;
  unitId: string;
  status: "Pending" | "Approved" | "Rejected";
}
export interface Notification {
  id: string;
  message: string;
  read: boolean;
}
export interface AuditLog {
  id: string;
  action: string;
  at: string;
}
export interface SavedSearch {
  id: string;
  name: string;
  query: string;
}
