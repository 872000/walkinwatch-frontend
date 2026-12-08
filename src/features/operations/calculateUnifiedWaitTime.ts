import { differenceInMinutes } from 'date-fns';
import type { Appointment, WalkInTicket } from '../../lib/operationsStore';

/**
 * Unified average wait time (minutes) for:
 *  - active appointments
 *  - active walk-in tickets
 */
export function calculateUnifiedAverageWaitMinutes(
  appointments: Appointment[],
  walkIns: WalkInTicket[],
): number {
  const now = new Date();

  // Appointments that are not finished
  const activeAppts = appointments.filter(
    (a) => !['COMPLETED', 'CANCELLED', 'NO_SHOW'].includes(a.status),
  );

  // Walk-ins that are still in the flow
  const queuedWalkIns = walkIns.filter((w) =>
    ['WAITING', 'CALLED', 'IN_ROOM'].includes(w.status),
  );

  const apptWaits = activeAppts.map((a) =>
    Math.max(0, differenceInMinutes(now, new Date(a.startTime))),
  );

  const walkInWaits = queuedWalkIns
    .filter((w) => w.createdAt)
    .map((w) => Math.max(0, differenceInMinutes(now, new Date(w.createdAt))));

  const all = [...apptWaits, ...walkInWaits].filter((m) => Number.isFinite(m));

  if (!all.length) return 0;

  const sum = all.reduce((acc, n) => acc + n, 0);
  return Math.round(sum / all.length);
}
