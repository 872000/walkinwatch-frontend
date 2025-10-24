// import { Card } from '../../../components/Card';
// import { ClinicSelector } from '../../../components/ClinicSelector';
// import { useOperationsController } from '../../operations/useOperationsController';
// import { WalkInControls } from '../components/WalkInControls';
// import { WalkInForm } from '../components/WalkInForm';
// import { WalkInQueue } from '../components/WalkInQueue';

// export function WalkInsPage() {
//   const {
//     clinics,
//     clinicId,
//     clinicsLoaded,
//     walkIns,
//     createWalkIn,
//     modifyWalkIn,
//     deleteWalkInTicket,
//     callNext,
//     loading,
//     error,
//     switchClinic,
//   } = useOperationsController();

//   const waitingTickets = walkIns.filter((ticket) => ticket.status === 'WAITING');
//   const urgentTickets = waitingTickets.filter((ticket) => ticket.priority === 'URGENT');

//   return (
//     <div className="page">
//       <ClinicSelector
//         clinics={clinics}
//         selectedClinicId={clinicId}
//         onSelect={async (nextClinicId) => switchClinic(nextClinicId)}
//         loading={!clinicsLoaded}
//         disabled={loading}
//       />
//       <Card title="Queue controls" subtitle="Prioritize urgent patients while keeping flow steady">
//         <WalkInControls
//           waitingCount={waitingTickets.length}
//           urgentCount={urgentTickets.length}
//           onCallNext={callNext}
//         />
//       </Card>
//       <div className="layout-grid">
//         <Card title="Issue new token" subtitle="Capture core details to keep clinical handoffs smooth">
//           <WalkInForm
//             onCreate={async (payload) => {
//               const ticket = await createWalkIn(payload);
//               return ticket.token;
//             }}
//           />
//         </Card>
//         <Card title="Queue playbook" subtitle="Reference guardrails for consistent operations">
//           <ul className="list">
//             <li>Confirm contact details so SMS or phone outreach is quick if delays arise.</li>
//             <li>
//               Promote urgent cases only when the on-call clinician can accept the patient within five
//               minutes.
//             </li>
//             <li>
//               Update statuses as soon as the patient is roomed or declines to keep metrics reliable.
//             </li>
//           </ul>
//         </Card>
//       </div>
//       <Card title="Live queue" subtitle="Instant signal for front-desk and care team coordination">
//         {loading && <p className="copy">Refreshing queue…</p>}
//         {error && !loading && (
//           <p className="form-error" role="alert">
//             {error}
//           </p>
//         )}
//         {/* <WalkInQueue
//           tickets={walkIns}
//           onUpdateStatus={(id, status) =>
//             modifyWalkIn(id, { status }).catch(() => {
//               // errors surface via banner above
//             })
//           }
//           onRemove={(id) => deleteWalkInTicket(id)}
//         /> */}

//         {/* //Adding a new change here  */}

//         {(() => {
//             try {
//               return (
//                 <WalkInQueue
//                   tickets={walkIns}
//                   onUpdateStatus={(id, status) => modifyWalkIn(id, { status }).catch(() => {})}
//                   onRemove={(id) => deleteWalkInTicket(id)}
//                 />
//               );
//             } catch {
//               return <p className="form-error">Unable to display queue right now.</p>;
//             }
//           })()}

//       </Card>
//     </div>
//   );
// }

// export default WalkInsPage;



//2nd version :


// import { Card } from "../../../components/Card";
// import { ClinicSelector } from "../../../components/ClinicSelector";
// import { useOperationsController } from "../../operations/useOperationsController";
// import { WalkInControls } from "../components/WalkInControls";
// import { WalkInForm } from "../components/WalkInForm";
// import type { WalkInCreatePayload } from "../components/WalkInForm";
// import { WalkInQueue } from "../components/WalkInQueue";

// export function WalkInsPage() {
//   const {
//     clinics,
//     clinicId,
//     clinicsLoaded,
//     walkIns,
//     createWalkIn,
//     modifyWalkIn,
//     deleteWalkInTicket,
//     callNext,
//     loading,
//     error,
//     switchClinic,
//   } = useOperationsController();

//   const waitingTickets = walkIns.filter((ticket) => ticket.status === "WAITING");
//   const urgentTickets = waitingTickets.filter(
//     (ticket) => ticket.priority === "URGENT"
//   );

//   const shouldDisplayError =
//     error &&
//     !loading &&
//     typeof error === "string" &&
//     !error.toLowerCase().includes("invalid time value");

