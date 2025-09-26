import { useState } from 'react';
import type { FormEvent } from 'react';

import type { WalkInPriority } from '../../operations/api';

interface WalkInFormProps {
  onCreate: (payload: {
    patientName: string;
    reason: string;
    contactInfo?: string;
    priority: WalkInPriority;
    notes?: string;
  }) => Promise<string>;
}

interface WalkInFormState {
  patientName: string;
  reason: string;
  contactInfo: string;
  priority: WalkInPriority;
  notes: string;
}

const initialForm: WalkInFormState = {
  patientName: '',
  reason: '',
  contactInfo: '',
  priority: 'STANDARD',
  notes: '',
};

export function WalkInForm({ onCreate }: WalkInFormProps) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setConfirmation(null);

    if (!form.patientName.trim() || !form.reason.trim()) {
      setError('Patient name and reason are required.');
      return;
    }

    setSubmitting(true);
    try {
      const token = await onCreate({
        patientName: form.patientName,
        reason: form.reason,
        contactInfo: form.contactInfo || undefined,
        priority: form.priority,
        notes: form.notes || undefined,
      });

      setForm(initialForm);
      setConfirmation(`Token ${token} issued.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to issue token');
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
          <span>Reason</span>
          <input
            type="text"
            name="reason"
            value={form.reason}
            onChange={(event) => setForm((prev) => ({ ...prev, reason: event.target.value }))}
            required
          />
        </label>
        <label className="form-field">
          <span>Priority</span>
          <select
            name="priority"
            value={form.priority}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, priority: event.target.value as WalkInPriority }))
            }
          >
            <option value="STANDARD">Standard</option>
            <option value="URGENT">Urgent</option>
          </select>
        </label>
        <label className="form-field">
          <span>Contact</span>
          <input
            type="text"
            name="contactInfo"
            placeholder="Optional"
            value={form.contactInfo}
            onChange={(event) => setForm((prev) => ({ ...prev, contactInfo: event.target.value }))}
          />
        </label>
      </div>
      <label className="form-field">
        <span>Notes</span>
        <textarea
          name="notes"
          rows={2}
          value={form.notes}
          onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
        />
      </label>
      {error && <p role="alert" className="form-error">{error}</p>}
      {confirmation && <p role="status" className="form-success">{confirmation}</p>}
      <div className="form-actions">
        <button type="submit" className="button button--primary" disabled={submitting}>
          {submitting ? 'Issuing…' : 'Issue walk-in token'}
        </button>
      </div>
    </form>
  );
}
