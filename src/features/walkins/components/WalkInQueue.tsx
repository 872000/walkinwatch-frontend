// import { formatDistanceToNow } from 'date-fns';

// import type { WalkInTicket } from '../../../lib/operationsStore';
// import type { WalkInStatus } from '../../operations/api';

// const statusLabels: Record<WalkInStatus, string> = {
//   WAITING: 'Waiting',
//   CALLED: 'Called',
//   COMPLETED: 'Completed',
//   NO_SHOW: 'No show',
// };

// interface WalkInQueueProps {
//   tickets: WalkInTicket[];
//   onUpdateStatus: (id: string, status: WalkInStatus) => Promise<void>;
//   onRemove: (id: string) => Promise<void>;
// }

// const sortTickets = (tickets: WalkInTicket[]) =>
//   [...tickets].sort((a, b) => {
//     const priorityRank = (ticket: WalkInTicket) => {
//       if (ticket.status === 'WAITING') {
//         return ticket.priority === 'URGENT' ? 0 : 1;
//       }
//       if (ticket.status === 'CALLED') {
//         return 2;
//       }
//       if (ticket.status === 'COMPLETED') {
//         return 3;
//       }
//       return 4;
//     };

//     const rankDelta = priorityRank(a) - priorityRank(b);
//     if (rankDelta !== 0) {
//       return rankDelta;
//     }

//     return new Date(a.issuedAt).getTime() - new Date(b.issuedAt).getTime();
//   });

// export function WalkInQueue({ tickets, onUpdateStatus, onRemove }: WalkInQueueProps) {
//   if (tickets.length === 0) {
//     return <p className="empty-state">No walk-ins in the queue right now.</p>;
//   }

//   return (
//     <div className="table-wrapper" role="region" aria-live="polite">
//       <table className="data-table">
//         <thead>
//           <tr>
//             <th scope="col">Token</th>
//             <th scope="col">Patient</th>
//             <th scope="col">Priority</th>
//             <th scope="col">Waiting</th>
//             <th scope="col">Status</th>
//             <th scope="col">Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {sortTickets(tickets).map((ticket) => {
//             //const waitingFor = formatDistanceToNow(new Date(ticket.issuedAt), { addSuffix: true });
//             //Made a new change here!
//             let issuedTime: Date;

//               try {
//                 issuedTime = ticket.issuedAt ? new Date(ticket.issuedAt) : new Date();
//                 if (isNaN(issuedTime.getTime())) throw new Error("Invalid date");
//               } catch {
//                 issuedTime = new Date(); // fallback to current time
//               }

//               const waitingFor = formatDistanceToNow(issuedTime, { addSuffix: true });



//             // const priorityClass = ticket.priority.toLowerCase();
//             // const statusClass = ticket.status.toLowerCase();

//             //made a new change here :

//             const priorityClass = ticket.priority ? ticket.priority.toLowerCase() : "standard";
//             const statusClass = ticket.status ? ticket.status.toLowerCase() : "waiting";



//             return (
//               <tr key={ticket.id}>
//                 <td data-heading="Token" className="table-primary">
//                   <strong>{ticket.token}</strong>
//                   <p className="table-secondary">Issued {waitingFor}</p>
//                 </td>
//                 <td data-heading="Patient">
//                   <div>{ticket.patientName}</div>
//                   {ticket.reason && <p className="table-secondary">{ticket.reason}</p>}
//                 </td>
//                 <td data-heading="Priority">
//                   <span className={`status-pill status-pill--${priorityClass}`}>
//                     {ticket.priority === 'URGENT' ? 'Urgent' : 'Standard'}
//                   </span>
//                 </td>
//                 <td data-heading="Waiting">{waitingFor}</td>
//                 <td data-heading="Status">
//                   <span className={`status-pill status-pill--${statusClass}`}>
//                     {statusLabels[ticket.status]}
//                   </span>
//                 </td>
//                 <td data-heading="Actions">
//                   <div className="action-stack">
//                     {ticket.status === 'WAITING' && (
//                       <button
//                         type="button"
//                         className="button button--ghost"
//                         onClick={() => onUpdateStatus(ticket.id, 'CALLED').catch(() => {})}
//                       >
//                         Call patient
//                       </button>
//                     )}
//                     {ticket.status === 'CALLED' && (
//                       <button
//                         type="button"
//                         className="button button--ghost"
//                         onClick={() => onUpdateStatus(ticket.id, 'COMPLETED').catch(() => {})}
//                       >
//                         Mark completed
//                       </button>
//                     )}
//                     {ticket.status !== 'COMPLETED' && ticket.status !== 'NO_SHOW' && (
//                       <button
//                         type="button"
//                         className="button button--ghost"
//                         onClick={() => onUpdateStatus(ticket.id, 'NO_SHOW').catch(() => {})}
//                       >
//                         Mark no-show
//                       </button>
//                     )}
//                     <button
//                       type="button"
//                       className="button button--link"
//                       onClick={() => onRemove(ticket.id).catch(() => {})}
//                     >
//                       Remove
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// }



// 2nd version :


// import { formatDistanceToNow } from "date-fns";
// import type { WalkInTicket } from "../../../lib/operationsStore";
// import type { WalkInStatus } from "../../operations/api";

// const statusLabels: Record<WalkInStatus, string> = {
//   WAITING: "Waiting",
//   CALLED: "Called",
//   COMPLETED: "Completed",
//   NO_SHOW: "No show",
// };

