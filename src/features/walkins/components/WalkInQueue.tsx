import { formatDistanceToNow } from 'date-fns';

import type { WalkInTicket } from '../../../lib/operationsStore';
import type { WalkInStatus } from '../../operations/api';

const statusLabels: Record<WalkInStatus, string> = {
  WAITING: 'Waiting',
  CALLED: 'Called',
  COMPLETED: 'Completed',
  NO_SHOW: 'No show',
};

interface WalkInQueueProps {
  tickets: WalkInTicket[];
  onUpdateStatus: (id: string, status: WalkInStatus) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

const sortTickets = (tickets: WalkInTicket[]) =>
  [...tickets].sort((a, b) => {
    const priorityRank = (ticket: WalkInTicket) => {
      if (ticket.status === 'WAITING') {
        return ticket.priority === 'URGENT' ? 0 : 1;
      }
      if (ticket.status === 'CALLED') {
        return 2;
      }
      if (ticket.status === 'COMPLETED') {
        return 3;
      }
      return 4;
    };

    const rankDelta = priorityRank(a) - priorityRank(b);
    if (rankDelta !== 0) {
      return rankDelta;
    }

    return new Date(a.issuedAt).getTime() - new Date(b.issuedAt).getTime();
  });

export function WalkInQueue({ tickets, onUpdateStatus, onRemove }: WalkInQueueProps) {
  if (tickets.length === 0) {
    return <p className="empty-state">No walk-ins in the queue right now.</p>;
  }

  return (
    <div className="table-wrapper" role="region" aria-live="polite">
      <table className="data-table">
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Patient</th>
            <th scope="col">Priority</th>
            <th scope="col">Waiting</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortTickets(tickets).map((ticket) => {
            const waitingFor = formatDistanceToNow(new Date(ticket.issuedAt), { addSuffix: true });
            const priorityClass = ticket.priority.toLowerCase();
            const statusClass = ticket.status.toLowerCase();
            return (
              <tr key={ticket.id}>
                <td data-heading="Token" className="table-primary">
                  <strong>{ticket.token}</strong>
                  <p className="table-secondary">Issued {waitingFor}</p>
                </td>
                <td data-heading="Patient">
                  <div>{ticket.patientName}</div>
                  {ticket.reason && <p className="table-secondary">{ticket.reason}</p>}
                </td>
                <td data-heading="Priority">
                  <span className={`status-pill status-pill--${priorityClass}`}>
                    {ticket.priority === 'URGENT' ? 'Urgent' : 'Standard'}
                  </span>
                </td>
                <td data-heading="Waiting">{waitingFor}</td>
                <td data-heading="Status">
                  <span className={`status-pill status-pill--${statusClass}`}>
                    {statusLabels[ticket.status]}
                  </span>
                </td>
                <td data-heading="Actions">
                  <div className="action-stack">
                    {ticket.status === 'WAITING' && (
                      <button
                        type="button"
                        className="button button--ghost"
                        onClick={() => onUpdateStatus(ticket.id, 'CALLED').catch(() => {})}
                      >
                        Call patient
                      </button>
                    )}
                    {ticket.status === 'CALLED' && (
                      <button
                        type="button"
                        className="button button--ghost"
                        onClick={() => onUpdateStatus(ticket.id, 'COMPLETED').catch(() => {})}
                      >
                        Mark completed
                      </button>
                    )}
                    {ticket.status !== 'COMPLETED' && ticket.status !== 'NO_SHOW' && (
                      <button
                        type="button"
                        className="button button--ghost"
                        onClick={() => onUpdateStatus(ticket.id, 'NO_SHOW').catch(() => {})}
                      >
                        Mark no-show
                      </button>
                    )}
                    <button
                      type="button"
                      className="button button--link"
                      onClick={() => onRemove(ticket.id).catch(() => {})}
                    >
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
