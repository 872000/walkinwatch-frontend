import { differenceInMinutes } from 'date-fns';

import { MetricTile } from '../../../components/MetricTile';
import type {
  Appointment,
  WalkInTicket,
  WaitTimeSnapshot,
} from '../../../lib/operationsStore';

interface OperationsSummaryProps {
  appointments: Appointment[];
  walkIns: WalkInTicket[];
  waitTime: WaitTimeSnapshot | null;
}

const isActiveAppointment = (appointment: Appointment) => {
  const finishedStatuses: Appointment['status'][] = ['COMPLETED', 'CANCELLED', 'NO_SHOW'];
  if (finishedStatuses.includes(appointment.status)) {
    return false;
  }

  const end = new Date(appointment.startTime).getTime() + appointment.durationMinutes * 60_000;
  return end > Date.now();
};

export function OperationsSummary({ appointments, walkIns, waitTime }: OperationsSummaryProps) {
  const activeAppointments = appointments.filter(isActiveAppointment).length;
  const completedAppointments = appointments.filter((appointment) => appointment.status === 'COMPLETED').length;

  const waitingWalkIns = walkIns.filter((ticket) => ticket.status === 'WAITING');
  const calledWalkIns = walkIns.filter((ticket) => ticket.status === 'CALLED');
  const completedWalkIns = walkIns.filter((ticket) => ticket.status === 'COMPLETED');

  const now = new Date();
  const longestWait = waitingWalkIns.reduce((max, ticket) => {
    const issued = new Date(ticket.createdAt);
    return Math.max(max, differenceInMinutes(now, issued));
  }, 0);

  const averageWait = waitTime?.averageMinutes ?? 0;
  const lastUpdated = waitTime?.updatedAt ? new Date(waitTime.updatedAt) : null;
  const waitCaption = lastUpdated
    ? `Updated ${differenceInMinutes(now, lastUpdated)} min ago`
    : 'No recent update';

  return (
    <div className="metric-grid">
      <MetricTile label="Avg wait" value={`${averageWait} min`} caption={waitCaption} />
      <MetricTile
        label="Active appointments"
        value={activeAppointments}
        caption={`${appointments.length} scheduled today`}
      />
      <MetricTile
        label="Walk-ins waiting"
        value={waitingWalkIns.length}
        caption={`${calledWalkIns.length} already called`}
        tone={waitingWalkIns.length > 3 ? 'alert' : 'default'}
      />
      <MetricTile
        label="Completed"
        value={`${completedAppointments + completedWalkIns.length}`}
        caption={`${completedAppointments} appointments • ${completedWalkIns.length} walk-ins`}
      />
      <MetricTile
        label="Longest wait"
        value={`${Math.max(longestWait, 0)} min`}
        caption={`${walkIns.length} tokens issued today`}
      />
    </div>
  );
}