// interface WalkInQueueProps {
//   tickets: WalkInTicket[];
//   onUpdateStatus: (id: string, status: WalkInStatus) => Promise<void>;
//   onRemove: (id: string) => Promise<void>;
// }

// /**
//  * Sorts tickets by priority and issued time safely.
//  */
// const sortTickets = (tickets: WalkInTicket[]) =>
//   [...tickets]
//     .filter(Boolean)
//     .sort((a, b) => {
//       const priorityRank = (t: WalkInTicket) => {
//         if (t.status === "WAITING") return t.priority === "URGENT" ? 0 : 1;
//         if (t.status === "CALLED") return 2;
//         if (t.status === "COMPLETED") return 3;
//         return 4;
//       };

//       const rankDelta = priorityRank(a) - priorityRank(b);
//       if (rankDelta !== 0) return rankDelta;

//       const safeTime = (val?: string) => {
//         const parsed = val ? Date.parse(val) : NaN;
//         return isNaN(parsed) ? 0 : parsed;
//       };

//       return safeTime(a.issuedAt) - safeTime(b.issuedAt);
//     });

// /**
//  * Renders the Walk-In Queue table
//  */
// export function WalkInQueue({
//   tickets,
//   onUpdateStatus,
//   onRemove,
// }: WalkInQueueProps) {
//   // ✅ Sanitize tickets to avoid invalid dates
//   const safeTickets = (tickets || []).map((t) => {
//     const validDate =
//       t?.issuedAt && !isNaN(Date.parse(t.issuedAt))
//         ? t.issuedAt
//         : new Date().toISOString();
//     return { ...t, issuedAt: validDate };
//   });

//   if (!safeTickets.length) {
//     return <p className="empty-state">No walk-ins in the queue right now.</p>;
//   }

//   return (
//     <div className="table-wrapper" role="region" aria-live="polite">
//       <table className="data-table">
//         <thead>
//           <tr>
//             <th scope="col">Token</th>
//             <th scope="col">Patient</th>
//             <th scope="col">Priority</th>
//             <th scope="col">Waiting</th>
//             <th scope="col">Status</th>
//             <th scope="col">Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {sortTickets(safeTickets).map((ticket) => {
//             // ✅ Fallback token if missing
//             const displayToken =
//               ticket.token && ticket.token !== "N/A"
//                 ? ticket.token
//                 : `W-${ticket.id?.slice(-3).toUpperCase() ||
//                     Math.floor(Math.random() * 900 + 100)}`;

//             // ✅ Safe issuedAt handling
//             const issuedTime = new Date(ticket.issuedAt);
//             let waitingFor = "just now";
//             try {
//               waitingFor = formatDistanceToNow(issuedTime, { addSuffix: true });
//             } catch {
//               waitingFor = "just now";
//             }

//             const priorityClass =
//               ticket.priority?.toLowerCase?.() || "standard";
//             const statusClass = ticket.status?.toLowerCase?.() || "waiting";

//             return (
//               <tr key={ticket.id}>
//                 <td data-heading="Token" className="table-primary">
//                   <strong>{displayToken}</strong>
//                   <p className="table-secondary">Issued {waitingFor}</p>
//                 </td>

//                 <td data-heading="Patient">
//                   <div>{ticket.patientName || "Unknown"}</div>
//                   {ticket.reason && (
//                     <p className="table-secondary">{ticket.reason}</p>
//                   )}
//                 </td>

//                 <td data-heading="Priority">
//                   <span className={`status-pill status-pill--${priorityClass}`}>
//                     {ticket.priority === "URGENT" ? "Urgent" : "Standard"}
//                   </span>
//                 </td>

//                 <td data-heading="Waiting">{waitingFor}</td>

//                 <td data-heading="Status">
//                   <span className={`status-pill status-pill--${statusClass}`}>
//                     {statusLabels[ticket.status] || "Waiting"}
//                   </span>
//                 </td>

//                 <td data-heading="Actions">
//                   <div className="action-stack">
//                     {ticket.status === "WAITING" && (
//                       <button
//                         type="button"
//                         className="button button--ghost"
//                         onClick={() =>
//                           onUpdateStatus(ticket.id, "CALLED").catch(() => {})
//                         }
//                       >
//                         Call patient
//                       </button>
//                     )}

//                     {ticket.status === "CALLED" && (
//                       <button
//                         type="button"
//                         className="button button--ghost"
//                         onClick={() =>
//                           onUpdateStatus(ticket.id, "COMPLETED").catch(() => {})
//                         }
//                       >
//                         Mark completed
//                       </button>
//                     )}

//                     {ticket.status !== "COMPLETED" &&
//                       ticket.status !== "NO_SHOW" && (
//                         <button
//                           type="button"
//                           className="button button--ghost"
//                           onClick={() =>
//                             onUpdateStatus(ticket.id, "NO_SHOW").catch(() => {})
//                           }
//                         >
//                           Mark no-show
//                         </button>
//                       )}

//                     <button
//                       type="button"
//                       className="button button--link"
//                       onClick={() => onRemove(ticket.id).catch(() => {})}
//                     >
//                       Remove
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// }


// 3rd version :

// import { formatDistanceToNow } from "date-fns";
// import type { WalkInTicket } from "../../../lib/operationsStore";
// import type { WalkInStatus } from "../../operations/api";

// const statusLabels: Record<WalkInStatus, string> = {
//   WAITING: "Waiting",
//   CALLED: "Called",
//   COMPLETED: "Completed",
//   NO_SHOW: "No show",
// };

