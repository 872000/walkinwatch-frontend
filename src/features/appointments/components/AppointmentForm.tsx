import { useState } from 'react';
import type { FormEvent } from 'react';

import type { CreateAppointmentPayload } from '../../operations/api';

interface AppointmentFormProps {
  onCreate: (payload: CreateAppointmentPayload) => Promise<void>;
}

interface AppointmentFormState {
  patientId: string;
  providerId: string;
  reasonCode: string;
  startTime: string;
  durationMinutes: number;
  contactInfo: string;
  notes: string;
}

const emptyForm: AppointmentFormState = {
  patientId: '',
  providerId: '',
  reasonCode: '',
  startTime: '',
  durationMinutes: 30,
  contactInfo: '',
  notes: '',
};

export function AppointmentForm({ onCreate }: AppointmentFormProps) {
  const [form, setForm] = useState<AppointmentFormState>(emptyForm);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setConfirmation(null);

    if (!form.startTime) {
      setError('Choose a start date and time.');
      return;
    }

    const startDate = new Date(form.startTime);

    if (Number.isNaN(startDate.getTime())) {
      setError('Use a valid date and time.');
      return;
    }

    if (form.durationMinutes < 5) {
      setError('Duration must be at least 5 minutes.');
      return;
    }

    setSubmitting(true);
    try {
      await onCreate({
        startTime: startDate.toISOString(),
        durationMinutes: form.durationMinutes || undefined,
        patientId: form.patientId.trim() || undefined,
        providerId: form.providerId.trim() ? form.providerId.trim() : null,
        reasonCode: form.reasonCode.trim() || null,
        contactInfo: form.contactInfo.trim() || null,
        notes: form.notes.trim() || undefined,
      });

      setForm({ ...emptyForm, durationMinutes: form.durationMinutes });
      setConfirmation('Appointment scheduled successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to schedule appointment');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <label className="form-field">
          <span>Patient ID <small>(optional)</small></span>
          <input
            type="text"
            name="patientId"
            value={form.patientId}
            onChange={(event) => setForm((prev) => ({ ...prev, patientId: event.target.value }))}
            placeholder="Defaults to signed-in user"
          />
        </label>
        <label className="form-field">
          <span>Provider ID <small>(optional)</small></span>
          <input
            type="text"
            name="providerId"
            value={form.providerId}
            onChange={(event) => setForm((prev) => ({ ...prev, providerId: event.target.value }))}
            placeholder="Leave blank if unassigned"
          />
        </label>
        <label className="form-field">
          <span>Reason code <small>(optional)</small></span>
          <input
            type="text"
            name="reasonCode"
            value={form.reasonCode}
            onChange={(event) => setForm((prev) => ({ ...prev, reasonCode: event.target.value }))}
            placeholder="E.g. WELL_VISIT"
          />
        </label>
        <label className="form-field">
          <span>Start</span>
          <input
            type="datetime-local"
            name="startTime"
            value={form.startTime}
            onChange={(event) => setForm((prev) => ({ ...prev, startTime: event.target.value }))}
            required
          />
        </label>
        <label className="form-field">
          <span>Duration (minutes)</span>
          <input
            type="number"
            min={5}
            max={240}
            step={5}
            name="durationMinutes"
            value={form.durationMinutes}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, durationMinutes: Number(event.target.value) }))
            }
          />
        </label>
        <label className="form-field">
          <span>Contact info <small>(optional)</small></span>
          <input
            type="text"
            name="contactInfo"
            value={form.contactInfo}
            onChange={(event) => setForm((prev) => ({ ...prev, contactInfo: event.target.value }))}
            placeholder="Email or phone"
          />
        </label>
      </div>
      <label className="form-field">
        <span>Notes <small>(optional)</small></span>
        <textarea
          name="notes"
          value={form.notes}
          onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
          rows={3}
        />
      </label>
      {error && <p role="alert" className="form-error">{error}</p>}
      {confirmation && <p role="status" className="form-success">{confirmation}</p>}
      <div className="form-actions">
        <button type="submit" className="button button--primary" disabled={submitting}>
          {submitting ? 'Scheduling…' : 'Schedule appointment'}
        </button>
      </div>
    </form>
  );
}
