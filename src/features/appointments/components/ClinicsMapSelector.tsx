import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import type { LatLngTuple } from "leaflet";


import { CLINIC_COORDS, normalizeClinicCode } from "../../../lib/clinicCoords";

import "leaflet/dist/leaflet.css";

/* -------------------------------------------
   TYPE DEFINITIONS
--------------------------------------------*/
interface RawClinic {
  code: string;
  name: string;
  lat: number;
  lng: number;
}

interface Props {
  clinics: RawClinic[];
  selectedClinicId?: string;
  onClinicSelect: (clinicCode: string, coords: { lat: number; lng: number }) => void;
}


/* -------------------------------------------
    Marker Icons
--------------------------------------------*/
const defaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [28, 42],
  iconAnchor: [14, 42],
});

const highlightedIcon = L.icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-violet.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [32, 48],
  iconAnchor: [16, 48],
});

/* -------------------------------------------
   MAP REGISTER
--------------------------------------------*/
function MapRegister() {
  const map = useMap();
  useEffect(() => {
    window.__wwMap = map;
  }, [map]);
  return null;
}

/* -------------------------------------------
   Auto Zoom Component
--------------------------------------------*/
function ZoomToClinic({ coords }: { coords: LatLngTuple }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(coords, 13, { duration: 0.8 });
  }, [coords]);
  return null;
}

/* -------------------------------------------
   MAIN COMPONENT
--------------------------------------------*/
export default function ClinicsMapSelector({
  clinics,
  selectedClinicId,
  onClinicSelect,
}: Props) {
  const PLACEHOLDER_LOCATION: LatLngTuple = [43.4689, -79.699]; // default center

  const selected = selectedClinicId ?? "";
  const [hover, setHover] = useState<string | null>(null);

  const selectedClinic = clinics.find((c) => c.code === selected);

  /* -------------------------------------------
     Register global flyToClinic
  --------------------------------------------*/
  useEffect(() => {
    window.flyToClinic = (rawId: string) => {
      const normalized = normalizeClinicCode(rawId);
      if (!normalized) return;

      const clinic = clinics.find((c) => c.code === normalized);
      if (!clinic || !window.__wwMap) return;

      window.__wwMap.flyTo([clinic.lat, clinic.lng], 13, {
        duration: 0.8,
      });
    };
  }, [clinics]);

  return (
    <div className="map-wrapper w-full rounded-2xl overflow-hidden relative">
      <div className="relative" style={{ height: 420 }}>
        <MapContainer
          center={PLACEHOLDER_LOCATION}
          zoom={11}
          style={{ height: "100%", width: "100%" }}
        >
          <MapRegister />
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {selectedClinic && (
            <ZoomToClinic coords={[selectedClinic.lat, selectedClinic.lng]} />
          )}

          {clinics.map((c) => (
            <Marker
              key={c.code}
              position={[c.lat, c.lng]}
              icon={selected === c.code ? highlightedIcon : defaultIcon}
              eventHandlers={{
                click: () => {
                  onClinicSelect(c.code, { lat: c.lat, lng: c.lng });
                  window.flyToClinic?.(c.code);
                },
                mouseover: () => setHover(c.code),
                mouseout: () => setHover(null),
              }}
            >
              <Popup>{c.name}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