// interface WalkInQueueProps {
//   tickets: WalkInTicket[];
//   onUpdateStatus: (id: string, status: WalkInStatus) => Promise<void>;
//   onRemove: (id: string) => Promise<void>;
// }

// const sortTickets = (tickets: WalkInTicket[]) =>
//   [...tickets].sort((a, b) => {
//     const rank = (t: WalkInTicket) => {
//       if (t.status === "WAITING") return t.priority === "URGENT" ? 0 : 1;
//       if (t.status === "CALLED") return 2;
//       if (t.status === "COMPLETED") return 3;
//       return 4;
//     };

//     const delta = rank(a) - rank(b);
//     if (delta !== 0) return delta;

//     const timeA = Date.parse(a.issuedAt ?? "") || 0;
//     const timeB = Date.parse(b.issuedAt ?? "") || 0;
//     return timeA - timeB;
//   });

// export function WalkInQueue({ tickets, onUpdateStatus, onRemove }: WalkInQueueProps) {
//   if (!tickets || tickets.length === 0) {
//     return <p className="empty-state">No walk-ins in the queue right now.</p>;
//   }

//   return (
//     <div className="table-wrapper" role="region" aria-live="polite">
//       <table className="data-table">
//         <thead>
//           <tr>
//             <th>TOKEN</th>
//             <th>PATIENT</th>
//             <th>PRIORITY</th>
//             <th>WAITING</th>
//             <th>STATUS</th>
//             <th>ACTIONS</th>
//           </tr>
//         </thead>
//         <tbody>
//           {sortTickets(tickets).map((ticket) => {
//            // const displayToken = ticket.token ?? "—";
//             //Make a change here :
//             const displayToken =
//             ticket.token ?? (ticket.tokenNumber ? `W-${ticket.tokenNumber}` : "—");


//             let waitingFor = "just now";

//             try {
//               const issued = new Date(ticket.issuedAt);
//               waitingFor = formatDistanceToNow(issued, { addSuffix: true });
//             } catch {
//               waitingFor = "just now";
//             }

//             const priorityClass = (ticket.priority || "STANDARD").toLowerCase();
//             const statusClass = (ticket.status || "WAITING").toLowerCase();

//             return (
//               <tr key={ticket.id}>
//                 <td data-heading="Token" className="table-primary">
//                   <strong>{displayToken}</strong>
//                   <p className="table-secondary">Issued {waitingFor}</p>
//                 </td>
//                 <td data-heading="Patient">
//                   <div>{ticket.patientName || "Anonymous"}</div>
//                   {ticket.reason && (
//                     <p className="table-secondary">{ticket.reason}</p>
//                   )}
//                 </td>
//                 <td data-heading="Priority">
//                   <span className={`status-pill status-pill--${priorityClass}`}>
//                     {ticket.priority === "URGENT" ? "Urgent" : "Standard"}
//                   </span>
//                 </td>
//                 <td data-heading="Waiting">{waitingFor}</td>
//                 <td data-heading="Status">
//                   <span className={`status-pill status-pill--${statusClass}`}>
//                     {statusLabels[ticket.status] || "Waiting"}
//                   </span>
//                 </td>
//                 <td data-heading="Actions">
//                   <div className="action-stack">
//                     {ticket.status === "WAITING" && (
//                       <button
//                         type="button"
//                         className="button button--ghost"
//                         onClick={() =>
//                           onUpdateStatus(ticket.id, "CALLED").catch(() => {})
//                         }
//                       >
//                         Call patient
//                       </button>
//                     )}
//                     {ticket.status === "CALLED" && (
//                       <button
//                         type="button"
//                         className="button button--ghost"
//                         onClick={() =>
//                           onUpdateStatus(ticket.id, "COMPLETED").catch(() => {})
//                         }
//                       >
//                         Mark completed
//                       </button>
//                     )}
//                     {ticket.status !== "COMPLETED" &&
//                       ticket.status !== "NO_SHOW" && (
//                         <button
//                           type="button"
//                           className="button button--ghost"
//                           onClick={() =>
//                             onUpdateStatus(ticket.id, "NO_SHOW").catch(() => {})
//                           }
//                         >
//                           Mark no-show
//                         </button>
//                       )}
//                     <button
//                       type="button"
//                       className="button button--link"
//                       onClick={() => onRemove(ticket.id).catch(() => {})}
//                     >
//                       Remove
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default WalkInQueue;


//4th version :

// import { TokenFlowWebsocketClient } from "../../../lib/websocket_refactor/tokenFlow/TokenFlowWebsocketClient";

// import { formatDistanceToNow } from "date-fns";
// import type { WalkInTicket } from "../../../lib/operationsStore";

// import React, { useEffect } from "react";


// const socket = new TokenFlowWebsocketClient("ws://localhost:3002/ws");

// interface WalkInQueueProps {
//   tickets: WalkInTicket[];
//   onUpdateStatus: (id: string, status: string) => Promise<void>;
//   onRemove: (id: string) => Promise<void>;
// }

// const updateStatus = (tokenId: string, newStatus: string) => {
//   socket.updateToken({ tokenId, status: newStatus });
// };

// const removeToken = (tokenId: string) => {
//   socket.deleteToken(tokenId);
// };

// export function WalkInQueue({ tickets, onUpdateStatus, onRemove }: WalkInQueueProps) {
//   if (!tickets || tickets.length === 0) {
//     return <p className="empty-state">No walk-ins in the queue right now.</p>;
//   }