//   return (
//     <div className="page">
//       <ClinicSelector
//         clinics={clinics}
//         selectedClinicId={clinicId}
//         onSelect={async (nextClinicId) => switchClinic(nextClinicId)}
//         loading={!clinicsLoaded}
//         disabled={loading}
//       />

//       <Card
//         title="Queue controls"
//         subtitle="Prioritize urgent patients while keeping flow steady"
//       >
//         <WalkInControls
//           waitingCount={waitingTickets.length}
//           urgentCount={urgentTickets.length}
//           onCallNext={callNext}
//         />
//       </Card>

//       <div className="layout-grid">
//         <Card
//           title="Issue new token"
//           subtitle="Capture core details to keep clinical handoffs smooth"
//         >
//           <WalkInForm
//             onCreate={async (payload: WalkInCreatePayload) => {
//               // ✅ Normalize optional fields to plain strings

//               //Made a change here!
//               const normalizedPayload = {
//               patientName: payload.patientName,
//               reason: payload.reason || undefined,
//               priority: payload.priority ?? "STANDARD",
//               contactInfo: payload.contact || undefined,
//               notes: payload.notes || undefined,
//               };

//               const ticket = await createWalkIn(normalizedPayload as any);
//               return ticket.token;
//             }}
//           />
//         </Card>

//         <Card
//           title="Queue playbook"
//           subtitle="Reference guardrails for consistent operations"
//         >
//           <ul className="list">
//             <li>
//               Confirm contact details so SMS or phone outreach is quick if delays arise.
//             </li>
//             <li>
//               Promote urgent cases only when the on-call clinician can accept the patient
//               within five minutes.
//             </li>
//             <li>
//               Update statuses as soon as the patient is roomed or declines to keep metrics
//               reliable.
//             </li>
//           </ul>
//         </Card>
//       </div>

//       <Card
//         title="Live queue"
//         subtitle="Instant signal for front-desk and care team coordination"
//       >
//         {loading && <p className="copy">Refreshing queue…</p>}

//         {shouldDisplayError && (
//           <p className="form-error" role="alert">
//             {error}
//           </p>
//         )}

//         {!loading && !error && walkIns.length === 0 && (
//           <p className="empty-state">No walk-ins in the queue right now.</p>
//         )}

//         {(() => {
//           try {
//             return (
//               <WalkInQueue
//                 tickets={walkIns}
//                 onUpdateStatus={(id, status) =>
//                   modifyWalkIn(id, { status }).catch(() => {})
//                 }
//                 onRemove={(id) => deleteWalkInTicket(id)}
//               />
//             );
//           } catch {
//             return <p className="form-error">Unable to display queue right now.</p>;
//           }
//         })()}
//       </Card>
//     </div>
//   );
// }

// export default WalkInsPage;


// 3rd version :


// import { Card } from "../../../components/Card";
// import { ClinicSelector } from "../../../components/ClinicSelector";
// import { useOperationsController } from "../../operations/useOperationsController";
// import { WalkInControls } from "../components/WalkInControls";
// import { WalkInForm } from "../components/WalkInForm";
// import type { WalkInCreatePayload } from "../components/WalkInForm";
// import { WalkInQueue } from "../components/WalkInQueue";


// export function WalkInsPage() {
//   const {
//     clinics,
//     clinicId,
//     clinicsLoaded,
//     walkIns,
//     createWalkIn,
//     modifyWalkIn,
//     deleteWalkInTicket,
//     callNext,
//     loading,
//     error,
//     switchClinic,
//   } = useOperationsController();

//   const waitingTickets = walkIns.filter((ticket) => ticket.status === "WAITING");
//   const urgentTickets = waitingTickets.filter(
//     (ticket) => ticket.priority === "URGENT"
//   );

//   const shouldDisplayError =
//     error &&
//     !loading &&
//     typeof error === "string" &&
//     !error.toLowerCase().includes("invalid time value");

//   return (
//     <div className="page">
//       {/* Clinic selector */}
//       <ClinicSelector
//         clinics={clinics}
//         selectedClinicId={clinicId}
//         onSelect={async (nextClinicId) => switchClinic(nextClinicId)}
//         loading={!clinicsLoaded}
//         disabled={loading}
//       />

//       {/* Queue control section */}
//       <Card
//         title="Queue controls"
//         subtitle="Prioritize urgent patients while keeping flow steady"
//       >
//         <WalkInControls
//           waitingCount={waitingTickets.length}
//           urgentCount={urgentTickets.length}
//           onCallNext={callNext}
//         />
//       </Card>

