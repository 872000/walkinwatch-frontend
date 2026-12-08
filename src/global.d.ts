import L from "leaflet";

declare global {
  interface Window {
    __wwMap?: L.Map;
    flyToClinic?: (clinicId: string) => void;
  }
}

export {};