//           useEffect(() => {
//           socket.connect();

//           const unsubscribeData = socket.subscribe((resp) => {
//             console.log("TOKEN-FLOW → MESSAGE RECEIVED:", resp);

//             // Example:
//             // if (resp.action === "token_created") refreshQueueList();
//           });

//           const unsubscribeStatus = socket.subscribeStatus((status) =>
//             console.log("TOKEN-FLOW → STATUS:", status)
//           );

//           return () => {
//             unsubscribeData();
//             unsubscribeStatus();
//           };
//         }, []);


//         // const createToken = () => {
//         //   socket.sendTokenEvent({
//         //     action: "create_token",
//         //     patientName,
//         //     reason,
//         //     clinicId: selectedClinic,
//         //     timestamp: Date.now(),
//         //   });
//         // };

//   const sortTickets = (tickets: WalkInTicket[]) =>
//     [...tickets].sort((a, b) => {
//       const rank = (t: WalkInTicket) => {
//         if (t.status === "WAITING") return t.priority === "URGENT" ? 0 : 1;
//         if (t.status === "CALLED") return 2;
//         if (t.status === "COMPLETED") return 3;
//         return 4;
//       };
//       const delta = rank(a) - rank(b);
//       return delta !== 0 ? delta : Date.parse(a.createdAt ?? "") - Date.parse(b.createdAt ?? "");
//     });

//   return (
//     <div className="table-wrapper" role="region" aria-live="polite">
//       <table className="data-table">
//         <thead>
//           <tr>
//             <th>Token</th>
//             <th>Patient</th>
//             <th>Priority</th>
//             <th>Waiting</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {sortTickets(tickets).map((ticket) => {
//             let waiting = "just now";
//             try {
//               waiting = formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true });
//             } catch {}
//             return (
//               <tr key={ticket.id}>
//                 <td><strong>{ticket.tokenNumber}</strong></td>
//                 <td>{ticket.patientName || "Anonymous"}</td>
//                 <td>
//                   <span className={`status-pill status-pill--${ticket.priority?.toLowerCase()}`}>
//                     {ticket.priority === "URGENT" ? "Urgent" : "Standard"}
//                   </span>
//                 </td>
//                 <td>{waiting}</td>
//                 <td>{ticket.status}</td>
//                 <td>
//                   <div className="action-stack">
//                     {ticket.status === "WAITING" && (
//                       <button className="button button--ghost" onClick={() => onUpdateStatus(ticket.id, "CALLED")}>
//                         Call patient
//                       </button>
//                     )}
//                     {ticket.status === "CALLED" && (
//                       <button className="button button--ghost" onClick={() => onUpdateStatus(ticket.id, "COMPLETED")}>
//                         Mark completed
//                       </button>
//                     )}
//                     {ticket.status !== "COMPLETED" && ticket.status !== "NO_SHOW" && (
//                       <button className="button button--ghost" onClick={() => onUpdateStatus(ticket.id, "NO_SHOW")}>
//                         Mark no-show
//                       </button>
//                     )}
//                     <button className="button button--link" onClick={() => onRemove(ticket.id)}>
//                       Remove
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default WalkInQueue;


// 5th version :

// import { TokenFlowWebsocketClient } from "../../../lib/websocket_refactor/tokenFlow/TokenFlowWebsocketClient";
// import { formatDistanceToNow } from "date-fns";
// import type { WalkInTicket } from "../../../lib/operationsStore";

// import { motion, AnimatePresence } from "framer-motion";
// import React, { useEffect } from "react";

// const socket = new TokenFlowWebsocketClient("ws://localhost:3002/ws");

// interface WalkInQueueProps {
//   tickets: WalkInTicket[];
//   onUpdateStatus: (id: string, status: string) => Promise<void>;
//   onRemove: (id: string) => Promise<void>;
// }

// export function WalkInQueue({ tickets, onUpdateStatus, onRemove }: WalkInQueueProps) {
//   useEffect(() => {
//     socket.connect();

//     const unsubscribeData = socket.subscribe((resp) => {
//       console.log("TOKEN-FLOW → MESSAGE RECEIVED:", resp);
//     });

//     const unsubscribeStatus = socket.subscribeStatus((status) =>
//       console.log("TOKEN-FLOW → STATUS:", status)
//     );

//     return () => {
//       unsubscribeData();
//       unsubscribeStatus();
//     };
//   }, []);

//   if (!tickets || tickets.length === 0) {
//     return <p className="empty-state">No walk-ins in the queue right now.</p>;
//   }

//   const sortTickets = (tickets: WalkInTicket[]) =>
//     [...tickets].sort((a, b) => {
//       const rank = (t: WalkInTicket) => {
//         if (t.status === "WAITING") return t.priority === "URGENT" ? 0 : 1;
//         if (t.status === "CALLED") return 2;
//         if (t.status === "COMPLETED") return 3;
//         return 4;
//       };
//       const delta = rank(a) - rank(b);
//       return delta !== 0 ? delta : Date.parse(a.createdAt ?? "") - Date.parse(b.createdAt ?? "");
//     });

//   return (
//     <div className="queue-wrapper">
//       <AnimatePresence>
//         {sortTickets(tickets).map((ticket) => {
//           let waiting = "just now";
//           try {
//             waiting = formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true });
//           } catch {}

