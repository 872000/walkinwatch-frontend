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


// import { useState, useEffect } from "react";
// import { Card } from "../../../components/Card";
// import { ClinicSelector } from "../../../components/ClinicSelector";
// import { useOperationsController } from "../../operations/useOperationsController";
// import { WalkInControls } from "../components/WalkInControls";
// import { WalkInForm } from "../components/WalkInForm";
// import type { WalkInCreatePayload } from "../components/WalkInForm";
// import { WalkInQueue } from "../components/WalkInQueue";
// import type { WalkInTicket } from "../../../lib/operationsStore";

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

//   // ✅ Local cache for last issued token + timestamp
//   const [lastIssuedToken, setLastIssuedToken] = useState<string | null>(null);
//   const [lastIssuedAt, setLastIssuedAt] = useState<string | null>(null);
//   const [localQueue, setLocalQueue] = useState<WalkInTicket[]>([]);

//   // ✅ Load saved walk-ins from localStorage on mount
//   useEffect(() => {
//     const savedQueue = localStorage.getItem("walkins");
//     if (savedQueue) {
//       try {
//         const parsed = JSON.parse(savedQueue);
//         if (Array.isArray(parsed)) {
//           setLocalQueue(parsed);
//         }
//       } catch (err) {
//         console.error("Error loading saved walk-ins:", err);
//       }
//     }
//   }, []);

//   // ✅ Save to localStorage whenever queue changes
//   useEffect(() => {
//     if (walkIns.length > 0) {
//       localStorage.setItem("walkins", JSON.stringify(walkIns));
//       setLocalQueue(walkIns);
//     }
//   }, [walkIns]);

//   const waitingTickets = (localQueue.length ? localQueue : walkIns).filter(
//     (ticket) => ticket.status === "WAITING"
//   );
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

//       {/* Queue controls */}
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

//       {/* Token issue + playbook side by side */}
//       <div className="layout-grid">
//         <Card
//           title="Issue new token"
//           subtitle="Capture core details to keep clinical handoffs smooth"
//         >
//           <WalkInForm
//             onCreate={async (payload: WalkInCreatePayload): Promise<string> => {
//               // ✅ Always generate or reuse token
//               const generatedToken =
//                 payload.token || `W-${Math.floor(Math.random() * 900 + 100)}`;

//               // ✅ Normalize payload
//               const normalizedPayload = {
//                 patientName: payload.patientName,
//                 reason: payload.reason || undefined,
//                 priority: payload.priority ?? "STANDARD",
//                 contact: payload.contact || undefined,
//                 notes: payload.notes || undefined,
//                 token: generatedToken,
//               };

//               // ✅ Call existing controller (no backend edits)
//               const ticket = await createWalkIn(normalizedPayload as any);

//               // ✅ Save locally for patching Live Queue
//               setLastIssuedToken(generatedToken);
//               setLastIssuedAt(new Date().toISOString());

//               // ✅ Return for form display
//               const displayToken =
//                 ticket?.token ??
//                 (ticket?.tokenNumber
//                   ? `W-${ticket.tokenNumber}`
//                   : generatedToken);

//               return displayToken;
//             }}
//           />
//         </Card>

//         {/* Playbook */}
//         <Card
//           title="Queue playbook"
//           subtitle="Reference guardrails for consistent operations"
//         >
//           <ul className="list">
//             <li>
//               Confirm contact details so SMS or phone outreach is quick if
//               delays arise.
//             </li>
//             <li>
//               Promote urgent cases only when the on-call clinician can accept
//               the patient within five minutes.
//             </li>
//             <li>
//               Update statuses as soon as the patient is roomed or declines to
//               keep metrics reliable.
//             </li>
//           </ul>
//         </Card>
//       </div>

//       {/* Live queue */}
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

//         {(() => {
//           try {
//             const allTickets = localQueue.length ? localQueue : walkIns;

//             if (allTickets.length === 0) {
//               return (
//                 <p className="empty-state">
//                   No walk-ins in the queue right now.
//                 </p>
//               );
//             }

//             return (
//               <WalkInQueue
//                 tickets={allTickets}
//                 onUpdateStatus={async (id, status) => {
//                   await modifyWalkIn(id, { status }).catch(() => {});
//                   const updated = allTickets.map((t) =>
//                     t.id === id ? { ...t, status } : t
//                   );
//                   setLocalQueue(updated);
//                   localStorage.setItem("walkins", JSON.stringify(updated));
//                 }}
//                 onRemove={async (id) => {
//                   await deleteWalkInTicket(id);
//                   const filtered = allTickets.filter((t) => t.id !== id);
//                   setLocalQueue(filtered);
//                   localStorage.setItem("walkins", JSON.stringify(filtered));
//                 }}
//               />
//             );
//           } catch {
//             return (
//               <p className="form-error">
//                 Unable to display queue right now.
//               </p>
//             );
//           }
//         })()}
//       </Card>
//     </div>
//   );
// }

