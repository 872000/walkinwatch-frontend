// import { useState } from 'react';
// import { format } from 'date-fns';
// import { safeFormatDateTime } from '../../../lib/safeTime';
// import type { Appointment } from '../../../lib/operationsStore';
// import type { AppointmentStatus } from '../../operations/api';

// import { useOperationsStore } from "@/lib/operationsStore";

// // ❌ remove this
// // const operations = useOperationsStore();


// const statusOptions: { label: string; value: AppointmentStatus }[] = [
//   { label: 'Scheduled', value: 'SCHEDULED' },
//   { label: 'Checked-In', value: 'CHECKED_IN' },
//   { label: 'In Session', value: 'IN_SESSION' },
//   { label: 'Completed', value: 'COMPLETED' },
//   { label: 'Cancelled', value: 'CANCELLED' },
//   { label: 'No Show', value: 'NO_SHOW' },
// ];

// const statusLabel = (status: AppointmentStatus) =>
//   statusOptions.find((option) => option.value === status)?.label ?? status;

// type AnnouncementTone = 'info' | 'success' | 'error';

// interface AnnouncementState {
//   message: string;
//   tone: AnnouncementTone;
// }

// interface AppointmentBoardProps {
//   appointments: Appointment[];
//   onStatusChange: (id: string, status: AppointmentStatus) => Promise<void>;
// }

// export function AppointmentBoard({ appointments, onStatusChange }: AppointmentBoardProps) {
//   const operations = useOperationsStore();   // ✔ FIXED
//   const [pending, setPending] = useState<Record<string, boolean>>({});
//   const [announcement, setAnnouncement] = useState<AnnouncementState | null>(null);

//   const handleStatusChange = async (
//     appointment: Appointment,
//     status: AppointmentStatus,
//   ): Promise<void> => {
//     setPending((prev) => ({ ...prev, [appointment.id]: true }));
//       const displayName = appointment.patientName ?? appointment.patientId ?? appointment.createdBy;
//       setAnnouncement({
//         message: `Updating status for ${displayName}…`,
//         tone: 'info',
//       });

//       try {
//         operations.checkInAppointment(appointment.id);
//         setAnnouncement({
//         message: `Status updated to ${statusLabel(status)} for ${displayName}.`,
//         tone: 'success',
//       });
//     } catch (error) {
//       setAnnouncement({
//         message: error instanceof Error ? error.message : 'Unable to update appointment status.',
//         tone: 'error',
//       });
//       throw error;
//     } finally {
//       setPending((prev) => {
//         const next = { ...prev };
//         delete next[appointment.id];
//         return next;
//       });
//     }
//   };

//   if (appointments.length === 0) {
//     return <p className="empty-state">No appointments scheduled yet. Add one to get started.</p>;
//   }

//   return (
//     <div className="table-wrapper" role="region" aria-live="polite">
//       {announcement && (
//         <p
//           className={
//             announcement.tone === 'error'
//               ? 'form-error'
//               : announcement.tone === 'success'
//                 ? 'form-success'
//                 : 'form-hint'
//           }
//           role="status"
//           aria-live="polite"
//         >
//           {announcement.message}
//         </p>
//       )}
//       <table className="data-table">
//         <thead>
//           <tr>
//             <th scope="col">Patient</th>
//             <th scope="col">Provider</th>
//             <th scope="col">Reason</th>
//             <th scope="col">Start</th>
//             <th scope="col">Status</th>
//             <th scope="col">Contact</th>
//           </tr>
//         </thead>
//         <tbody>
//           {appointments.map((appointment) => {
//             const statusClass = appointment.status.toLowerCase();
//             const isPending = Boolean(pending[appointment.id]);
//             return (
//               <tr key={appointment.id}>
//                 <td data-heading="Patient">
//                   <div className="table-primary">
//                     {appointment.patientName ?? appointment.patientId ?? appointment.createdBy}
//                   </div>
//                   {appointment.notes && <p className="table-secondary">{appointment.notes}</p>}
//                 </td>
//                 <td data-heading="Provider">
//                   {appointment.providerName ?? appointment.providerId ?? 'Unassigned'}
//                 </td>
//                 <td data-heading="Reason">{appointment.reasonCode ?? '—'}</td>
//                 <td>{safeFormatDateTime(appointment.startTime)}</td>
//                 <td data-heading="Status">
//                   <label className="sr-only" htmlFor={`status-${appointment.id}`}>
//                     Update status for {appointment.patientName ?? appointment.createdBy}
//                   </label>
//                   <select
//                     id={`status-${appointment.id}`}
//                     className="input-select"
//                     value={appointment.status}
//                     disabled={isPending}
//                     aria-busy={isPending}
//                     onChange={(event) =>
//                       handleStatusChange(appointment, event.target.value as AppointmentStatus).catch(
//                         () => {
//                           // feedback rendered via announcement state
//                         },
//                       )
//                     }
//                   >
//                     {statusOptions.map((option) => (
//                       <option key={option.value} value={option.value}>
//                         {option.label}
//                       </option>
//                     ))}
//                   </select>
//                   <span className={`status-pill status-pill--${statusClass}`}>
//                     {statusLabel(appointment.status)}
//                   </span>
//                 </td>
//                 <td data-heading="Contact">{appointment.contactInfo ?? '—'}</td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// }


