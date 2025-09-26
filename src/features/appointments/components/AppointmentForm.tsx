import { useState } from 'react';
import type { FormEvent } from 'react';

import type { CreateAppointmentPayload } from '../../operations/api';

interface AppointmentFormProps {
  onCreate: (payload: CreateAppointmentPayload) => Promise<void>;
}

interface AppointmentFormState {
  patientName: string;
  provider: string;
  reason: string;
  startTime: string;
  durationMinutes: number;
  contactInfo: string;
  notes: string;
}

const emptyForm: AppointmentFormState = {
  patientName: '',
  provider: '',
  reason: '',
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

    if (!form.patientName.trim() || !form.provider.trim() || !form.reason.trim()) {
      setError('Patient, provider, and reason are required.');
      return;
    }

    if (!form.startTime) {
      setError('Choose a start date and time.');
      return;
    }

    const startDate = new Date(form.startTime);

    if (Number.isNaN(startDate.getTime())) {
      setError('Use a valid date and time.');
      return;
    }

    setSubmitting(true);
    try {
      await onCreate({
        patientName: form.patientName,
        provider: form.provider,
        reason: form.reason,
        startTime: startDate.toISOString(),
        durationMinutes: form.durationMinutes,
        contactInfo: form.contactInfo || undefined,
        notes: form.notes || undefined,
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
          <span>Patient</span>
          <input
            type="text"
            name="patientName"
            value={form.patientName}
            onChange={(event) => setForm((prev) => ({ ...prev, patientName: event.target.value }))}
            required
          />
        </label>
        <label className="form-field">
          <span>Provider</span>
          <input
            type="text"
            name="provider"
            value={form.provider}
            onChange={(event) => setForm((prev) => ({ ...prev, provider: event.target.value }))}
            required
          />
        </label>
        <label className="form-field">
          <span>Visit reason</span>
          <input
            type="text"
            name="reason"
            value={form.reason}
            onChange={(event) => setForm((prev) => ({ ...prev, reason: event.target.value }))}
            required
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
          <span>Contact info</span>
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
        <span>Notes</span>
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