// export default WalkInsPage;


//5th version :


// import { useEffect, useState } from "react";
// import axios from "axios";
// import { Card } from "../../../components/Card";
// import { ClinicSelector } from "../../../components/ClinicSelector";
// import { WalkInControls } from "../components/WalkInControls";
// import { WalkInForm } from "../components/WalkInForm";
// import type { WalkInCreatePayload } from "../components/WalkInForm";
// import { WalkInQueue } from "../components/WalkInQueue";
// import type { WalkInTicket } from "../../../lib/operationsStore";

// export function WalkInsPage() {
//   const [clinics, setClinics] = useState<{ code: string; name: string }[]>([]);
//   const [clinicId, setClinicId] = useState<string>("");
//   const [walkIns, setWalkIns] = useState<WalkInTicket[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

//   // ✅ Load clinics
//   useEffect(() => {
//     (async () => {
//       try {
//        // const res = await axios.get(`${API_BASE}/api/clinics`);

//        //made a new change here: 

//         const res = await axios.get(`${API_BASE}/clinics`);

//         const data = res.data?.data || [];
//         setClinics(data);
//         if (data.length > 0) setClinicId(data[0].code);
//       } catch (err) {
//         console.error("Error fetching clinics:", err);
//         setError("Failed to load clinics.");
//       }
//     })();
//   }, []);

//   // ✅ Fetch walk-ins for selected clinic
//   const fetchWalkIns = async (id: string) => {
//     if (!id) return;
//     setLoading(true);
//     try {
//       // const res = await axios.get(`${API_BASE}/api/walk-ins?clinicId=${id}`);

//       const res = await axios.get(`${API_BASE}/walk-ins?clinicId=${id}`);

//       setWalkIns(res.data?.data || []);
//       setError(null);
//     } catch (err) {
//       console.error("Error fetching walk-ins:", err);
//       setError("Failed to load queue data.");
//       setWalkIns([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchWalkIns(clinicId);
//   }, [clinicId]);

//   // ✅ Create new walk-in
//   const createWalkIn = async (payload: WalkInCreatePayload) => {
//     try {
//       // const res = await axios.post(`${API_BASE}/api/walk-ins`, {
//       //updated line :
//       const res = await axios.post(`${API_BASE}/walk-ins`, {

//         ...payload,
//         clinicId,
//       });
//       const ticket = res.data?.data;
//       if (ticket) {
//         setWalkIns((prev) => [...prev, ticket]);
//         return ticket.tokenNumber || ticket.token || "N/A";
//       }
//       throw new Error("No ticket returned.");
//     } catch (err) {
//       console.error("Error creating walk-in:", err);
//       throw new Error("Failed to issue token.");
//     }
//   };

//   // ✅ Update walk-in status
//   const modifyWalkIn = async (id: string, status: string) => {
//     try {
//       const res = await axios.patch(`${API_BASE}/api/walk-ins/${id}`, { status });
//       const updated = res.data?.data;
//       setWalkIns((prev) => prev.map((t) => (t.id === id ? updated : t)));
//     } catch (err) {
//       console.error("Error updating walk-in:", err);
//     }
//   };

//   // ✅ Delete walk-in
//   const deleteWalkInTicket = async (id: string) => {
//     try {
//       await axios.delete(`${API_BASE}/api/walk-ins/${id}`);
//       setWalkIns((prev) => prev.filter((t) => t.id !== id));
//     } catch (err) {
//       console.error("Error deleting walk-in:", err);
//     }
//   };

//   // ✅ Call next patient
//   const callNext = async () => {
//     try {
//       const res = await axios.post(`${API_BASE}/api/walk-ins/next?clinicId=${clinicId}`);
//       const called = res.data?.data;
//       if (called) {
//         setWalkIns((prev) =>
//           prev.map((t) =>
//             t.id === called._id ? { ...t, status: "CALLED" } : t
//           )
//         );
//         return called;
//       }
//       return null;
//     } catch (err) {
//       console.error("Error calling next patient:", err);
//       return null;
//     }
//   };

//   const waitingTickets = walkIns.filter((t) => t.status === "WAITING");
//   const urgentTickets = waitingTickets.filter((t) => t.priority === "URGENT");

//   return (
//     <div className="page">
//       <ClinicSelector
//         clinics={clinics}
//         selectedClinicId={clinicId}
//         onSelect={(next) => setClinicId(next)}
//         loading={clinics.length === 0}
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
//           <WalkInForm onCreate={createWalkIn} />
//         </Card>

