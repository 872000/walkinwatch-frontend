import { useCallback, useEffect, useRef } from 'react';

import { useAuth } from '../auth/hooks/useAuth';
import {
  DEFAULT_CLINIC_ID,
  type Appointment,
  type WalkInTicket,
  useOperationsStore,
  selectAppointments,
  selectError,
  selectLoading,
  selectWaitTime,
  selectWalkIns,
} from '../../lib/operationsStore';
import type { AppointmentStatus, CreateAppointmentPayload, WalkInPriority } from './api';

export function useOperationsController(clinicId: string = DEFAULT_CLINIC_ID) {
  const { status: authStatus } = useAuth();
  const hasHydrated = useRef(false);

  const appointments = useOperationsStore(selectAppointments);
  const walkIns = useOperationsStore(selectWalkIns);
  const waitTime = useOperationsStore(selectWaitTime);
  const loading = useOperationsStore(selectLoading);
  const error = useOperationsStore(selectError);

  const loadAll = useOperationsStore((state) => state.loadAll);
  const createAppointment = useOperationsStore((state) => state.createAppointment);
  const updateAppointmentStatus = useOperationsStore((state) => state.updateAppointmentStatus);
  const updateAppointmentDetails = useOperationsStore((state) => state.updateAppointmentDetails);
  const updateClinicWaitTime = useOperationsStore((state) => state.updateClinicWaitTime);
  const issueWalkIn = useOperationsStore((state) => state.issueWalkIn);
  const updateWalkInStatus = useOperationsStore((state) => state.updateWalkInStatus);
  const removeWalkIn = useOperationsStore((state) => state.removeWalkIn);
  const callNextWalkIn = useOperationsStore((state) => state.callNextWalkIn);
  const setClinicId = useOperationsStore((state) => state.setClinicId);

  useEffect(() => {
    setClinicId(clinicId);
  }, [clinicId, setClinicId]);

  const load = useCallback(async () => {
    if (authStatus !== 'authenticated') {
      throw new Error('User session missing. Please sign in again.');
    }
    await loadAll(clinicId);
    hasHydrated.current = true;
  }, [clinicId, loadAll, authStatus]);

  useEffect(() => {
    if (authStatus !== 'authenticated' || hasHydrated.current) {
      return;
    }
    load().catch(() => {
      // error state handled in store
    });
  }, [authStatus, load]);

  const scheduleAppointment = useCallback(
    async (payload: CreateAppointmentPayload) => {
      if (authStatus !== 'authenticated') {
        throw new Error('User session missing. Please sign in again.');
      }
      return createAppointment(payload, clinicId);
    },
    [clinicId, createAppointment, authStatus],
  );

  const changeAppointmentStatus = useCallback(
    async (id: string, nextStatus: AppointmentStatus) => {
      if (authStatus !== 'authenticated') {
        throw new Error('User session missing. Please sign in again.');
      }
      await updateAppointmentStatus(id, nextStatus);
    },
    [authStatus, updateAppointmentStatus],
  );

  const changeAppointmentDetails = useCallback(
    async (id: string, updates: Partial<Appointment>) => {
      if (authStatus !== 'authenticated') {
        throw new Error('User session missing. Please sign in again.');
      }
      await updateAppointmentDetails(id, updates);
    },
    [authStatus, updateAppointmentDetails],
  );

  const saveWaitTime = useCallback(
    async (averageMinutes: number) => {
      if (authStatus !== 'authenticated') {
        throw new Error('User session missing. Please sign in again.');
      }
      await updateClinicWaitTime(averageMinutes, clinicId);
    },
    [clinicId, authStatus, updateClinicWaitTime],
  );

  const createWalkIn = useCallback(
    async (payload: {
      patientName: string;
      reason: string;
      priority: WalkInPriority;
      contactInfo?: string;
      notes?: string;
    }) => {
      if (authStatus !== 'authenticated') {
        throw new Error('User session missing. Please sign in again.');
      }
      return issueWalkIn(payload, clinicId);
    },
    [clinicId, issueWalkIn, authStatus],
  );

  const modifyWalkIn = useCallback(
    async (
      id: string,
      updates: Partial<Pick<WalkInTicket, 'status' | 'priority' | 'notes' | 'contactInfo'>>,
    ) => {
      if (authStatus !== 'authenticated') {
        throw new Error('User session missing. Please sign in again.');
      }
      await updateWalkInStatus(id, updates);
    },
    [authStatus, updateWalkInStatus],
  );

  const deleteWalkInTicket = useCallback(
    async (id: string) => {
      if (authStatus !== 'authenticated') {
        throw new Error('User session missing. Please sign in again.');
      }
      await removeWalkIn(id);
    },
    [authStatus, removeWalkIn],
  );

  const callNext = useCallback(async () => {
    if (authStatus !== 'authenticated') {
      throw new Error('User session missing. Please sign in again.');
    }
    return callNextWalkIn(clinicId);
  }, [callNextWalkIn, clinicId, authStatus]);

  return {
    appointments,
    walkIns,
    waitTime,
    loading,
    error,
    hydrated: hasHydrated.current,
    load,
    scheduleAppointment,
    changeAppointmentDetails,
    changeAppointmentStatus,
    saveWaitTime,
    createWalkIn,
    modifyWalkIn,
    deleteWalkInTicket,
    callNext,
  };
}

export type OperationsController = ReturnType<typeof useOperationsController>;