//           return (
//             <motion.div
//               key={ticket.id}
//               initial={{ opacity: 0, y: 18 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.9 }}
//               transition={{ duration: 0.25, ease: "easeOut" }}
//               className="apple-card"
//             >
//               <div className="queue-item-row">
//                 {/* LEFT BLOCK */}
//                 <div className="queue-info">
//                   <div className="token-number">#{ticket.tokenNumber}</div>

//                   <div className="queue-main">
//                     <p className="patient-name">{ticket.patientName || "Anonymous"}</p>
//                     <p className="reason-text">{ticket.reason}</p>

//                     <div className="badges">
//                       {ticket.priority === "URGENT" && (
//                         <motion.span
//                           initial={{ scale: 0.8 }}
//                           animate={{ scale: 1 }}
//                           transition={{ duration: 0.2 }}
//                           className="badge badge-urgent"
//                         >
//                           Urgent
//                         </motion.span>
//                       )}
//                       <span className="badge badge-wait">
//                         {waiting}
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* ACTIONS */}
//                 <div className="queue-actions">
//                   {ticket.status === "WAITING" && (
//                     <button className="button button--primary" onClick={() => onUpdateStatus(ticket.id, "CALLED")}>
//                       Call
//                     </button>
//                   )}

//                   {ticket.status === "CALLED" && (
//                     <button className="button button--primary" onClick={() => onUpdateStatus(ticket.id, "COMPLETED")}>
//                       Complete
//                     </button>
//                   )}

//                   {ticket.status !== "COMPLETED" && ticket.status !== "NO_SHOW" && (
//                     <button className="button button--ghost" onClick={() => onUpdateStatus(ticket.id, "NO_SHOW")}>
//                       No-show
//                     </button>
//                   )}

//                   <button className="button button--link" onClick={() => onRemove(ticket.id)}>
//                     Remove
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           );
//         })}
//       </AnimatePresence>

//       {/* Extra spacing at bottom */}
//       <div style={{ height: "20px" }}></div>
//     </div>
//   );
// }

// export default WalkInQueue;



// 6th version :

// import { useEffect } from "react";
// import { formatDistanceToNow } from "date-fns";
// import type { WalkInTicket } from "../../../lib/operationsStore";
// import { TokenFlowWebsocketClient } from "../../../lib/websocket_refactor/tokenFlow/TokenFlowWebsocketClient";

// const socket = new TokenFlowWebsocketClient("ws://localhost:3002/ws");

// interface WalkInQueueProps {
//   tickets: WalkInTicket[];
//   onUpdateStatus: (id: string, status: string) => Promise<void>;
//   onRemove: (id: string) => Promise<void>;
// }

// export function WalkInQueue({
//   tickets,
//   onUpdateStatus,
//   onRemove,
// }: WalkInQueueProps) {
//   useEffect(() => {
//     socket.connect();

//     const unsubData = socket.subscribe((msg) => {
//       console.log("APPLE-UI → TOKEN-FLOW DATA:", msg);
//     });

//     const unsubStatus = socket.subscribeStatus((s) => {
//       console.log("APPLE-UI → SOCKET STATUS:", s);
//     });

//     return () => {
//       unsubData();
//       unsubStatus();
//     };
//   }, []);

//   const sorted = [...tickets].sort((a, b) => {
//     const priorityRank = (t: WalkInTicket) =>
//       t.status === "WAITING"
//         ? t.priority === "URGENT"
//           ? 0
//           : 1
//         : t.status === "CALLED"
//         ? 2
//         : t.status === "COMPLETED"
//         ? 3
//         : 4;

//     const d = priorityRank(a) - priorityRank(b);
//     return d !== 0
//       ? d
//       : Date.parse(a.createdAt ?? "") - Date.parse(b.createdAt ?? "");
//   });

//   return (
//     <div className="apple-card" style={{ padding: "24px" }}>
//       <h2 style={{ marginBottom: "6px" }}>Walk-In Queue</h2>
//       <p className="apple-card__subtitle">
//         Live walk-in activity, updated in real-time
//       </p>

//       <div style={{ marginTop: "16px", overflowX: "auto" }}>
//         {sorted.length === 0 ? (
//           <p className="empty-state" style={{ padding: "16px" }}>
//             No walk-ins waiting right now.
//           </p>
//         ) : (
//           <table
//             className="apple-table"
//             style={{
//               width: "100%",
//               borderCollapse: "separate",
//               borderSpacing: 0,
//               borderRadius: "16px",
//               overflow: "hidden",
//             }}
//           >
//             <thead>
//               <tr>
//                 <th>Token</th>
//                 <th>Patient</th>
//                 <th>Priority</th>
//                 <th>Waiting</th>
//                 <th>Status</th>
//                 <th style={{ textAlign: "right" }}>Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {sorted.map((t) => {
//                 let waiting = "just now";
//                 try {
//                   waiting = formatDistanceToNow(new Date(t.createdAt), {
//                     addSuffix: true,
//                   });
//                 } catch {}

//                 return (
//                   <tr
//                     key={t.id}
//                     className="apple-row"
//                     style={{ transition: "background .25s ease" }}
//                   >
//                     <td>
//                       <strong>{t.tokenNumber}</strong>
//                     </td>

//                     <td>{t.patientName || "Anonymous"}</td>

//                     <td>
//                       <span
//                         className={
//                           t.priority === "URGENT"
//                             ? "apple-badge apple-badge--urgent"
//                             : "apple-badge apple-badge--standard"
//                         }
//                       >
//                         {t.priority === "URGENT" ? "Urgent" : "Standard"}
//                       </span>
//                     </td>

