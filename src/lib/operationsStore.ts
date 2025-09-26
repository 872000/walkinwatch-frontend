import { create } from 'zustand';

import * as commonConstants from '@walkinwatch/common/constants';

const { DEFAULT_CLINIC_ID } = commonConstants;

export { DEFAULT_CLINIC_ID };

import {
  callNextWalkIn,
  createAppointment as createAppointmentRequest,
  createWalkIn as createWalkInRequest,
  deleteWalkIn,
  fetchAppointments,
  fetchWaitTime,
  fetchWalkIns,
  updateAppointment as updateAppointmentRequest,
  updateAppointmentStatus as updateAppointmentStatusRequest,
  updateWaitTime as updateWaitTimeRequest,
  updateWalkIn as updateWalkInRequest,
} from '../features/operations/api';
import type {
  AppointmentApiModel,
  AppointmentStatus,
  CreateAppointmentPayload,
  WalkInApiModel,
  WalkInPriority,
  WalkInStatus,
  WaitTimeApiModel,
} from '../features/operations/api';

type NullableDate = string | null;

export interface Appointment {
  id: string;
  clinicId: string;
  patientName: string;
  provider: string;
  reason: string;
  startTime: string;
  durationMinutes: number;
  status: AppointmentStatus;
  contactInfo?: string;
  notes?: string;
  waitTime?: number;
  checkInTime?: NullableDate;
  serviceStartTime?: NullableDate;
}

export interface WalkInTicket {
  id: string;
  clinicId: string;
  patientName: string;
  reason: string;
  priority: WalkInPriority;
  status: WalkInStatus;
  token: string;
  tokenNumber: number;
  contactInfo?: string;
  notes?: string;
  issuedAt: string;
  calledAt?: NullableDate;
  completedAt?: NullableDate;
}

export interface WaitTimeSnapshot {
  clinicId: string;
  averageMinutes: number;
  updatedAt: string;
}

interface OperationsState {
  clinicId: string;
  appointments: Appointment[];
  walkIns: WalkInTicket[];
  waitTime: WaitTimeSnapshot | null;
  loading: boolean;
  error: string | null;
  setClinicId: (clinicId: string) => void;
  reset: () => void;
  loadAll: (clinicId?: string) => Promise<void>;
  createAppointment: (
    payload: CreateAppointmentPayload,
    clinicId?: string,
  ) => Promise<Appointment>;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => Promise<void>;
  updateAppointmentDetails: (
    id: string,
    updates: Partial<Appointment>,
  ) => Promise<void>;
  updateClinicWaitTime: (averageMinutes: number, clinicId?: string) => Promise<void>;
  issueWalkIn: (
    payload: {
      patientName: string;
      reason: string;
      priority: WalkInPriority;
      contactInfo?: string;
      notes?: string;
    },
    clinicId?: string,
  ) => Promise<WalkInTicket>;
  updateWalkInStatus: (
    id: string,
    updates: Partial<Pick<WalkInTicket, 'status' | 'priority' | 'notes' | 'contactInfo'>>,
  ) => Promise<void>;
  removeWalkIn: (id: string) => Promise<void>;
  callNextWalkIn: (clinicId?: string) => Promise<WalkInTicket | null>;
}

const toAppointment = (apiModel: AppointmentApiModel): Appointment => ({
  ...apiModel,
  startTime: new Date(apiModel.startTime).toISOString(),
  checkInTime: apiModel.checkInTime ? new Date(apiModel.checkInTime).toISOString() : null,
  serviceStartTime: apiModel.serviceStartTime
    ? new Date(apiModel.serviceStartTime).toISOString()
    : null,
});

const sortAppointments = (appointments: Appointment[]) =>
  [...appointments].sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

const toWalkIn = (apiModel: WalkInApiModel): WalkInTicket => ({
  ...apiModel,
  issuedAt: new Date(apiModel.issuedAt).toISOString(),
  calledAt: apiModel.calledAt ? new Date(apiModel.calledAt).toISOString() : null,
  completedAt: apiModel.completedAt ? new Date(apiModel.completedAt).toISOString() : null,
});

const toWaitTime = (apiModel: WaitTimeApiModel | null): WaitTimeSnapshot | null => {
  if (!apiModel) {
    return null;
  }

  return {
    clinicId: apiModel.clinicId,
    averageMinutes: apiModel.averageMinutes,
    updatedAt: new Date(apiModel.updatedAt).toISOString(),
  };
};

