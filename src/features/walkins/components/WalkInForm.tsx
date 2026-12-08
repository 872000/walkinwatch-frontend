import { useState } from "react";
import { tokenFlowSocket } from "@/lib/websocket_refactor/tokenFlow";

export type WalkInCreatePayload = {
  patientName: string;
  reason: string;
  priority: "STANDARD" | "URGENT";
  contactInfo?: string;
  notes?: string;
};

export interface WalkInTicketResult {
  token?: string;
  tokenNumber?: string | number;
  number?: string | number;
}

interface WalkInFormProps {
  onCreate: (
    payload: WalkInCreatePayload
  ) => Promise<WalkInTicketResult | string | number>;
  clinicId: string;
}

export function WalkInForm({ onCreate, clinicId }: WalkInFormProps) {
  const [patient, setPatient] = useState("");
  const [reason, setReason] = useState("");
  const [priority, setPriority] =
    useState<"STANDARD" | "URGENT">("STANDARD");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");

  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const createTokenWS = () => {
    tokenFlowSocket.createToken({
      clinicId,
      patientName: patient,
      reason,
      timestamp: Date.now(),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!patient.trim() || !reason.trim()) {
      setError("Patient and reason are required.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const payload: WalkInCreatePayload = {
        patientName: patient.trim(),
        reason: reason.trim(),
        priority,
        contactInfo: contact.trim() || undefined,
        notes: notes.trim() || undefined,
      };

      // 🔥 FIX: we accept ANY valid ticket object from backend
      const ticket = (await onCreate(payload)) as WalkInTicketResult;

      if (!ticket) {
        throw new Error("No ticket returned.");
      }

      createTokenWS();

      // 🔥 FIX: derive display token safely
      const displayToken =
        ticket.token ??
        `WW-${String(ticket.tokenNumber ?? ticket.number ?? "0").padStart(
          3,
          "0"
        )}`;

      setToken(displayToken);

      // reset fields
      setPatient("");
      setReason("");
      setContact("");
      setNotes("");
      setPriority("STANDARD");
    } catch (err) {
      console.error("TOKEN CREATE ERROR:", err);
      setError("Unable to issue token. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <label>
          <span>Patient</span>
          <input
            type="text"
            value={patient}
            onChange={(e) => setPatient(e.target.value)}
            placeholder="Full name"
          />
        </label>

        <label>
          <span>Reason</span>
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Reason for visit"
          />
        </label>

        <label>
          <span>Priority</span>
          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value as "STANDARD" | "URGENT")
            }
          >
            <option value="STANDARD">Standard</option>
            <option value="URGENT">Urgent</option>
          </select>
        </label>

        <label>
          <span>Contact</span>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Phone or email (optional)"
          />
        </label>
      </div>

      <label>
        <span>Notes</span>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          placeholder="Optional notes for clinician"
        />
      </label>

      {error && <p className="form-error">{error}</p>}
      {token && !error && (
        <p className="form-success">
          Token <strong>{token}</strong> issued.
        </p>
      )}

      <button
        type="submit"
        className="button button--primary"
        disabled={loading}
      >
        {loading ? "Issuing..." : "Issue walk-in token"}
      </button>
    </form>
  );
}

export default WalkInForm;