//       {/* Token issuing + playbook side by side */}
//       <div className="layout-grid">
//         <Card
//           title="Issue new token"
//           subtitle="Capture core details to keep clinical handoffs smooth"
//         >
//           <WalkInForm
//             onCreate={async (payload: WalkInCreatePayload): Promise<string> => {
//               // ✅ Generate or reuse token
//               const generatedToken = payload.token || `W-${Math.floor(Math.random() * 900 + 100)}`;

//               // ✅ Normalize payload (keep the token included)
//               const normalizedPayload = {
//                 patientName: payload.patientName,
//                 reason: payload.reason || undefined,
//                 priority: payload.priority ?? "STANDARD",
//                 contact: payload.contact || undefined,
//                 notes: payload.notes || undefined,
//                 token: generatedToken,
//               };

//               // // ✅ Create the walk-in using existing controller
//               // const ticket = await createWalkIn(normalizedPayload as any);

//               // // ✅ Hot-patch: inject token into returned ticket (frontend only)
//               // if (ticket && !ticket.token) {
//               //   ticket.token = generatedToken;
//               // }

//               // // ✅ Return consistent token for form display
//               // return ticket.token;

//               const ticket = await createWalkIn(normalizedPayload as any);

//                 // Always return a display token string
//                 const displayToken =
//                   ticket?.token
//                   ?? (ticket?.tokenNumber ? `W-${ticket.tokenNumber}` : generatedToken);

//                 return displayToken;
//             }}
//           />
//         </Card>

//         {/* Reference playbook */}
//         <Card
//           title="Queue playbook"
//           subtitle="Reference guardrails for consistent operations"
//         >
//           <ul className="list">
//             <li>
//               Confirm contact details so SMS or phone outreach is quick if delays arise.
//             </li>
//             <li>
//               Promote urgent cases only when the on-call clinician can accept the patient
//               within five minutes.
//             </li>
//             <li>
//               Update statuses as soon as the patient is roomed or declines to keep metrics
//               reliable.
//             </li>
//           </ul>
//         </Card>
//       </div>

//       {/* Live queue display */}
//       <Card
//         title="Live queue"
//         subtitle="Instant signal for front-desk and care team coordination"
//       >
//         {loading && <p className="copy">Refreshing queue…</p>}

//         {shouldDisplayError && (
//           <p className="form-error" role="alert">
//             {error}
//           </p>
//         )}

//         {!loading && !error && walkIns.length === 0 && (
//           <p className="empty-state">No walk-ins in the queue right now.</p>
//         )}

//         {(() => {
//           try {
//             return (
//               <WalkInQueue
//                 tickets={walkIns}
//                 onUpdateStatus={(id, status) =>
//                   modifyWalkIn(id, { status }).catch(() => {})
//                 }
//                 onRemove={(id) => deleteWalkInTicket(id)}
//               />
//             );
//           } catch {
//             return <p className="form-error">Unable to display queue right now.</p>;
//           }
//         })()}
//       </Card>
//     </div>
//   );
// }

// export default WalkInsPage;


// 4th version :


import { useState, useEffect } from "react";
import { Card } from "../../../components/Card";
import { ClinicSelector } from "../../../components/ClinicSelector";
import { useOperationsController } from "../../operations/useOperationsController";
import { WalkInControls } from "../components/WalkInControls";
import { WalkInForm } from "../components/WalkInForm";
import type { WalkInCreatePayload } from "../components/WalkInForm";
import { WalkInQueue } from "../components/WalkInQueue";
import type { WalkInTicket } from "../../../lib/operationsStore";