const toAppointmentUpdatePayload = (updates: Partial<Appointment>): Partial<AppointmentApiModel> => {
  const payload: Partial<AppointmentApiModel> = {};

  if (updates.patientName !== undefined) {
    payload.patientName = updates.patientName;
  }
  if (updates.provider !== undefined) {
    payload.provider = updates.provider;
  }
  if (updates.reason !== undefined) {
    payload.reason = updates.reason;
  }
  if (updates.startTime !== undefined) {
    payload.startTime = updates.startTime;
  }
  if (updates.durationMinutes !== undefined) {
    payload.durationMinutes = updates.durationMinutes;
  }
  if (updates.status !== undefined) {
    payload.status = updates.status;
  }
  if (updates.contactInfo !== undefined) {
    payload.contactInfo = updates.contactInfo;
  }
  if (updates.notes !== undefined) {
    payload.notes = updates.notes;
  }
  if (updates.waitTime !== undefined) {
    payload.waitTime = updates.waitTime;
  }
  if (updates.checkInTime !== undefined) {
    payload.checkInTime = updates.checkInTime ?? undefined;
  }
  if (updates.serviceStartTime !== undefined) {
    payload.serviceStartTime = updates.serviceStartTime ?? undefined;
  }
  if (updates.clinicId !== undefined) {
    payload.clinicId = updates.clinicId;
  }

  return payload;
};

export const useOperationsStore = create<OperationsState>((set, get) => ({
  clinicId: DEFAULT_CLINIC_ID,
  appointments: [],
  walkIns: [],
  waitTime: null,
  loading: false,
  error: null,
  setClinicId: (clinicId) => set({ clinicId }),
  reset: () => set({ appointments: [], walkIns: [], waitTime: null, loading: false, error: null }),
  loadAll: async (clinicId) => {
    const targetClinic = clinicId ?? get().clinicId;
    set({ loading: true, error: null, clinicId: targetClinic });

    try {
      const [appointments, walkIns, waitTime] = await Promise.all([
        fetchAppointments(targetClinic),
        fetchWalkIns(targetClinic),
        fetchWaitTime(targetClinic),
      ]);

      set({
        appointments: sortAppointments(appointments.map(toAppointment)),
        walkIns: walkIns.map(toWalkIn),
        waitTime: toWaitTime(waitTime),
        loading: false,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to load clinic data';
      set({ error: message, loading: false });
      throw error;
    }
  },
  createAppointment: async (payload, clinicId) => {
    const targetClinic = clinicId ?? get().clinicId;
    const appointment = await createAppointmentRequest(targetClinic, payload);
    const normalized = toAppointment(appointment);

    set((state) => ({
      appointments: sortAppointments([...state.appointments, normalized]),
    }));

    return normalized;
  },
  updateAppointmentStatus: async (id, status) => {
    const appointment = await updateAppointmentStatusRequest(id, status);
    const normalized = toAppointment(appointment);

    set((state) => ({
      appointments: sortAppointments(
        state.appointments.map((existing) => (existing.id === id ? normalized : existing)),
      ),
    }));
  },
  updateAppointmentDetails: async (id, updates) => {
    const appointment = await updateAppointmentRequest(id, toAppointmentUpdatePayload(updates));
    const normalized = toAppointment(appointment);
    set((state) => ({
      appointments: sortAppointments(
        state.appointments.map((existing) => (existing.id === id ? normalized : existing)),
      ),
    }));
  },
  updateClinicWaitTime: async (averageMinutes, clinicId) => {
    const targetClinic = clinicId ?? get().clinicId;
    const snapshot = await updateWaitTimeRequest(targetClinic, averageMinutes);
    set({ waitTime: toWaitTime(snapshot) });
  },
  issueWalkIn: async (payload, clinicId) => {
    const targetClinic = clinicId ?? get().clinicId;
    const ticket = await createWalkInRequest(targetClinic, payload);
    const normalized = toWalkIn(ticket);
    set((state) => ({ walkIns: [...state.walkIns, normalized] }));
    return normalized;
  },
  updateWalkInStatus: async (id, updates) => {
    const ticket = await updateWalkInRequest(id, updates);
    const normalized = toWalkIn(ticket);
    set((state) => ({
      walkIns: state.walkIns.map((existing) => (existing.id === id ? normalized : existing)),
    }));
  },
  removeWalkIn: async (id) => {
    await deleteWalkIn(id);
    set((state) => ({
      walkIns: state.walkIns.filter((ticket) => ticket.id !== id),
    }));
  },
  callNextWalkIn: async (clinicId) => {
    const targetClinic = clinicId ?? get().clinicId;
    const ticket = await callNextWalkIn(targetClinic);
    if (!ticket) {
      return null;
    }
    const normalized = toWalkIn(ticket);
    set((state) => ({
      walkIns: state.walkIns.map((existing) => (existing.id === normalized.id ? normalized : existing)),
    }));
    return normalized;
  },
}));

export const selectAppointments = (state: OperationsState) => state.appointments;
export const selectWalkIns = (state: OperationsState) => state.walkIns;
export const selectWaitTime = (state: OperationsState) => state.waitTime;
export const selectLoading = (state: OperationsState) => state.loading;
export const selectError = (state: OperationsState) => state.error;