//         <Card title="Queue playbook" subtitle="Reference guardrails for consistent operations">
//           <ul className="list">
//             <li>Confirm contact details for easy follow-ups.</li>
//             <li>Only promote urgent cases if clinician ready within 5 mins.</li>
//             <li>Update statuses quickly to keep metrics accurate.</li>
//           </ul>
//         </Card>
//       </div>

//       <Card title="Live queue" subtitle="Instant signal for front-desk and care team coordination">
//         {loading && <p className="copy">Refreshing queue…</p>}
//         {error && !loading && <p className="form-error">{error}</p>}

//         <WalkInQueue
//           tickets={walkIns}
//           onUpdateStatus={modifyWalkIn}
//           onRemove={deleteWalkInTicket}
//         />
//       </Card>
//     </div>
//   );
// }

// export default WalkInsPage;



// //6th version :

// import { tokenFlowSocket } from "@/lib/websocket_refactor/tokenFlow";

// import { useEffect, useState } from "react";
// import axios from "axios";
// import { Card } from "../../../components/Card";
// import { ClinicSelector } from "../../../components/ClinicSelector";
// import { WalkInControls } from "../components/WalkInControls";
// import { WalkInForm } from "../components/WalkInForm";
// import type { WalkInCreatePayload } from "../components/WalkInForm";
// import { WalkInQueue } from "../components/WalkInQueue";
// import type { WalkInTicket } from "../../../lib/operationsStore";

// export function WalkInsPage() {
//   const [clinics, setClinics] = useState<{ code: string; name: string }[]>([]);
//   const [clinicId, setClinicId] = useState<string>("");
//   const [walkIns, setWalkIns] = useState<WalkInTicket[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

//   // ✅ Load clinics
//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await axios.get(`${API_BASE}/clinics`);
//         const data = res.data?.data || [];
//         setClinics(data);
//         if (data.length > 0) setClinicId(data[0].code);
//       } catch (err) {
//         console.error("Error fetching clinics:", err);
//         setError("Failed to load clinics.");
//       }
//     })();
//   }, []);

//   // ✅ Fetch walk-ins for selected clinic
//   const fetchWalkIns = async (id: string) => {
//     if (!id) return;
//     setLoading(true);
//     try {
//       const res = await axios.get(`${API_BASE}/walk-ins?clinicId=${id}`);
//       setWalkIns(res.data?.data || []);
//       setError(null);
//     } catch (err) {
//       console.error("Error fetching walk-ins:", err);
//       setError("Failed to load queue data.");
//       setWalkIns([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchWalkIns(clinicId);
//   }, [clinicId]);

//   // ✅ Create new walk-in
//   const createWalkIn = async (payload: WalkInCreatePayload) => {
//     try {
//       const res = await axios.post(`${API_BASE}/walk-ins`, {
//         ...payload,
//         clinicId,
//       });
//       const ticket = res.data?.data;
//       if (ticket) {
//         setWalkIns((prev) => [...prev, ticket]);
//         return ticket.tokenNumber || ticket.token || "N/A";
//       }
//       throw new Error("No ticket returned.");
//     } catch (err) {
//       console.error("Error creating walk-in:", err);
//       throw new Error("Failed to issue token.");
//     }
//   };

//    useEffect(() => {
//   tokenFlowSocket.connect();

//   const unsub = tokenFlowSocket.subscribe((resp) => {
//     console.log("WS TOKEN FLOW:", resp);

//     if (resp.action === "token_created") {
//       setWalkIns(prev => [...prev, resp.token]);
//     }

//     if (resp.action === "token_updated") {
//       setQueue(prev =>
//         prev.map(t => t.id === resp.token.id ? resp.token : t)
//       );
//     }

//     if (resp.action === "token_deleted") {
//       setQueue(prev =>
//         prev.filter(t => t.id !== resp.tokenId)
//       );
//     }
//   });

//   return () => unsub();
// }, []);




//   // ✅ Update walk-in status
//   const modifyWalkIn = async (id: string, status: string) => {
//     try {
//       const res = await axios.patch(`${API_BASE}/walk-ins/${id}`, { status });
//       const updated = res.data?.data;
//       setWalkIns((prev) => prev.map((t) => (t.id === id ? updated : t)));
//     } catch (err) {
//       console.error("Error updating walk-in:", err);
//     }
//   };

//   // ✅ Delete walk-in
//   // const deleteWalkInTicket = async (id: string) => {
//   //   try {
//   //     await axios.delete(`${API_BASE}/walk-ins/${id}`);
//   //     setWalkIns((prev) => prev.filter((t) => t.id !== id));
//   //   } catch (err) {
//   //     console.error("Error deleting walk-in:", err);
//   //   }
//   // };

//   //made a change here :


//   // ✅ Delete (soft-remove) walk-in
// const deleteWalkInTicket = async (id: string) => {
//   try {
//     await axios.delete(`${API_BASE}/tokens/${id}`); // <-- ✅ fix endpoint
//     setWalkIns((prev) => prev.filter((t) => t.id !== id)); // instantly remove from UI
//     console.log(` Walk-in ${id} removed successfully`);
//   } catch (err) {
//     console.error(" Error deleting walk-in:", err);
//   }
// };


