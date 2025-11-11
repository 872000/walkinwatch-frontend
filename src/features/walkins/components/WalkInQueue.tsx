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

import { formatDistanceToNow } from "date-fns";
import type { WalkInTicket } from "../../../lib/operationsStore";

interface WalkInQueueProps {
  tickets: WalkInTicket[];
  onUpdateStatus: (id: string, status: string) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

export function WalkInQueue({ tickets, onUpdateStatus, onRemove }: WalkInQueueProps) {
  if (!tickets || tickets.length === 0) {
    return <p className="empty-state">No walk-ins in the queue right now.</p>;
  }

  const sortTickets = (tickets: WalkInTicket[]) =>
    [...tickets].sort((a, b) => {
      const rank = (t: WalkInTicket) => {
        if (t.status === "WAITING") return t.priority === "URGENT" ? 0 : 1;
        if (t.status === "CALLED") return 2;
        if (t.status === "COMPLETED") return 3;
        return 4;
      };
      const delta = rank(a) - rank(b);
      return delta !== 0 ? delta : Date.parse(a.createdAt ?? "") - Date.parse(b.createdAt ?? "");
    });

  return (
    <div className="table-wrapper" role="region" aria-live="polite">
      <table className="data-table">
        <thead>
          <tr>
            <th>Token</th>
            <th>Patient</th>
            <th>Priority</th>
            <th>Waiting</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortTickets(tickets).map((ticket) => {
            let waiting = "just now";
            try {
              waiting = formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true });
            } catch {}
            return (
              <tr key={ticket.id}>
                <td><strong>{ticket.tokenNumber}</strong></td>
                <td>{ticket.patientName || "Anonymous"}</td>
                <td>
                  <span className={`status-pill status-pill--${ticket.priority?.toLowerCase()}`}>
                    {ticket.priority === "URGENT" ? "Urgent" : "Standard"}
                  </span>
                </td>
                <td>{waiting}</td>
                <td>{ticket.status}</td>
                <td>
                  <div className="action-stack">
                    {ticket.status === "WAITING" && (
                      <button className="button button--ghost" onClick={() => onUpdateStatus(ticket.id, "CALLED")}>
                        Call patient
                      </button>
                    )}
                    {ticket.status === "CALLED" && (
                      <button className="button button--ghost" onClick={() => onUpdateStatus(ticket.id, "COMPLETED")}>
                        Mark completed
                      </button>
                    )}
                    {ticket.status !== "COMPLETED" && ticket.status !== "NO_SHOW" && (
                      <button className="button button--ghost" onClick={() => onUpdateStatus(ticket.id, "NO_SHOW")}>
                        Mark no-show
                      </button>
                    )}
                    <button className="button button--link" onClick={() => onRemove(ticket.id)}>
                      Remove
                    </button>
                  </div>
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