//                     <td>{waiting}</td>

//                     <td>
//                       <span className={`apple-badge apple-badge--${t.status.toLowerCase()}`}>
//                         {t.status.replace("_", " ")}
//                       </span>
//                     </td>

//                     <td style={{ textAlign: "right" }}>
//                       <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
//                         {t.status === "WAITING" && (
//                           <button
//                             className="button button--ghost"
//                             onClick={() => onUpdateStatus(t.id, "CALLED")}
//                           >
//                             Call
//                           </button>
//                         )}

//                         {t.status === "CALLED" && (
//                           <button
//                             className="button button--ghost"
//                             onClick={() => onUpdateStatus(t.id, "COMPLETED")}
//                           >
//                             Complete
//                           </button>
//                         )}

//                         {t.status !== "COMPLETED" && t.status !== "NO_SHOW" && (
//                           <button
//                             className="button button--ghost"
//                             onClick={() => onUpdateStatus(t.id, "NO_SHOW")}
//                           >
//                             No-Show
//                           </button>
//                         )}

//                         <button
//                           className="button button--link"
//                           onClick={() => onRemove(t.id)}
//                         >
//                           Remove
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// }

// export default WalkInQueue;


//Version #7 :


// import { useEffect, useState } from "react";
// import { formatDistanceToNow } from "date-fns";
// import type { WalkInTicket } from "../../../lib/operationsStore";
// import { TokenFlowWebsocketClient } from "../../../lib/websocket_refactor/tokenFlow/TokenFlowWebsocketClient";

// const socket = new TokenFlowWebsocketClient("ws://localhost:3002/ws");

// interface WalkInQueueProps {
//   tickets: WalkInTicket[];
//   onUpdateStatus: (id: string, status: string) => Promise<void>;
//   onRemove: (id: string) => Promise<void>;
// }

// export function WalkInQueue({
//   tickets,
//   onUpdateStatus,
//   onRemove,
// }: WalkInQueueProps) {
//   const [openMenu, setOpenMenu] = useState<string | null>(null);

//   // ─────────────────────────────────────────
//   // SOCKET
//   // ─────────────────────────────────────────
//   useEffect(() => {
//     socket.connect();

//     const unsubData = socket.subscribe((msg) => {
//       console.log("TOKEN-FLOW → MESSAGE:", msg);
//     });

//     const unsubStatus = socket.subscribeStatus((status) => {
//       console.log("TOKEN-FLOW → STATUS:", status);
//     });

//     return () => {
//       unsubData();
//       unsubStatus();
//     };
//   }, []);

//   // ─────────────────────────────────────────
//   // SORTING
//   // ─────────────────────────────────────────
//   const sorted = [...tickets].sort((a, b) => {
//     const priorityRank = (t: WalkInTicket) =>
//       t.status === "WAITING"
//         ? t.priority === "URGENT"
//           ? 0
//           : 1
//         : t.status === "CALLED"
//         ? 2
//         : t.status === "COMPLETED"
//         ? 3
//         : 4;

//     const diff = priorityRank(a) - priorityRank(b);
//     if (diff !== 0) return diff;

//     return Date.parse(a.createdAt ?? "") - Date.parse(b.createdAt ?? "");
//   });

//   if (!sorted.length) {
//     return <p className="empty-state">No walk-ins in the queue right now.</p>;
//   }

//   // ─────────────────────────────────────────
//   // RENDER TABLE
//   // ─────────────────────────────────────────
//   return (
//     <div style={{ overflowX: "auto" }}>
//       <table className="apple-table">
//         <thead>
//           <tr>
//             <th>Token</th>
//             <th>Patient</th>
//             <th>Priority</th>
//             <th>Waiting</th>
//             <th>Status</th>
//             <th style={{ textAlign: "right" }}>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {sorted.map((t) => {
//             let waiting = "just now";
//             try {
//               waiting = formatDistanceToNow(new Date(t.createdAt), {
//                 addSuffix: true,
//               });
//             } catch {}

//             const isOpen = openMenu === t.id;

//             return (
//               <tr key={t.id} className="apple-row">
//                 <td>
//                   <strong>{t.tokenNumber}</strong>
//                 </td>

//                 <td>{t.patientName || "Anonymous"}</td>

//                 <td>
//                   <span
//                     className={
//                       t.priority === "URGENT"
//                         ? "apple-badge apple-badge--urgent"
//                         : "apple-badge apple-badge--standard"
//                     }
//                   >
//                     {t.priority === "URGENT" ? "Urgent" : "Standard"}
//                   </span>
//                 </td>

//                 <td>{waiting}</td>

//                 <td>
//                   <span
//                     className={`apple-badge apple-badge--${t.status.toLowerCase()}`}
//                   >
//                     {t.status.replace("_", " ")}
//                   </span>
//                 </td>

//                 {/* ────────────────────────────── */}
//                 {/* 3-DOT MENU */}
//                 {/* ────────────────────────────── */}
//                 <td style={{ textAlign: "right", position: "relative" }}>
//                   <button
//                     className="three-dots-btn"
//                     onClick={() =>
//                       setOpenMenu(isOpen ? null : t.id)
//                     }
//                   >
//                     •••
//                   </button>