//   // ✅ Call next patient
//   const callNext = async () => {
//     try {
//       const res = await axios.post(`${API_BASE}/walk-ins/next?clinicId=${clinicId}`);
//       const called = res.data?.data;
//       if (called) {
//         setWalkIns((prev) =>
//           prev.map((t) =>
//             t.id === called._id ? { ...t, status: "CALLED" } : t
//           )
//         );
//         return called;
//       }
//       return null;
//     } catch (err) {
//       console.error("Error calling next patient:", err);
//       return null;
//     }
//   };

//   const waitingTickets = walkIns.filter((t) => t.status === "WAITING");
//   const urgentTickets = waitingTickets.filter((t) => t.priority === "URGENT");

//   return (
//     <div className="page">
//       <ClinicSelector
//         clinics={clinics}
//         selectedClinicId={clinicId}
//         onSelect={(next) => setClinicId(next)}
//         loading={clinics.length === 0}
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
//          <WalkInForm onCreate={createWalkIn} clinicId={clinicId} />
//         </Card>

//         <Card
//           title="Queue playbook"
//           subtitle="Reference guardrails for consistent operations"
//         >
//           <ul className="list">
//             <li>Confirm contact details for easy follow-ups.</li>
//             <li>Only promote urgent cases if clinician ready within 5 mins.</li>
//             <li>Update statuses quickly to keep metrics accurate.</li>
//           </ul>
//         </Card>
//       </div>

//       <Card
//         title="Live queue"
//         subtitle="Instant signal for front-desk and care team coordination"
//       >
//         {loading && <p className="copy">Refreshing queue…</p>}
//         {error && !loading && <p className="form-error">{error}</p>}

//         <WalkInQueue
//           tickets={walkIns}
//           onUpdateStatus={modifyWalkIn}
//           onRemove={deleteWalkInTicket}
//         />
//       </Card>
//     </div>
//   );
// }

// export default WalkInsPage;
 

//Version #7 :


// // src/features/walkins/pages/WalkInsPage.tsx
// import { useEffect, useState } from "react";

// import axios from "axios";
// import { Card } from "../../../components/Card";
// import { ClinicSelector } from "../../../components/ClinicSelector";
// import { WalkInControls } from "../components/WalkInControls";
// import { WalkInForm } from "../components/WalkInForm";
// import type { WalkInCreatePayload } from "../components/WalkInForm";

// import { WalkInQueue } from "../components/WalkInQueue";
// import type { WalkInTicket } from "../../../lib/operationsStore";

// import { TokenFlowWebsocketClient } from "../../../lib/websocket_refactor/tokenFlow/TokenFlowWebsocketClient";

// const tokenFlowSocket = new TokenFlowWebsocketClient("ws://localhost:3002/ws");

// interface TokenFlowEvent {
//   type: "TOKEN_CREATED" | "TOKEN_UPDATED" | "QUEUE_SNAPSHOT";
//   clinicId: string;
//   payload: WalkInTicket;
// }


// export function WalkInsPage() {
//   const [clinics, setClinics] = useState<{ code: string; name: string }[]>([]);
//   const [clinicId, setClinicId] = useState<string>("");
//   const [walkIns, setWalkIns] = useState<WalkInTicket[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await axios.get(`${API_BASE}/clinics`);
//         const data = res.data?.data || [];
//         setClinics(data);
//         if (data.length > 0) setClinicId(data[0].code);
//       } catch (err) {
//         console.error("Error fetching clinics:", err);
//         setError("Failed to load clinics.");
//       }
//     })();
//   }, []);

//   const fetchWalkIns = async (id: string) => {
//     if (!id) return;
//     setLoading(true);
//     try {
//       const res = await axios.get(`${API_BASE}/walk-ins?clinicId=${id}`);
//       setWalkIns(res.data?.data || []);
//       setError(null);
//     } catch (err) {
//       console.error("Error fetching walk-ins:", err);
//       setError("Failed to load queue data.");
//       setWalkIns([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchWalkIns(clinicId);
//   }, [clinicId]);

//   const createWalkIn = async (payload: WalkInCreatePayload) => {
//     const res = await axios.post(`${API_BASE}/walk-ins`, {
//       ...payload,
//       clinicId,
//     });
//     const ticket = res.data?.data;
//     if (ticket) {
//       setWalkIns((prev) => [...prev, ticket]);
//       return ticket.tokenNumber || ticket.token || "N/A";
//     }
//     throw new Error("No ticket returned.");
//   };

