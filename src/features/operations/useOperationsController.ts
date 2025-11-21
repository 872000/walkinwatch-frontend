import { useCallback, useEffect, useRef } from 'react';
import { calculateUnifiedAverageWaitMinutes } from '../operations/calculateUnifiedWaitTime';

import type { AppointmentStatus, CreateAppointmentPayload, WalkInPriority } from './api';

import { apiRequest } from '../../lib/httpClient';
import { useAuth } from '../auth/hooks/useAuth';
import {
  type Appointment,
  type WalkInTicket,
  useOperationsStore,
  selectAppointments,
  selectClinics,
  selectClinicsLoaded,
  selectClinicId,
  selectError,
  selectLoading,
  selectWaitTime,
  selectWalkIns,
} from '../../lib/operationsStore';

const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8080';


export function useOperationsController() {
  const { status: authStatus } = useAuth();
  const hasHydrated = useRef(false);

  const clinics = useOperationsStore(selectClinics);
  const clinicsLoaded = useOperationsStore(selectClinicsLoaded);
  const selectedClinicId = useOperationsStore(selectClinicId);
  const appointments = useOperationsStore(selectAppointments);
  const walkIns = useOperationsStore(selectWalkIns);
  const waitTime = useOperationsStore(selectWaitTime);
  const loading = useOperationsStore(selectLoading);
  const error = useOperationsStore(selectError);

  const loadAll = useOperationsStore((state) => state.loadAll);
  const loadClinics = useOperationsStore((state) => state.loadClinics);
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
    if (authStatus !== 'authenticated' || clinicsLoaded) {
      return;
    }

    loadClinics().catch(() => {
      // error state handled inside store
    });
  }, [authStatus, clinicsLoaded, loadClinics]);

  useEffect(() => {
    if (authStatus !== 'authenticated' || !clinicsLoaded || hasHydrated.current) {
      return;
    }

    loadAll(selectedClinicId)
      .then(() => {
        hasHydrated.current = true;
      })
      .catch(() => {
        // error state handled in store
      });
  }, [authStatus, clinicsLoaded, loadAll, selectedClinicId]);

  const load = useCallback(async () => {
    if (authStatus !== 'authenticated') {
      throw new Error('User session missing. Please sign in again.');
    }
    await loadAll(selectedClinicId);
    hasHydrated.current = true;
  }, [authStatus, loadAll, selectedClinicId]);

  const switchClinic = useCallback(
    async (nextClinicId: string) => {
      if (authStatus !== 'authenticated') {
        throw new Error('User session missing. Please sign in again.');
      }
      const previousClinicId = selectedClinicId;
      setClinicId(nextClinicId);
      try {
        await loadAll(nextClinicId);
        hasHydrated.current = true;
      } catch (error) {
        setClinicId(previousClinicId);
        throw error;
      }
    },
    [authStatus, loadAll, selectedClinicId, setClinicId],
  );

  const scheduleAppointment = useCallback(
    async (payload: CreateAppointmentPayload) => {
      if (authStatus !== 'authenticated') {
        throw new Error('User session missing. Please sign in again.');
      }
      return createAppointment(payload, selectedClinicId);
    },
    [selectedClinicId, createAppointment, authStatus],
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
      await updateClinicWaitTime(averageMinutes, selectedClinicId);
    },
    [selectedClinicId, authStatus, updateClinicWaitTime],
  );

  // 🔁 NEW: unified auto-recalc for appointments + walk-ins
  const recalcWaitTime = useCallback(async () => {
    if (authStatus !== 'authenticated') {
      throw new Error('User session missing. Please sign in again.');
    }
    if (!selectedClinicId) {
      throw new Error('No clinic selected.');
    }

    const avg = calculateUnifiedAverageWaitMinutes(appointments, walkIns);

    await updateClinicWaitTime(avg, selectedClinicId);

    // return so the UI can update its local minutes state
    return avg;
  }, [authStatus, selectedClinicId, appointments, walkIns, updateClinicWaitTime]);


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
      return issueWalkIn(payload, selectedClinicId);
    },
    [selectedClinicId, issueWalkIn, authStatus],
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
    return callNextWalkIn(selectedClinicId);
  }, [callNextWalkIn, selectedClinicId, authStatus]);

    return {
    clinics,
    clinicId: selectedClinicId,
    clinicsLoaded,
    appointments,
    walkIns,
    waitTime,
    loading,
    error,
    hydrated: hasHydrated.current,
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
    recalcWaitTime,        // 👈 NEW
  };
}

export type OperationsController = ReturnType<typeof useOperationsController>;
