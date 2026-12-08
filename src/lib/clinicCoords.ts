export type ClinicCode =
  | "BMC"
  | "HH"
  | "MUC"
  | "OTMH"
  | "OWC"
  | "QMP"
  | "TMC";

export const CLINIC_COORDS: Record<
  ClinicCode,
  { lat: number; lng: number; displayName: string }
> = {
  BMC: {
    lat: 43.3253,
    lng: -79.799,
    displayName: "Burlington Medical Centre",
  },
  HH: {
    lat: 43.2557,
    lng: -79.8711,
    displayName: "Hamilton Health",
  },
  MUC: {
    lat: 43.589,
    lng: -79.6441,
    displayName: "Mississauga Urgent Care",
  },
  OTMH: {
    lat: 43.4737,
    lng: -79.7006,
    displayName: "Oakville Trafalgar Memorial Hospital",
  },
  OWC: {
    lat: 43.4503,
    lng: -79.682,
    displayName: "Oakville Walk-In Clinic",
  },
  QMP: {
    lat: 43.233,
    lng: -79.889,
    displayName: "Queenston Medical Plaza",
  },
  TMC: {
    lat: 43.378,
    lng: -79.787,
    displayName: "Toronto Medical Centre",
  },
};

// Normalize backend code/name into canonical code
export function normalizeClinicCode(raw: string | null | undefined): ClinicCode | null {
  if (!raw) return null;
  const trimmed = raw.trim();

  // 1. Already canonical?
  if (trimmed in CLINIC_COORDS) {
    return trimmed as ClinicCode;
  }

  // 2. Match by displayName case-insensitive
  const lower = trimmed.toLowerCase();
  const entry = Object.entries(CLINIC_COORDS).find(
    ([, v]) => v.displayName.toLowerCase() === lower
  );

  return entry ? (entry[0] as ClinicCode) : null;
}
