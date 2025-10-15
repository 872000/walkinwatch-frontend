import { Card } from '../../../components/Card';
import { ClinicSelector } from '../../../components/ClinicSelector';
import { useOperationsController } from '../../operations/useOperationsController';
import { WalkInControls } from '../components/WalkInControls';
import { WalkInForm } from '../components/WalkInForm';
import { WalkInQueue } from '../components/WalkInQueue';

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

  const waitingTickets = walkIns.filter((ticket) => ticket.status === 'WAITING');
  const urgentTickets = waitingTickets.filter((ticket) => ticket.priority === 'URGENT');

  return (
    <div className="page">
      <ClinicSelector
        clinics={clinics}
        selectedClinicId={clinicId}
        onSelect={async (nextClinicId) => switchClinic(nextClinicId)}
        loading={!clinicsLoaded}
        disabled={loading}
      />
      <Card title="Queue controls" subtitle="Prioritize urgent patients while keeping flow steady">
        <WalkInControls
          waitingCount={waitingTickets.length}
          urgentCount={urgentTickets.length}
          onCallNext={callNext}
        />
      </Card>
      <div className="layout-grid">
        <Card title="Issue new token" subtitle="Capture core details to keep clinical handoffs smooth">
          <WalkInForm
            onCreate={async (payload) => {
              const ticket = await createWalkIn(payload);
              return ticket.token;
            }}
          />
        </Card>
        <Card title="Queue playbook" subtitle="Reference guardrails for consistent operations">
          <ul className="list">
            <li>Confirm contact details so SMS or phone outreach is quick if delays arise.</li>
            <li>
              Promote urgent cases only when the on-call clinician can accept the patient within five
              minutes.
            </li>
            <li>
              Update statuses as soon as the patient is roomed or declines to keep metrics reliable.
            </li>
          </ul>
        </Card>
      </div>
      <Card title="Live queue" subtitle="Instant signal for front-desk and care team coordination">
        {loading && <p className="copy">Refreshing queue…</p>}
        {error && !loading && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <WalkInQueue
          tickets={walkIns}
          onUpdateStatus={(id, status) =>
            modifyWalkIn(id, { status }).catch(() => {
              // errors surface via banner above
            })
          }
          onRemove={(id) => deleteWalkInTicket(id)}
        />
      </Card>
    </div>
  );
}

export default WalkInsPage;