//Version #2:


import { useState } from "react";
import { safeFormatDateTime } from "../../../lib/safeTime";
import type { Appointment } from "../../../lib/operationsStore";
import type { AppointmentStatus } from "../../operations/api";

import { useOperationsStore } from "@/lib/operationsStore";

const statusOptions: { label: string; value: AppointmentStatus }[] = [
  { label: "Scheduled", value: "SCHEDULED" },
  { label: "Checked-In", value: "CHECKED_IN" },
  { label: "In Session", value: "IN_SESSION" },
  { label: "Completed", value: "COMPLETED" },
  { label: "Cancelled", value: "CANCELLED" },
  { label: "No Show", value: "NO_SHOW" },
];

const statusLabel = (status: AppointmentStatus) =>
  statusOptions.find((option) => option.value === status)?.label ?? status;

type AnnouncementTone = "info" | "success" | "error";

interface AnnouncementState {
  message: string;
  tone: AnnouncementTone;
}

interface AppointmentBoardProps {
  appointments: Appointment[];
  onStatusChange: (id: string, status: AppointmentStatus) => Promise<void>;
}

export function AppointmentBoard({
  appointments,
  onStatusChange,
}: AppointmentBoardProps) {
  const operations = useOperationsStore(); // ✅ HOOK INSIDE COMPONENT

  const [pending, setPending] = useState<Record<string, boolean>>({});
  const [announcement, setAnnouncement] = useState<AnnouncementState | null>(
    null
  );

  const handleStatusChange = async (
    appointment: Appointment,
    status: AppointmentStatus
  ): Promise<void> => {
    setPending((prev) => ({ ...prev, [appointment.id]: true }));

    const displayName =
      appointment.patientName ??
      appointment.patientId ??
      appointment.createdBy;

    setAnnouncement({
      message: `Updating status for ${displayName}…`,
      tone: "info",
    });

    try {
      // ✅ IMPORTANT: Await real action
      await operations.checkInAppointment(appointment.id);

      setAnnouncement({
        message: `Status updated to ${statusLabel(status)} for ${displayName}.`,
        tone: "success",
      });
    } catch (error) {
      setAnnouncement({
        message:
          error instanceof Error
            ? error.message
            : "Unable to update appointment status.",
        tone: "error",
      });
    } finally {
      setPending((prev) => {
        const next = { ...prev };
        delete next[appointment.id];
        return next;
      });
    }
  };

  if (appointments.length === 0) {
    return (
      <p className="empty-state">
        No appointments scheduled yet. Add one to get started.
      </p>
    );
  }

  return (
    <div className="table-wrapper" role="region" aria-live="polite">
      {announcement && (
        <p
          className={
            announcement.tone === "error"
              ? "form-error"
              : announcement.tone === "success"
              ? "form-success"
              : "form-hint"
          }
          role="status"
          aria-live="polite"
        >
          {announcement.message}
        </p>
      )}

      <table className="data-table">
        <thead>
          <tr>
            <th scope="col">Patient</th>
            <th scope="col">Provider</th>
            <th scope="col">Reason</th>
            <th scope="col">Start</th>
            <th scope="col">Status</th>
            <th scope="col">Contact</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((appointment) => {
            const statusClass = appointment.status.toLowerCase();
            const isPending = Boolean(pending[appointment.id]);

            return (
              <tr key={appointment.id}>
                <td data-heading="Patient">
                  <div className="table-primary">
                    {appointment.patientName ??
                      appointment.patientId ??
                      appointment.createdBy}
                  </div>
                  {appointment.notes && (
                    <p className="table-secondary">{appointment.notes}</p>
                  )}
                </td>

                <td data-heading="Provider">
                  {appointment.providerName ??
                    appointment.providerId ??
                    "Unassigned"}
                </td>

                <td data-heading="Reason">
                  {appointment.reasonCode ?? "—"}
                </td>

                <td>{safeFormatDateTime(appointment.startTime)}</td>

                <td data-heading="Status">
                  <label
                    className="sr-only"
                    htmlFor={`status-${appointment.id}`}
                  >
                    Update status for{" "}
                    {appointment.patientName ?? appointment.createdBy}
                  </label>

                  <select
                    id={`status-${appointment.id}`}
                    className="input-select"
                    value={appointment.status}
                    disabled={isPending}
                    aria-busy={isPending}
                    onChange={(event) =>
                      handleStatusChange(
                        appointment,
                        event.target.value as AppointmentStatus
                      ).catch(() => {})
                    }
                  >
                    {statusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>

                  <span className={`status-pill status-pill--${statusClass}`}>
                    {statusLabel(appointment.status)}
                  </span>
                </td>

                <td data-heading="Contact">
                  {appointment.contactInfo ?? "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