//                   {isOpen && (
//                     <div className="actions-menu">
//                       <button onClick={() => onUpdateStatus(t.id, "CALLED")}>
//                         Call next
//                       </button>
//                       <button onClick={() => onUpdateStatus(t.id, "COMPLETED")}>
//                         Completed
//                       </button>
//                       <button onClick={() => onUpdateStatus(t.id, "WAITING")}>
//                         Waiting
//                       </button>
//                       <button onClick={() => onUpdateStatus(t.id, "NO_SHOW")}>
//                         No-Show
//                       </button>
//                       <button onClick={() => onUpdateStatus(t.id, "URGENT")}>
//                         Urgent
//                       </button>
//                       <button onClick={() => onUpdateStatus(t.id, "STANDARD")}>
//                         Standard
//                       </button>
//                       <button
//                         className="danger"
//                         onClick={() => onRemove(t.id)}
//                       >
//                         Remove
//                       </button>
//                     </div>
//                   )}
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default WalkInQueue;



//Version #8:


// import { formatSlotId } from '../utils/formatSlotId';

// import { useEffect, useRef, useState } from "react";
// import { formatDistanceToNow } from "date-fns";
// import type { WalkInTicket } from "../../../lib/operationsStore";
// import { TokenFlowWebsocketClient } from "../../../lib/websocket_refactor/tokenFlow/TokenFlowWebsocketClient";

// const socket = new TokenFlowWebsocketClient("ws://localhost:3002/ws");

// interface WalkInQueueProps {
//   tickets: WalkInTicket[];
//   onUpdateStatus: (id: string, status: string) => Promise<void>;
//   onRemove: (id: string) => Promise<void>;
// }

// export function WalkInQueue({
//   tickets,
//   onUpdateStatus,
//   onRemove,
// }: WalkInQueueProps) {
//   const [openMenu, setOpenMenu] = useState<string | null>(null);
//   const menuRef = useRef<HTMLDivElement | null>(null);

//   // ─────────────────────────────────────────
//   // CLICK OUTSIDE TO CLOSE
//   // ─────────────────────────────────────────
//   useEffect(() => {
//     function handleClick(e: MouseEvent) {
//       if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
//         setOpenMenu(null);
//       }
//     }
//     document.addEventListener("mousedown", handleClick);
//     return () => document.removeEventListener("mousedown", handleClick);
//   }, []);

//   // ─────────────────────────────────────────
//   // SOCKET HANDLING
//   // ─────────────────────────────────────────
//   useEffect(() => {
//     socket.connect();

//     const unsubData = socket.subscribe((msg) => {
//       console.log("TOKEN-FLOW → MESSAGE:", msg);
//     });

//     const unsubStatus = socket.subscribeStatus((status) => {
//       console.log("TOKEN-FLOW → STATUS:", status);
//     });

//     return () => {
//       unsubData();
//       unsubStatus();
//     };
//   }, []);

//   // ─────────────────────────────────────────
//   // SORTING
//   // ─────────────────────────────────────────
//   const sorted = [...tickets].sort((a, b) => {
//     const priorityRank = (t: WalkInTicket) =>
//       t.status === "WAITING"
//         ? t.priority === "URGENT"
//           ? 0
//           : 1
//         : t.status === "CALLED"
//         ? 2
//         : t.status === "COMPLETED"
//         ? 3
//         : 4;

//     const diff = priorityRank(a) - priorityRank(b);
//     if (diff !== 0) return diff;

//     return Date.parse(a.createdAt ?? "") - Date.parse(b.createdAt ?? "");
//   });

//   if (!sorted.length) {
//     return <p className="empty-state">No walk-ins in the queue right now.</p>;
//   }

//   // ─────────────────────────────────────────
//   // RENDER
//   // ─────────────────────────────────────────
//   return (
//     <div style={{ overflowX: "auto" }}>
//       <table className="apple-table">
//         <thead>
//           <tr>
//             <th>Token</th>
//             <th>Patient</th>
//             <th>Priority</th>
//             <th>Waiting</th>
//             <th>Status</th>
//             <th style={{ textAlign: "right" }}>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {sorted.map((t) => {
//             let waiting = "just now";
//             try {
//               waiting = formatDistanceToNow(new Date(t.createdAt), {
//                 addSuffix: true,
//               });
//             } catch {}

//             const isOpen = openMenu === t.id;

//             return (
//               <tr key={t.id} className="apple-row">
//                 <td>
//                   <strong>{t.tokenNumber}</strong>
//                 </td>

//                 <td>{t.patientName || "Anonymous"}</td>

//                 <td>
//                   <span
//                     className={
//                       t.priority === "URGENT"
//                         ? "apple-badge apple-badge--urgent"
//                         : "apple-badge apple-badge--standard"
//                     }
//                   >
//                     {t.priority === "URGENT" ? "Urgent" : "Standard"}
//                   </span>
//                 </td>

//                 <td>{waiting}</td>

//                 <td>
//                   <span className={`apple-badge apple-badge--${t.status.toLowerCase()}`}>
//                     {t.status.replace("_", " ")}
//                   </span>
//                 </td>

//                 <td style={{ textAlign: "right", position: "relative" }}>
//                   <button
//                     className="three-dots-premium"
//                     onClick={() => setOpenMenu(isOpen ? null : t.id)}
//                   >
//                     •••
//                   </button>

//                   {isOpen && (
//                     <div className="actions-premium-menu" ref={menuRef}>
//                       <button onClick={() => onUpdateStatus(t.id, "CALLED")}>📣 Call next</button>
//                       <button onClick={() => onUpdateStatus(t.id, "COMPLETED")}>✅ Completed</button>

//                       <div className="menu-separator"></div>