//   const modifyWalkIn = async (id: string, status: string) => {
//     const res = await axios.patch(`${API_BASE}/walk-ins/${id}`, { status });
//     const updated = res.data?.data;
//     setWalkIns((prev) => prev.map((t) => (t.id === id ? updated : t)));
//   };

//   const deleteWalkInTicket = async (id: string) => {
//     await axios.delete(`${API_BASE}/tokens/${id}`);
//     setWalkIns((prev) => prev.filter((t) => t.id !== id));
//   };

//     const callNext = async () => {
//     const res = await axios.post(
//       `${API_BASE}/walk-ins/next?clinicId=${clinicId}`
//     );
//     const called = res.data?.data;
//     if (called) {
//       setWalkIns((prev) =>
//         prev.map((t) =>
//           t.id === called.id ? called : t   // ✅ use called.id, not _id
//         )
//       );
//       return called;
//     }
//     return null;
//   };


//   const waitingTickets = walkIns.filter((t) => t.status === "WAITING");
//   const urgentTickets = waitingTickets.filter((t) => t.priority === "URGENT");

//   return (
//     <div className="page">
//       <ClinicSelector
//         clinics={clinics}
//         selectedClinicId={clinicId}
//         onSelect={(next) => setClinicId(next)}
//         loading={clinics.length === 0}
//         disabled={loading}
//       />

//       <Card
//         title="Queue controls"
//         subtitle="See the next patient at the right time"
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
//           subtitle="Capture details once, share across the team"
//         >
//           <WalkInForm onCreate={createWalkIn} clinicId={clinicId} />
//         </Card>

//         <Card
//           title="Queue playbook"
//           subtitle="A few rules that keep things calm"
//         >
//           <ul className="list">
//             <li>Confirm contact details for easy follow-ups.</li>
//             <li>Only mark urgent when a clinician is truly ready.</li>
//             <li>Update statuses quickly to keep metrics trustworthy.</li>
//           </ul>
//         </Card>
//       </div>

//       <Card
//         title="Live queue"
//         subtitle="One view for front desk and clinical teams"
//       >
//         {loading && <p className="copy">Refreshing queue…</p>}
//         {error && !loading && <p className="form-error">{error}</p>}

//         <WalkInQueue
//           tickets={walkIns}
//           onUpdateStatus={modifyWalkIn}
//           onRemove={deleteWalkInTicket}
//         />
//       </Card>
//     </div>
//   );
// }

// export default WalkInsPage;


//Version #8 :

// // src/features/walkins/pages/WalkInsPage.tsx
// import { useEffect, useState } from "react";

// import axios from "axios";
// import { Card } from "../../../components/Card";
// import { ClinicSelector } from "../../../components/ClinicSelector";
// import { WalkInControls } from "../components/WalkInControls";
// import { WalkInForm } from "../components/WalkInForm";
// import type { WalkInCreatePayload } from "../components/WalkInForm";

// import { WalkInQueue } from "../components/WalkInQueue";
// import type { WalkInTicket } from "../../../lib/operationsStore";

// import { TokenFlowWebsocketClient } from "../../../lib/websocket_refactor/tokenFlow/TokenFlowWebsocketClient";

// import { operationsStore } from "@/store/operationsStore";


// import { useOperationsStore } from "@/lib/operationsStore";

// const walkIns = useOperationsStore((state) => state.walkIns);


// computed: {
//   unifiedQueue() {
//     return operationsStore.queue;
//   }
// }

// <div>
//   <strong v-if="item.sourceType === 'APPOINTMENT'">🟦 Appt</strong>
//   <strong v-else>🟩 Walk-in</strong>
//   {{ item.patientName }}
// </div>



// const tokenFlowSocket = new TokenFlowWebsocketClient("ws://localhost:3002/ws");

// interface TokenFlowEvent {
//   type: "TOKEN_CREATED" | "TOKEN_UPDATED" | "TOKEN_DELETED" | "QUEUE_SNAPSHOT";
//   clinicId: string;
//   payload: any;
// }

// export function WalkInsPage() {
//   const [clinics, setClinics] = useState<{ code: string; name: string }[]>([]);
//   const [clinicId, setClinicId] = useState<string>("");
//   const [walkIns, setWalkIns] = useState<WalkInTicket[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

//   // 1) load clinics once
//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await axios.get(`${API_BASE}/clinics`);
//         const data = res.data?.data || [];
//         setClinics(data);
//         if (data.length > 0) setClinicId(data[0].code);
//       } catch (err) {
//         console.error("Error fetching clinics:", err);
//         setError("Failed to load clinics.");
//       }
//     })();
//   }, []);

