// remove this:
// import { format } from 'date-fns';

import { safeFormatTime } from '../lib/safeTime';

import { Card } from '../components/Card';
import { ClinicSelector } from '../components/ClinicSelector';
import { useOperationsController } from '../features/operations/useOperationsController';
import { OperationsSummary } from '../features/appointments/components/OperationsSummary';

export function OverviewPage() {
  const {
    clinics,
    clinicId,
    clinicsLoaded,
    appointments,
    walkIns,
    waitTime,
    loading,
    error,
    load,
    switchClinic,
  } = useOperationsController();

  const upcomingAppointments = appointments
    .filter((appointment) => new Date(appointment.startTime).getTime() >= Date.now())
    .sort((a, b) => a.startTime.localeCompare(b.startTime))
    .slice(0, 3);

  const waitingWalkIns = walkIns
    .filter((ticket) => ticket.status === 'WAITING')
    .sort((a, b) => {
      if (a.priority === 'URGENT' && b.priority !== 'URGENT') {
        return -1;
      }
      if (a.priority !== 'URGENT' && b.priority === 'URGENT') {
        return 1;
      }
      // return new Date(a.issuedAt).getTime() - new Date(b.issuedAt).getTime();
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();

    })
    .slice(0, 3);

  return (
    <div className="page">
      <ClinicSelector
        clinics={clinics}
        selectedClinicId={clinicId}
        onSelect={async (nextClinicId) => switchClinic(nextClinicId)}
        loading={!clinicsLoaded}
        disabled={loading}
      />
      <OperationsSummary appointments={appointments} walkIns={walkIns} waitTime={waitTime} />
      <div className="layout-grid">
        <Card title="Next up" subtitle="Top upcoming appointments">
          {loading && <p className="copy">Loading appointments…</p>}
          {error && !loading && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          {!loading && upcomingAppointments.length === 0 ? (
            <p className="empty-state">No upcoming appointments on the books.</p>
          ) : (
            <ol className="timeline">
              {upcomingAppointments.map((appointment) => (
                    <li key={appointment.id}>
                      <p className="timeline__title">
                        {appointment.patientName ?? appointment.createdBy}
                      </p>
                      <p className="timeline__meta">
                        {safeFormatTime(appointment.startTime, 'h:mm a')} with{' '}
                        {appointment.providerName ?? appointment.providerId ?? 'Unassigned'}
                      </p>
                    </li>
              ))}
            </ol>
          )}
        </Card>
        <Card title="Walk-in spotlight" subtitle="Highest priority patients waiting">
          {!loading && waitingWalkIns.length === 0 ? (
            <p className="empty-state">No one waiting right now.</p>
          ) : (
            <ol className="timeline">
              {waitingWalkIns.map((ticket) => (
                <li key={ticket.id}>
                  <p className="timeline__title">
                    {ticket.token} — {ticket.patientName}
                  </p>
                  <p className="timeline__meta">
                    {ticket.priority === 'URGENT' ? 'Urgent' : 'Standard'} • {ticket.reason}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>
      <Card title="Daily focus" subtitle="Operational checklist">
        <ul className="list">
          <li>Confirm wait time estimate with clinical lead every two hours.</li>
          <li>Promote walk-ins to appointments if delay exceeds 45 minutes.</li>
          <li>Capture visit outcomes before closing to retain accurate analytics.</li>
        </ul>
        <button type="button" className="button button--ghost" onClick={() => load()}>
          Refresh metrics
        </button>
      </Card>
    </div>
  );
}

export default OverviewPage;
