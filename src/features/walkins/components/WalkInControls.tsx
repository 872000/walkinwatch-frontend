import { useState } from "react";
import type { WalkInTicket } from "../../../lib/operationsStore";

interface WalkInControlsProps {
  waitingCount: number;
  urgentCount: number;
  onCallNext: () => Promise<WalkInTicket | null>;
}

export function WalkInControls({
  waitingCount,
  urgentCount,
  onCallNext,
}: WalkInControlsProps) {
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCallNext = async () => {
    setLoading(true);
    setMessage(null);

    try {
      const result = await onCallNext();

      if (!result) {
        setMessage("No patients waiting right now.");
      } else {
        setMessage(`Token ${result.tokenNumber || result.token} called.`);
      }
    } catch {
      setMessage("Failed to call next patient.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="walkin-controls">
      <div className="walkin-controls__summary">
        <p className="counts">
          {waitingCount} waiting • {urgentCount} urgent
        </p>

        {message && <p className="form-hint">{message}</p>}
      </div>

      <div className="walkin-controls__actions">
        <button
          type="button"
          className="ww-callnext-btn"
          onClick={handleCallNext}
          disabled={loading}
        >
          {loading ? "Calling…" : "Call next"}
        </button>
      </div>
    </div>
  );
}

export default WalkInControls;
