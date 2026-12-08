import type { Clinic } from "../lib/operationsStore";
import { CLINIC_COORDS, normalizeClinicCode } from "../lib/clinicCoords";

declare global {
  interface Window {
    __wwMap?: any;
    __wwMarkers?: Record<string, any>;
    flyToClinic?: (clinicId: string) => void;
  }
}

// ---- Central helper that any page can call ----
export function flyToClinic(clinicId: string) {
  const normalized = normalizeClinicCode(clinicId);
  if (!normalized) return;

  const coords = CLINIC_COORDS[normalized];
  const map = window.__wwMap;

  if (!coords || !map) return;

  map.flyTo([coords.lat, coords.lng], 13, {
    animate: true,
    duration: 1.2,
    easeLinearity: 0.25,
  });

  // Optional highlight of markers if __wwMarkers is set
  if (window.__wwMarkers) {
    Object.entries(window.__wwMarkers).forEach(([id, marker]) => {
      if (!marker || !marker._icon) return;

      if (id === normalized) {
        marker._icon.classList.add("clinic-marker-active");
        marker._icon.style.animation = "bounce-marker 0.6s ease";
      } else {
        marker._icon.classList.remove("clinic-marker-active");
        marker._icon.style.animation = "";
      }
    });
  }

  const banner = document.getElementById("selected-clinic-banner");
  if (banner) {
    banner.innerText = `Selected clinic: ${
      CLINIC_COORDS[normalized].displayName
    }`;
    banner.style.opacity = "1";
  }
}

// expose to global (for any page)
if (typeof window !== "undefined") {
  window.flyToClinic = flyToClinic;
}

interface ClinicSelectorProps {
  clinics: Clinic[];
  selectedClinicId: string;
  onSelect: (clinicId: string) => void | Promise<void>;
  loading?: boolean;
  disabled?: boolean;
}

export function ClinicSelector({
  clinics,
  selectedClinicId,
  onSelect,
  loading = false,
  disabled = false,
}: ClinicSelectorProps) {
  const isDisabled = disabled || loading || clinics.length === 0;

  const handleSelect = (rawId: string) => {
    // normalize so both dropdown + map use the same ID
    const normalized = normalizeClinicCode(rawId) ?? rawId;
    onSelect(normalized);
    flyToClinic(normalized);
  };

  return (
    <div className="form-field">
      <label className="form-field__label">
        <span>Clinic</span>
        <select
          className="form-field__control"
          value={selectedClinicId ?? ""}
          onChange={(e) => handleSelect(e.target.value)}
          disabled={isDisabled}
        >
          {clinics.length === 0 && (
            <option value="" disabled>
              {loading ? "Loading clinics…" : "No clinics available"}
            </option>
          )}

          {clinics.length > 0 && (
            <>
              {!selectedClinicId && (
                <option value="" disabled>
                  Select a clinic…
                </option>
              )}

              {clinics.map((clinic) => (
                <option
                  // value can be either backend code or name;
                  // normalizeClinicCode will translate it on select
                  key={clinic.id ?? clinic.code}
                  value={clinic.code ?? clinic.name}
                >
                  {clinic.name ??
                    CLINIC_COORDS[clinic.code as keyof typeof CLINIC_COORDS]
                      ?.displayName ??
                    clinic.code}
                </option>
              ))}
            </>
          )}
        </select>
      </label>
    </div>
  );
}

export default ClinicSelector;