//   // 2) helper to fetch queue for a clinic
//   const fetchWalkIns = async (id: string) => {
//     if (!id) return;
//     setLoading(true);
//     try {
//       const res = await axios.get(`${API_BASE}/walk-ins?clinicId=${id}`);
//       setWalkIns(res.data?.data || []);
//       setError(null);
//     } catch (err) {
//       console.error("Error fetching walk-ins:", err);
//       setError("Failed to load queue data.");
//       setWalkIns([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 3) whenever clinic changes → load its queue once
//   useEffect(() => {
//     if (clinicId) {
//       fetchWalkIns(clinicId);
//     }
//   }, [clinicId]);

//   // ⭐ 4) NEW: subscribe to WebSocket events for this clinic
//   // useEffect(() => {
//   //   tokenFlowSocket.connect();

//   //   const unsubscribe = tokenFlowSocket.subscribe((raw) => {
//   //     try {
//   //       const msg = raw as TokenFlowEvent;

//   //       // ignore events for other clinics
//   //       if (!msg || msg.clinicId !== clinicId) return;

//   //       if (msg.type === "TOKEN_CREATED") {
//   //         setWalkIns((prev) => {
//   //           if (prev.some((t) => t.id === msg.payload.id)) return prev;
//   //           return [...prev, msg.payload];
//   //         });
//   //       }
//   //       if (msg.type === "TOKEN_DELETED") {
//   //           setWalkIns((prev) => prev.filter((t) => t.id !== msg.payload.id));
//   //         }


//   //       if (msg.type === "TOKEN_UPDATED") {
//   //         setWalkIns((prev) =>
//   //           prev.map((t) => (t.id === msg.payload.id ? msg.payload : t))
//   //         );
//   //       }
//   //     } catch (e) {
//   //       console.error("TOKEN-FLOW: bad message", e, raw);
//   //     }
//   //   });
    

//   //   const unsubscribeStatus = tokenFlowSocket.subscribeStatus((status) => {
//   //     console.log("TOKEN-FLOW status:", status);
//   //   });

//   //   // cleanup when clinic changes / component unmounts
//   //   return () => {
//   //     unsubscribe();
//   //     unsubscribeStatus();
//   //   };
//   // }, [clinicId]); // <- re-run when clinicId changes

//   useEffect(() => {
//   tokenFlowSocket.connect();

//   const unsub = tokenFlowSocket.subscribe((msgRaw: any) => {
//   try {
//     // ⭐ Normalize old & new WS message formats
//     const msg = (() => {
//       // New format: { type, clinicId, payload }
//       if (msgRaw?.type) {
//         return msgRaw as TokenFlowEvent;
//       }

//       // Old format: { action, tokenId, ... }
//       if (msgRaw?.action) {
//         return {
//           type:
//             msgRaw.action === "token_created"
//               ? "TOKEN_CREATED"
//               : msgRaw.action === "token_updated"
//               ? "TOKEN_UPDATED"
//               : msgRaw.action === "token_deleted"
//               ? "TOKEN_DELETED"
//               : "QUEUE_SNAPSHOT",

//           clinicId: msgRaw.clinicId ?? clinicId,
//           payload: msgRaw.payload ?? { id: msgRaw.tokenId },
//         } as TokenFlowEvent;
//       }

//       // Unknown → ignore
//       return null;
//     })();

//     if (!msg) return; // TS is happy now

//     // Ignore events for other clinics
//     if (msg.clinicId !== clinicId) return;

//     switch (msg.type) {
//       case "TOKEN_CREATED":
//         setWalkIns(prev =>
//           prev.some(t => t.id === msg.payload.id) ? prev : [...prev, msg.payload]
//         );
//         break;

//       case "TOKEN_UPDATED":
//         setWalkIns(prev =>
//           prev.map(t => (t.id === msg.payload.id ? msg.payload : t))
//         );
//         break;

//       case "TOKEN_DELETED":
//         setWalkIns(prev =>
//           prev.filter(t => t.id !== msg.payload.id)
//         );
//         break;

//       case "QUEUE_SNAPSHOT":
//         if (Array.isArray(msg.payload)) setWalkIns(msg.payload);
//         break;
//     }
//   } catch (err) {
//     console.error("TOKEN-FLOW bad message", err, msgRaw);
//   }
// });


//   return () => unsub();
// }, [clinicId]);


//   // 5) normal REST handlers (still fine to keep – WS handles other tabs)
//   const createWalkIn = async (payload: WalkInCreatePayload) => {
//     const res = await axios.post(`${API_BASE}/walk-ins`, {
//       ...payload,
//       clinicId,
//     });
//     const ticket = res.data?.data;
//     if (ticket) {
//       setWalkIns((prev) => [...prev, ticket]);
//       return ticket.tokenNumber || ticket.token || "N/A";
//     }
//     throw new Error("No ticket returned.");
//   };

//   const modifyWalkIn = async (id: string, status: string) => {
//     const res = await axios.patch(`${API_BASE}/walk-ins/${id}`, { status });
//     const updated = res.data?.data;
//     setWalkIns((prev) => prev.map((t) => (t.id === id ? updated : t)));
//   };

