// import type { ChangeEvent } from 'react';

// import type { Clinic } from '../lib/operationsStore';

// interface ClinicSelectorProps {
//   clinics: Clinic[];
//   selectedClinicId: string;
//   onSelect: (clinicId: string) => Promise<void> | void;
//   loading?: boolean;
//   disabled?: boolean;
// }

// export function ClinicSelector({
//   clinics,
//   selectedClinicId,
//   onSelect,
//   loading = false,
//   disabled = false,
// }: ClinicSelectorProps) {
//   const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
//     const nextClinicId = event.target.value;
//     const result = onSelect(nextClinicId);
//     if (result && typeof (result as Promise<unknown>).catch === 'function') {
//       (result as Promise<unknown>).catch(() => {
//         /* errors surface through consuming store */
//       });
//     }
//   };

//   return (
//     <div className="clinic-selector" aria-live="polite">
//       <label className="form-field">
//         <span>Clinic</span>
//         <select
//           className="input-select"
//           value={selectedClinicId}
//           onChange={handleChange}
//           disabled={disabled || clinics.length === 0}
//           aria-busy={loading}
//         >
//           {clinics.length === 0 ? (
//             <option value="" disabled>
//               {loading ? 'Loading clinics…' : 'No clinics available'}
//             </option>
//           ) : (
//             clinics.map((clinic) => (
//               <option key={clinic.id} value={clinic.id}>
//                 {clinic.name}
//               </option>
//             ))
//           )}
//         </select>
//       </label>
//       {loading && (
//         <p className="form-hint" role="status">
//           Loading clinics…
//         </p>
//       )}
//     </div>
//   );
// }

// export default ClinicSelector;


// src/components/ClinicSelector.tsx
import type { Clinic } from "../lib/operationsStore";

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

  return (
    <div className="form-field">
      <label className="form-field__label">
        <span>Clinic</span>
        <select
          className="form-field__control"
          value={selectedClinicId ?? ""}
          onChange={(event) => onSelect(event.target.value)}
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
                  key={clinic.id ?? clinic.code}
                  value={clinic.id ?? clinic.code}
                >
                  {clinic.name}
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
