import type { ChangeEvent } from 'react';

import type { Clinic } from '../lib/operationsStore';

interface ClinicSelectorProps {
  clinics: Clinic[];
  selectedClinicId: string;
  onSelect: (clinicId: string) => Promise<void> | void;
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
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextClinicId = event.target.value;
    const result = onSelect(nextClinicId);
    if (result && typeof (result as Promise<unknown>).catch === 'function') {
      (result as Promise<unknown>).catch(() => {
        /* errors surface through consuming store */
      });
    }
  };

  return (
    <div className="clinic-selector" aria-live="polite">
      <label className="form-field">
        <span>Clinic</span>
        <select
          className="input-select"
          value={selectedClinicId}
          onChange={handleChange}
          disabled={disabled || clinics.length === 0}
          aria-busy={loading}
        >
          {clinics.length === 0 ? (
            <option value="" disabled>
              {loading ? 'Loading clinics…' : 'No clinics available'}
            </option>
          ) : (
            clinics.map((clinic) => (
              <option key={clinic.id} value={clinic.id}>
                {clinic.name}
              </option>
            ))
          )}
        </select>
      </label>
      {loading && (
        <p className="form-hint" role="status">
          Loading clinics…
        </p>
      )}
    </div>
  );
}

export default ClinicSelector;
