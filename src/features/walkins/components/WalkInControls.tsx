// import { useState } from 'react';

// import type { WalkInTicket } from '../../../lib/operationsStore';

// interface WalkInControlsProps {
//   waitingCount: number;
//   urgentCount: number;
//   onCallNext: () => Promise<WalkInTicket | null>;
// }

// export function WalkInControls({ waitingCount, urgentCount, onCallNext }: WalkInControlsProps) {
//   const [feedback, setFeedback] = useState<string | null>(null);
//   const [working, setWorking] = useState(false);

//   const handleAdvanceQueue = async () => {
//     setWorking(true);
//     try {
//       const ticket = await onCallNext();
//       if (!ticket) {
//         setFeedback('No patients waiting right now.');
//         return;
//       }
//       setFeedback(`Token ${ticket.token} called. Let the care team know.`);
//     } catch (error) {
//       setFeedback(error instanceof Error ? error.message : 'Unable to call next patient.');
//     } finally {
//       setWorking(false);
//     }
//   };

//   return (
//     <div className="walkin-controls">
//       <div className="walkin-controls__summary">
//         <p>
//           {waitingCount} waiting • {urgentCount} urgent
//         </p>
//         <div role="status" aria-live="polite">
//           {feedback ? <p className="form-hint">{feedback}</p> : null}
//         </div>
//       </div>
//       <div className="walkin-controls__actions">
//         <button
//           type="button"
//           className="button button--primary"
//           onClick={handleAdvanceQueue}
//           disabled={working}
//         >
//           {working ? 'Calling…' : 'Call next patient'}
//         </button>
//       </div>
//     </div>
//   );
// }


//2nd version :


import { useState } from "react";
import type { WalkInTicket } from "../../../lib/operationsStore";

interface WalkInControlsProps {
  waitingCount: number;
  urgentCount: number;
  onCallNext: () => Promise<WalkInTicket | null>;
}

export function WalkInControls({ waitingCount, urgentCount, onCallNext }: WalkInControlsProps) {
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
        <p>{waitingCount} waiting • {urgentCount} urgent</p>
        {message && <p className="form-hint">{message}</p>}
      </div>
      <div className="walkin-controls__actions">
        <button type="button" className="button button--primary" onClick={handleCallNext} disabled={loading}>
          {loading ? "Calling…" : "Call next patient"}
        </button>
      </div>
    </div>
  );
}

export default WalkInControls;