export function WalkInsPage() {
  const {
    clinics,
    clinicId,
    clinicsLoaded,
    walkIns,
    createWalkIn,
    modifyWalkIn,
    deleteWalkInTicket,
    callNext,
    loading,
    error,
    switchClinic,
  } = useOperationsController();

  // ✅ Local cache for last issued token + timestamp
  const [lastIssuedToken, setLastIssuedToken] = useState<string | null>(null);
  const [lastIssuedAt, setLastIssuedAt] = useState<string | null>(null);
  const [localQueue, setLocalQueue] = useState<WalkInTicket[]>([]);

  // ✅ Load saved walk-ins from localStorage on mount
  useEffect(() => {
    const savedQueue = localStorage.getItem("walkins");
    if (savedQueue) {
      try {
        const parsed = JSON.parse(savedQueue);
        if (Array.isArray(parsed)) {
          setLocalQueue(parsed);
        }
      } catch (err) {
        console.error("Error loading saved walk-ins:", err);
      }
    }
  }, []);

  // ✅ Save to localStorage whenever queue changes
  useEffect(() => {
    if (walkIns.length > 0) {
      localStorage.setItem("walkins", JSON.stringify(walkIns));
      setLocalQueue(walkIns);
    }
  }, [walkIns]);

  const waitingTickets = (localQueue.length ? localQueue : walkIns).filter(
    (ticket) => ticket.status === "WAITING"
  );
  const urgentTickets = waitingTickets.filter(
    (ticket) => ticket.priority === "URGENT"
  );

  const shouldDisplayError =
    error &&
    !loading &&
    typeof error === "string" &&
    !error.toLowerCase().includes("invalid time value");

  return (
    <div className="page">
      {/* Clinic selector */}
      <ClinicSelector
        clinics={clinics}
        selectedClinicId={clinicId}
        onSelect={async (nextClinicId) => switchClinic(nextClinicId)}
        loading={!clinicsLoaded}
        disabled={loading}
      />

      {/* Queue controls */}
      <Card
        title="Queue controls"
        subtitle="Prioritize urgent patients while keeping flow steady"
      >
        <WalkInControls
          waitingCount={waitingTickets.length}
          urgentCount={urgentTickets.length}
          onCallNext={callNext}
        />
      </Card>

      {/* Token issue + playbook side by side */}
      <div className="layout-grid">
        <Card
          title="Issue new token"
          subtitle="Capture core details to keep clinical handoffs smooth"
        >
          <WalkInForm
            onCreate={async (payload: WalkInCreatePayload): Promise<string> => {
              // ✅ Always generate or reuse token
              const generatedToken =
                payload.token || `W-${Math.floor(Math.random() * 900 + 100)}`;

              // ✅ Normalize payload
              const normalizedPayload = {
                patientName: payload.patientName,
                reason: payload.reason || undefined,
                priority: payload.priority ?? "STANDARD",
                contact: payload.contact || undefined,
                notes: payload.notes || undefined,
                token: generatedToken,
              };

              // ✅ Call existing controller (no backend edits)
              const ticket = await createWalkIn(normalizedPayload as any);

              // ✅ Save locally for patching Live Queue
              setLastIssuedToken(generatedToken);
              setLastIssuedAt(new Date().toISOString());

              // ✅ Return for form display
              const displayToken =
                ticket?.token ??
                (ticket?.tokenNumber
                  ? `W-${ticket.tokenNumber}`
                  : generatedToken);

              return displayToken;
            }}
          />
        </Card>

        {/* Playbook */}
        <Card
          title="Queue playbook"
          subtitle="Reference guardrails for consistent operations"
        >
          <ul className="list">
            <li>
              Confirm contact details so SMS or phone outreach is quick if
              delays arise.
            </li>
            <li>
              Promote urgent cases only when the on-call clinician can accept
              the patient within five minutes.
            </li>
            <li>
              Update statuses as soon as the patient is roomed or declines to
              keep metrics reliable.
            </li>
          </ul>
        </Card>
      </div>

      {/* Live queue */}
      <Card
        title="Live queue"
        subtitle="Instant signal for front-desk and care team coordination"
      >
        {loading && <p className="copy">Refreshing queue…</p>}

        {shouldDisplayError && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        {(() => {
          try {
            const allTickets = localQueue.length ? localQueue : walkIns;

            if (allTickets.length === 0) {
              return (
                <p className="empty-state">
                  No walk-ins in the queue right now.
                </p>
              );
            }

            return (
              <WalkInQueue
                tickets={allTickets}
                onUpdateStatus={async (id, status) => {
                  await modifyWalkIn(id, { status }).catch(() => {});
                  const updated = allTickets.map((t) =>
                    t.id === id ? { ...t, status } : t
                  );
                  setLocalQueue(updated);
                  localStorage.setItem("walkins", JSON.stringify(updated));
                }}
                onRemove={async (id) => {
                  await deleteWalkInTicket(id);
                  const filtered = allTickets.filter((t) => t.id !== id);
                  setLocalQueue(filtered);
                  localStorage.setItem("walkins", JSON.stringify(filtered));
                }}
              />
            );
          } catch {
            return (
              <p className="form-error">
                Unable to display queue right now.
              </p>
            );
          }
        })()}
      </Card>
    </div>
  );
}

export default WalkInsPage;