//   const deleteWalkInTicket = async (id: string) => {
//     await axios.delete(`${API_BASE}/tokens/${id}`);
//     setWalkIns((prev) => prev.filter((t) => t.id !== id));
//   };

//   const callNext = async () => {
//     const res = await axios.post(
//       `${API_BASE}/walk-ins/next?clinicId=${clinicId}`
//     );
//     const called = res.data?.data;
//     if (called) {
//       setWalkIns((prev) =>
//         prev.map((t) => (t.id === called.id ? called : t))
//       );
//       return called;
//     }
//     return null;
//   };

//   const waitingTickets = walkIns.filter((t) => t.status === "WAITING");
//   const urgentTickets = waitingTickets.filter((t) => t.priority === "URGENT");

//   return (
//     <div className="page">
//       <ClinicSelector
//         clinics={clinics}
//         selectedClinicId={clinicId}
//         onSelect={(next) => setClinicId(next)}
//         loading={clinics.length === 0}
//         disabled={loading}
//       />

//       <Card
//         title="Queue controls"
//         subtitle="See the next patient at the right time"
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
//           subtitle="Capture details once, share across the team"
//         >
//           <WalkInForm onCreate={createWalkIn} clinicId={clinicId} />
//         </Card>

//         <Card
//           title="Queue playbook"
//           subtitle="A few rules that keep things calm"
//         >
//           <ul className="list">
//             <li>Confirm contact details for easy follow-ups.</li>
//             <li>Only mark urgent when a clinician is truly ready.</li>
//             <li>Update statuses quickly to keep metrics trustworthy.</li>
//           </ul>
//         </Card>
//       </div>

//       <Card
//         title="Live queue"
//         subtitle="One view for front desk and clinical teams"
//       >
//         {loading && <p className="copy">Refreshing queue…</p>}
//         {error && !loading && <p className="form-error">{error}</p>}

//                     {item.sourceType === "APPOINTMENT" && (
//               <span className="badge badge-blue">Appointment</span>
//             )}

//             {item.sourceType === "WALK_IN" && (
//               <span className="badge badge-green">Walk-in</span>
//             )}

//         <WalkInQueue
//           tickets={walkIns}
//           onUpdateStatus={modifyWalkIn}
//           onRemove={deleteWalkInTicket}
//         />
//       </Card>
//     </div>
//   );
// }

// export default WalkInsPage;


//version #9 :

// src/features/walkins/pages/WalkInsPage.tsx
import { useEffect, useState } from "react";
import axios from "axios";

import { Card } from "../../../components/Card";
import { ClinicSelector } from "../../../components/ClinicSelector";
import { WalkInControls } from "../components/WalkInControls";
import { WalkInForm } from "../components/WalkInForm";
import type { WalkInCreatePayload } from "../components/WalkInForm";

import { WalkInQueue } from "../components/WalkInQueue";
import type { WalkInTicket } from "../../../lib/operationsStore";

import { TokenFlowWebsocketClient } from "../../../lib/websocket_refactor/tokenFlow/TokenFlowWebsocketClient";

const tokenFlowSocket = new TokenFlowWebsocketClient("ws://localhost:3002/ws");

interface TokenFlowEvent {
  type: "TOKEN_CREATED" | "TOKEN_UPDATED" | "TOKEN_DELETED" | "QUEUE_SNAPSHOT";
  clinicId: string;
  payload: any;
}