//                       <button onClick={() => onUpdateStatus(t.id, "WAITING")}>⏳ Waiting</button>
//                       <button onClick={() => onUpdateStatus(t.id, "NO_SHOW")}>🚫 No-Show</button>

//                       <div className="menu-separator"></div>

//                       <button onClick={() => onUpdateStatus(t.id, "URGENT")}>🔥 Mark Urgent</button>
//                       <button onClick={() => onUpdateStatus(t.id, "STANDARD")}>🔄 Standard</button>

//                       <div className="menu-separator"></div>

//                       <button className="danger" onClick={() => onRemove(t.id)}>
//                         🗑 Remove
//                       </button>
//                     </div>
//                   )}
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default WalkInQueue;


//version #9 :

// import { formatSlotId } from '../utils/formatSlotId';

import { safeFormatTime } from '../../../lib/safeTime';


import { useEffect, useRef, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import type { WalkInTicket } from "../../../lib/operationsStore";
// import { TokenFlowWebsocketClient } from "../../../lib/websocket_refactor/tokenFlow/TokenFlowWebsocketClient";

// const socket = new TokenFlowWebsocketClient("ws://localhost:3002/ws");

interface WalkInQueueProps {
  tickets: WalkInTicket[];
  onUpdateStatus: (id: string, status: string) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

export function WalkInQueue({
  tickets,
  onUpdateStatus,
  onRemove,
}: WalkInQueueProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  // ─────────────────────────────────────────
  // CLICK OUTSIDE TO CLOSE
  // ─────────────────────────────────────────
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // ─────────────────────────────────────────
  // SOCKET HANDLING
  // ─────────────────────────────────────────
  // useEffect(() => {
  //   socket.connect();

  //   const unsubData = socket.subscribe((msg) => {
  //     console.log("TOKEN-FLOW → MESSAGE:", msg);
  //   });

  //   const unsubStatus = socket.subscribeStatus((status) => {
  //     console.log("TOKEN-FLOW → STATUS:", status);
  //   });

  //   return () => {
  //     unsubData();
  //     unsubStatus();
  //   };
  // }, []);

  // ─────────────────────────────────────────
  // SORTING
  // ─────────────────────────────────────────
  const sorted = [...tickets].sort((a, b) => {
    const priorityRank = (t: WalkInTicket) =>
      t.status === "WAITING"
        ? t.priority === "URGENT"
          ? 0
          : 1
        : t.status === "CALLED"
        ? 2
        : t.status === "COMPLETED"
        ? 3
        : 4;

    const diff = priorityRank(a) - priorityRank(b);
    if (diff !== 0) return diff;

    return Date.parse(a.createdAt ?? "") - Date.parse(b.createdAt ?? "");
  });

  if (!sorted.length) {
    return <p className="empty-state">No walk-ins in the queue right now.</p>;
  }

  // ─────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="apple-table">
        <thead>
          <tr>
            <th>Token</th>
            <th>Patient</th>
            <th>Priority</th>
            <th>Timeslot</th>           {/* 👈 NEW header */}
            <th>Waiting</th>
            <th>Status</th>
            <th style={{ textAlign: "right" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {sorted.map((t) => {
            let waiting = "just now";
            try {
              waiting = formatDistanceToNow(new Date(t.createdAt), {
                addSuffix: true,
              });
            } catch {}

            const isOpen = openMenu === t.id;

            return (
              <tr key={t.id} className="apple-row">
                <td>
                  <strong>{t.tokenNumber}</strong>
                </td>

                <td>{t.patientName || "Anonymous"}</td>

                <td>
                  <span
                    className={
                      t.priority === "URGENT"
                        ? "apple-badge apple-badge--urgent"
                        : "apple-badge apple-badge--standard"
                    }
                  >
                    {t.priority === "URGENT" ? "Urgent" : "Standard"}
                  </span>
                </td>

                {/* 👇 NEW cell using slotId */}
                <td data-heading="Timeslot">
                    {t.slotId ? safeFormatTime(t.slotId, 'PP p') : '—'}
                  </td>
                <td>{waiting}</td>

                <td>
                  <span className={`apple-badge apple-badge--${t.status.toLowerCase()}`}>
                    {t.status.replace("_", " ")}
                  </span>
                </td>

                <td style={{ textAlign: "right", position: "relative" }}>
                  <button
                    className="three-dots-premium"
                    onClick={() => setOpenMenu(isOpen ? null : t.id)}
                  >
                    •••
                  </button>

                  {isOpen && (
                    <div className="actions-premium-menu" ref={menuRef}>
                      <button onClick={() => onUpdateStatus(t.id, "CALLED")}>📣 Call next</button>
                      <button onClick={() => onUpdateStatus(t.id, "COMPLETED")}>✅ Completed</button>

                      <div className="menu-separator"></div>

                      <button onClick={() => onUpdateStatus(t.id, "WAITING")}>⏳ Waiting</button>
                      <button onClick={() => onUpdateStatus(t.id, "NO_SHOW")}>🚫 No-Show</button>

                      <div className="menu-separator"></div>

                      <button onClick={() => onUpdateStatus(t.id, "URGENT")}>🔥 Mark Urgent</button>
                      <button onClick={() => onUpdateStatus(t.id, "STANDARD")}>🔄 Standard</button>

                      <div className="menu-separator"></div>

                      <button className="danger" onClick={() => onRemove(t.id)}>
                        🗑 Remove
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default WalkInQueue;
