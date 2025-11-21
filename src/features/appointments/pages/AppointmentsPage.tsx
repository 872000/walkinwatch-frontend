import { useOperationsController } from '../../operations/useOperationsController';
import { AppointmentBoard } from '../components/AppointmentBoard';
import { AppointmentForm } from '../components/AppointmentForm';
import { OperationsSummary } from '../components/OperationsSummary';
import { WaitTimeManager } from '../components/WaitTimeManager';
import { Card } from '../../../components/Card';
import { ClinicSelector } from '../../../components/ClinicSelector';

export function AppointmentsPage() {
  const {
  clinics,
  clinicId,
  clinicsLoaded,
  appointments,
  walkIns,
  waitTime,
  loading,
  error,
  hydrated,
  load,
  switchClinic,
  scheduleAppointment,
  changeAppointmentDetails,
  changeAppointmentStatus,
  saveWaitTime,
  createWalkIn,
  modifyWalkIn,
  deleteWalkInTicket,
  callNext,
  recalcWaitTime,          
} = useOperationsController();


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
        <Card title="Schedule appointment" subtitle="Track upcoming visits with accurate context">
          <AppointmentForm
            onCreate={async (payload) => {
              await scheduleAppointment(payload);
            }}
          />
        </Card>
        <Card
          title="Live wait estimate"
          subtitle="Share accurate data with front-desk staff and signage"
        >
          <p className="copy">
            Adjusting the wait time updates the clinic-wide estimate shown to patients. Revisit the
            value after each block of visits or surge of walk-ins to keep expectations aligned.
          </p>
          <WaitTimeManager
                waitTime={waitTime}
                onSave={saveWaitTime}
                onRecalc={recalcWaitTime}
              />
        </Card>
      </div>
      <Card title="Today's schedule" subtitle="Drag-and-drop ready architecture for integrations">
        {loading && <p className="copy">Syncing the latest appointments…</p>}
        {error && !loading && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <AppointmentBoard appointments={appointments} onStatusChange={changeAppointmentStatus} />
      </Card>
    </div>
  );
}

export default AppointmentsPage;