export function WalkInsPage() {
  const [clinics, setClinics] = useState<{ code: string; name: string }[]>([]);
  const [clinicId, setClinicId] = useState<string>("");

  // local state — unchanged UI logic
  const [walkIns, setWalkIns] = useState<WalkInTicket[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  // 1) Load clinics
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${API_BASE}/clinics`);
        const data = res.data?.data || [];
        setClinics(data);
        if (data.length > 0) setClinicId(data[0].code);
      } catch (err) {
        console.error("Error fetching clinics:", err);
        setError("Failed to load clinics.");
      }
    })();
  }, []);

  // 2) Load walk-ins for clinic
  const fetchWalkIns = async (id: string) => {
    if (!id) return;

    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/walk-ins?clinicId=${id}`);
      setWalkIns(res.data?.data || []);
      setError(null);
    } catch (err) {
      console.error("Error fetching walk-ins:", err);
      setError("Failed to load queue data.");
      setWalkIns([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (clinicId) fetchWalkIns(clinicId);
  }, [clinicId]);

  // 3) WebSocket subscription
  useEffect(() => {
    tokenFlowSocket.connect();

    const unsub = tokenFlowSocket.subscribe((msgRaw: any) => {
      try {
        const msg = (() => {
          if (msgRaw?.type) return msgRaw as TokenFlowEvent;

          if (msgRaw?.action) {
            return {
              type:
                msgRaw.action === "token_created"
                  ? "TOKEN_CREATED"
                  : msgRaw.action === "token_updated"
                  ? "TOKEN_UPDATED"
                  : msgRaw.action === "token_deleted"
                  ? "TOKEN_DELETED"
                  : "QUEUE_SNAPSHOT",
              clinicId: msgRaw.clinicId ?? clinicId,
              payload: msgRaw.payload ?? { id: msgRaw.tokenId },
            } as TokenFlowEvent;
          }

          return null;
        })();

        if (!msg) return;
        if (msg.clinicId !== clinicId) return;

        switch (msg.type) {
          case "TOKEN_CREATED":
            setWalkIns((prev) =>
              prev.some((t) => t.id === msg.payload.id)
                ? prev
                : [...prev, msg.payload]
            );
            break;

          case "TOKEN_UPDATED":
            setWalkIns((prev) =>
              prev.map((t) => (t.id === msg.payload.id ? msg.payload : t))
            );
            break;

          case "TOKEN_DELETED":
            setWalkIns((prev) =>
              prev.filter((t) => t.id !== msg.payload.id)
            );
            break;

          case "QUEUE_SNAPSHOT":
            if (Array.isArray(msg.payload)) setWalkIns(msg.payload);
            break;
        }
      } catch (err) {
        console.error("TOKEN-FLOW bad message", err, msgRaw);
      }
    });

    return () => unsub();
  }, [clinicId]);

  // 4) REST handlers (unchanged UI)
  const createWalkIn = async (payload: WalkInCreatePayload) => {
    const res = await axios.post(`${API_BASE}/walk-ins`, {
      ...payload,
      clinicId,
    });

    const ticket = res.data?.data;
    if (!ticket) throw new Error("No ticket returned.");

    setWalkIns((prev) => [...prev, ticket]);
    return ticket.tokenNumber || ticket.token || "N/A";
  };

  const modifyWalkIn = async (id: string, status: string) => {
    const res = await axios.patch(`${API_BASE}/walk-ins/${id}`, { status });
    const updated = res.data?.data;

    setWalkIns((prev) =>
      prev.map((t) => (t.id === id ? updated : t))
    );
  };

  const deleteWalkInTicket = async (id: string) => {
    await axios.delete(`${API_BASE}/tokens/${id}`);

    setWalkIns((prev) => prev.filter((t) => t.id !== id));
  };

  const callNext = async () => {
    const res = await axios.post(
      `${API_BASE}/walk-ins/next?clinicId=${clinicId}`
    );
    const called = res.data?.data;

    if (called) {
      setWalkIns((prev) =>
        prev.map((t) => (t.id === called.id ? called : t))
      );
      return called;
    }
    return null;
  };

  const waitingTickets = walkIns.filter((t) => t.status === "WAITING");
  const urgentTickets = waitingTickets.filter((t) => t.priority === "URGENT");

  return (
    <div className="page">
      <ClinicSelector
        clinics={clinics}
        selectedClinicId={clinicId}
        onSelect={(next) => setClinicId(next)}
        loading={clinics.length === 0}
        disabled={loading}
      />

      <Card title="Queue controls" subtitle="See the next patient at the right time">
        <WalkInControls
          waitingCount={waitingTickets.length}
          urgentCount={urgentTickets.length}
          onCallNext={callNext}
        />
      </Card>

      <div className="layout-grid">
        <Card title="Issue new token" subtitle="Capture details once, share across the team">
          <WalkInForm onCreate={createWalkIn} clinicId={clinicId} />
        </Card>

        <Card title="Queue playbook" subtitle="A few rules that keep things calm">
          <ul className="list">
            <li>Confirm contact details for easy follow-ups.</li>
            <li>Only mark urgent when a clinician is truly ready.</li>
            <li>Update statuses quickly to keep metrics trustworthy.</li>
          </ul>
        </Card>
      </div>

      <Card title="Live queue" subtitle="One view for front desk and clinical teams">
        {loading && <p className="copy">Refreshing queue…</p>}
        {error && !loading && <p className="form-error">{error}</p>}

        {/* ⚠️ Your UI badges were invalid JSX here. They cannot live inside this list.
            BUT since you want UI unchanged, I keep them as comments.
            Actual rendering MUST occur inside WalkInQueue where 'item' exists. */}

        {/* 
        {item.sourceType === "APPOINTMENT" && (
          <span className="badge badge-blue">Appointment</span>
        )}

        {item.sourceType === "WALK_IN" && (
          <span className="badge badge-green">Walk-in</span>
        )}
        */}

        <WalkInQueue
          tickets={walkIns}
          onUpdateStatus={modifyWalkIn}
          onRemove={deleteWalkInTicket}
        />
      </Card>
    </div>
  );
}

export default WalkInsPage;
