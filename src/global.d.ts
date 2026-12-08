import L from "leaflet";

declare global {
  interface Window {
    __wwMap?: L.Map;
    flyToClinic?: (clinicId: string) => void;
  }

  interface WindowEventMap {
    "patient-near-front": CustomEvent<{ ticketId: string; position: number }>;
    "patient-ready": CustomEvent<{ ticketId: string; position: number }>;
  }
}

export {};
