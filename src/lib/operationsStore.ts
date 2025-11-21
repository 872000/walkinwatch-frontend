// import { create } from 'zustand';

// import * as commonConstants from '@walkinwatch/common/constants';

// const { DEFAULT_CLINIC_ID } = commonConstants;

// export { DEFAULT_CLINIC_ID };

// import {
//   callNextWalkIn,
//   createAppointment as createAppointmentRequest,
//   createWalkIn as createWalkInRequest,
//   deleteWalkIn,
//   fetchAppointments,
//   fetchClinics,
//   fetchWaitTime,
//   fetchWalkIns,
//   updateAppointment as updateAppointmentRequest,
//   updateAppointmentStatus as updateAppointmentStatusRequest,
//   updateWaitTime as updateWaitTimeRequest,
//   updateWalkIn as updateWalkInRequest,
// } from '../features/operations/api';
// import type {
//   AppointmentApiModel,
//   AppointmentStatus,
//   ClinicApiModel,
//   CreateAppointmentPayload,
//   WalkInApiModel,
//   WalkInPriority,
//   WalkInStatus,
//   WaitTimeApiModel,
// } from '../features/operations/api';

// type NullableDate = string | null;

// export interface Appointment {
//   id: string;
//   clinicId: string;
//   createdBy: string;
//   patientId?: string | null;
//   startTime: string;
//   durationMinutes: number;
//   status: AppointmentStatus;
//   waitTime?: number;
//   providerId?: string | null;
//   providerName?: string | null;
//   patientName?: string | null;
//   reasonCode?: string | null;
//   notes?: string | null;
//   contactInfo?: string | null;
//   checkInTime?: NullableDate;
//   serviceStartTime?: NullableDate;
//   createdAt: string;
//   updatedAt: string;
// }

// // export interface WalkInTicket {
// //   id: string;
// //   clinicId: string;
// //   patientName: string;
// //   reason: string;
// //   priority: WalkInPriority;
// //   status: WalkInStatus;
// //   token: string;
// //   tokenNumber: number;
// //   contactInfo?: string;
// //   notes?: string;
// //   issuedAt: string;
// //   calledAt?: NullableDate;
// //   completedAt?: NullableDate;
// // }

// export interface WalkInTicket {
//   id: string;                     // ✅ frontend ID (mapped from backend _id)
//   clinicId: string;
//   patientName: string;
//   reason?: string;
//   priority: WalkInPriority;
//   status: WalkInStatus;
//   token?: string;
//   tokenNumber?: string | number;
//   contactInfo?: string;
//   notes?: string;
//   createdAt: string;              // ✅ replaces issuedAt
//   updatedAt?: string;
//   calledAt?: NullableDate;
//   completedAt?: NullableDate;
// }


// export interface WaitTimeSnapshot {
//   clinicId: string;
//   averageMinutes: number;
//   updatedAt: string;
// }

// // export interface Clinic {
// //   id: string;
// //   code: string;
// //   name: string;
// //   timezone: string;
// //   phoneNumber?: string | null;
// //   addressLine1?: string | null;
// //   addressLine2?: string | null;
// //   city?: string | null;
// //   province?: string | null;
// //   postalCode?: string | null;
// //   country?: string | null;
// //   isActive: boolean;
// // }

// export interface Clinic {
//   id: string;
//   code: string;
//   name: string;
//   timezone?: string;   // ✅ optional
//   phoneNumber?: string | null;
//   addressLine1?: string | null;
//   addressLine2?: string | null;
//   city?: string | null;
//   province?: string | null;
//   postalCode?: string | null;
//   country?: string | null;
//   isActive?: boolean;  // ✅ optional
// }

// interface OperationsState {
//   clinicId: string;
//   clinics: Clinic[];
//   clinicsLoaded: boolean;
//   appointments: Appointment[];
//   walkIns: WalkInTicket[];
//   waitTime: WaitTimeSnapshot | null;
//   loading: boolean;
//   error: string | null;
//   setClinicId: (clinicId: string) => void;
//   loadClinics: () => Promise<string | null>;
//   reset: () => void;
//   loadAll: (clinicId?: string) => Promise<void>;
//   createAppointment: (
//     payload: CreateAppointmentPayload,
//     clinicId?: string,
//   ) => Promise<Appointment>;
//   updateAppointmentStatus: (id: string, status: AppointmentStatus) => Promise<void>;
//   updateAppointmentDetails: (
//     id: string,
//     updates: Partial<Appointment>,
//   ) => Promise<void>;
//   updateClinicWaitTime: (averageMinutes: number, clinicId?: string) => Promise<void>;
//   issueWalkIn: (
//     payload: {
//       patientName: string;
//       reason: string;
//       priority: WalkInPriority;
//       contactInfo?: string;
//       notes?: string;
//     },
//     clinicId?: string,
//   ) => Promise<WalkInTicket>;
//   updateWalkInStatus: (
//     id: string,
//     updates: Partial<Pick<WalkInTicket, 'status' | 'priority' | 'notes' | 'contactInfo'>>,
//   ) => Promise<void>;
//   removeWalkIn: (id: string) => Promise<void>;
//   callNextWalkIn: (clinicId?: string) => Promise<WalkInTicket | null>;
// }

// const toAppointment = (apiModel: AppointmentApiModel): Appointment => ({
//   id: apiModel.id,
//   clinicId: apiModel.clinicId,
//   createdBy: apiModel.createdBy,
//   patientId: apiModel.patientId ?? null,
//   startTime: new Date(apiModel.startTime).toISOString(),
//   durationMinutes: apiModel.durationMinutes,
//   status: apiModel.status,
//   waitTime: apiModel.waitTime ?? undefined,
//   providerId: apiModel.providerId ?? null,
//   providerName: apiModel.providerName ?? null,
//   patientName: apiModel.patientName ?? null,
//   reasonCode: apiModel.reasonCode ?? null,
//   notes: apiModel.notes ?? null,
//   contactInfo: apiModel.contactInfo ?? null,
//   checkInTime: apiModel.checkInTime ? new Date(apiModel.checkInTime).toISOString() : null,
//   serviceStartTime: apiModel.serviceStartTime
//     ? new Date(apiModel.serviceStartTime).toISOString()
//     : null,
//   createdAt: new Date(apiModel.createdAt).toISOString(),
//   updatedAt: new Date(apiModel.updatedAt).toISOString(),
// });

// const sortAppointments = (appointments: Appointment[]) =>
//   [...appointments].sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

// const toWalkIn = (apiModel: WalkInApiModel): WalkInTicket => ({
//   id: apiModel.id || apiModel.id, // ✅ maps backend _id → frontend id
//   clinicId: apiModel.clinicId,
//   patientName: apiModel.patientName ?? "Anonymous",
//   reason: apiModel.reason ?? "",
//   priority: apiModel.priority ?? "STANDARD",
//   status: apiModel.status ?? "WAITING",
//   token: apiModel.token ?? undefined,
//   tokenNumber: apiModel.tokenNumber ?? undefined,
//   contactInfo: apiModel.contactInfo ?? undefined,
//   notes: apiModel.notes ?? undefined,
//   createdAt: apiModel.createdAt
//     ? new Date(apiModel.createdAt).toISOString()
//     : apiModel.issuedAt
//     ? new Date(apiModel.issuedAt).toISOString()
//     : new Date().toISOString(),
//   updatedAt: apiModel.updatedAt
//     ? new Date(apiModel.updatedAt).toISOString()
//     : undefined,
//   calledAt: apiModel.calledAt
//     ? new Date(apiModel.calledAt).toISOString()
//     : null,
//   completedAt: apiModel.completedAt
//     ? new Date(apiModel.completedAt).toISOString()
//     : null,
// });


// const toWaitTime = (apiModel: WaitTimeApiModel | null): WaitTimeSnapshot | null => {
//   if (!apiModel) {
//     return null;
//   }

//   return {
//     clinicId: apiModel.clinicId,
//     averageMinutes: apiModel.averageMinutes,
//     updatedAt: new Date(apiModel.updatedAt).toISOString(),
//   };
// };

// // const toClinic = (apiModel: ClinicApiModel): Clinic => ({
// //   id: apiModel.id,
// //   code: apiModel.code,
// //   name: apiModel.name,
// //   timezone: apiModel.timezone,
// //   phoneNumber: apiModel.phoneNumber ?? null,
// //   addressLine1: apiModel.addressLine1 ?? null,
// //   addressLine2: apiModel.addressLine2 ?? null,
// //   city: apiModel.city ?? null,
// //   province: apiModel.province ?? null,
// //   postalCode: apiModel.postalCode ?? null,
// //   country: apiModel.country ?? null,
// //   isActive: apiModel.isActive,
// // });

// const toClinic = (apiModel: ClinicApiModel): Clinic => ({
//   id: apiModel.id,
//   code: apiModel.code,
//   name: apiModel.name,
//   timezone: apiModel.timezone ?? "America/Toronto",
//   phoneNumber: apiModel.phoneNumber ?? null,
//   addressLine1: apiModel.addressLine1 ?? null,
//   addressLine2: apiModel.addressLine2 ?? null,
//   city: apiModel.city ?? null,
//   province: apiModel.province ?? null,
//   postalCode: apiModel.postalCode ?? null,
//   country: apiModel.country ?? null,
//   isActive: apiModel.isActive ?? true,
// });


// const toAppointmentUpdatePayload = (updates: Partial<Appointment>): Partial<AppointmentApiModel> => {
//   const payload: Partial<AppointmentApiModel> = {};

//   if (updates.startTime !== undefined) {
//     payload.startTime = updates.startTime;
//   }
//   if (updates.durationMinutes !== undefined) {
//     payload.durationMinutes = updates.durationMinutes;
//   }
//   if (updates.status !== undefined) {
//     payload.status = updates.status;
//   }
//   if (updates.patientId !== undefined) {
//     payload.patientId = updates.patientId ?? null;
//   }
//   if (updates.contactInfo !== undefined) {
//     payload.contactInfo = updates.contactInfo ?? null;
//   }
//   if (updates.notes !== undefined) {
//     payload.notes = updates.notes ?? null;
//   }
//   if (updates.waitTime !== undefined) {
//     payload.waitTime = updates.waitTime;
//   }
//   if (updates.checkInTime !== undefined) {
//     payload.checkInTime = updates.checkInTime ?? undefined;
//   }
//   if (updates.serviceStartTime !== undefined) {
//     payload.serviceStartTime = updates.serviceStartTime ?? undefined;
//   }
//   if (updates.providerId !== undefined) {
//     payload.providerId = updates.providerId ?? null;
//   }
//   if (updates.providerName !== undefined) {
//     payload.providerName = updates.providerName ?? null;
//   }
//   if (updates.patientName !== undefined) {
//     payload.patientName =
//       updates.patientName === null ? undefined : updates.patientName;
//   }
//   if (updates.reasonCode !== undefined) {
//     payload.reasonCode = updates.reasonCode ?? null;
//   }
//   if (updates.clinicId !== undefined) {
//     payload.clinicId = updates.clinicId;
//   }

//   return payload;
// };

// export const useOperationsStore = create<OperationsState>((set, get) => ({
//   clinicId: DEFAULT_CLINIC_ID,
//   clinics: [],
//   clinicsLoaded: false,
//   appointments: [],
//   walkIns: [],
//   waitTime: null,
//   loading: false,
//   error: null,
//   setClinicId: (clinicId) => set({ clinicId }),
//   loadClinics: async () => {
//     try {
//       const clinics = await fetchClinics();
//       const normalized = clinics.map(toClinic).filter((clinic) => clinic.isActive);
//       let nextClinicId = get().clinicId;
//       if (!normalized.some((clinic) => clinic.id === nextClinicId)) {
//         nextClinicId = normalized[0]?.id ?? DEFAULT_CLINIC_ID;
//       }

//       set({
//         clinics: normalized,
//         clinicsLoaded: true,
//         clinicId: nextClinicId,
//         error: null,
//       });

//       return normalized.length > 0 ? nextClinicId : null;
//     } catch (error) {
//       const message = error instanceof Error ? error.message : 'Unable to load clinics';
//       set({ error: message, clinicsLoaded: true });
//       throw error;
//     }
//   },
//   reset: () => set({ appointments: [], walkIns: [], waitTime: null, loading: false, error: null }),
//   loadAll: async (clinicId) => {
//     const targetClinic = clinicId ?? get().clinicId;
//     set({ loading: true, error: null, clinicId: targetClinic });

//     try {
//       const [appointments, walkIns, waitTime] = await Promise.all([
//         fetchAppointments(targetClinic),
//         fetchWalkIns(targetClinic),
//         fetchWaitTime(targetClinic),
//       ]);

//       set({
//         appointments: sortAppointments(appointments.map(toAppointment)),
//         walkIns: walkIns.map(toWalkIn),
//         waitTime: toWaitTime(waitTime),
//         loading: false,
//       });
//     } catch (error) {
//       const message = error instanceof Error ? error.message : 'Unable to load clinic data';
//       set({ error: message, loading: false });
//       throw error;
//     }
//   },
//   createAppointment: async (payload, clinicId) => {
//     const targetClinic = clinicId ?? get().clinicId;
//     const appointment = await createAppointmentRequest(targetClinic, payload);
//     const normalized = toAppointment(appointment);

//     set((state) => ({
//       appointments: sortAppointments([...state.appointments, normalized]),
//     }));

//     return normalized;
//   },
//   updateAppointmentStatus: async (id, status) => {
//     const appointment = await updateAppointmentStatusRequest(id, status);
//     const normalized = toAppointment(appointment);

//     set((state) => ({
//       appointments: sortAppointments(
//         state.appointments.map((existing) => (existing.id === id ? normalized : existing)),
//       ),
//     }));
//   },
//   updateAppointmentDetails: async (id, updates) => {
//     const appointment = await updateAppointmentRequest(id, toAppointmentUpdatePayload(updates));
//     const normalized = toAppointment(appointment);
//     set((state) => ({
//       appointments: sortAppointments(
//         state.appointments.map((existing) => (existing.id === id ? normalized : existing)),
//       ),
//     }));
//   },
//   updateClinicWaitTime: async (averageMinutes, clinicId) => {
//     const targetClinic = clinicId ?? get().clinicId;
//     const snapshot = await updateWaitTimeRequest(targetClinic, averageMinutes);
//     set({ waitTime: toWaitTime(snapshot) });
//   },
//   issueWalkIn: async (payload, clinicId) => {
//     const targetClinic = clinicId ?? get().clinicId;
//     const ticket = await createWalkInRequest(targetClinic, payload);
//     const normalized = toWalkIn(ticket);
//     set((state) => ({ walkIns: [...state.walkIns, normalized] }));
//     return normalized;
//   },
//   updateWalkInStatus: async (id, updates) => {
//     const ticket = await updateWalkInRequest(id, updates);
//     const normalized = toWalkIn(ticket);
//     set((state) => ({
//       walkIns: state.walkIns.map((existing) => (existing.id === id ? normalized : existing)),
//     }));
//   },
//   removeWalkIn: async (id) => {
//     await deleteWalkIn(id);
//     set((state) => ({
//       walkIns: state.walkIns.filter((ticket) => ticket.id !== id),
//     }));
//   },
//   callNextWalkIn: async (clinicId) => {
//     const targetClinic = clinicId ?? get().clinicId;
//     const ticket = await callNextWalkIn(targetClinic);
//     if (!ticket) {
//       return null;
//     }
//     const normalized = toWalkIn(ticket);
//     set((state) => ({
//       walkIns: state.walkIns.map((existing) => (existing.id === normalized.id ? normalized : existing)),
//     }));
//     return normalized;
//   },
// }));

// export const selectAppointments = (state: OperationsState) => state.appointments;
// export const selectWalkIns = (state: OperationsState) => state.walkIns;
// export const selectWaitTime = (state: OperationsState) => state.waitTime;
// export const selectLoading = (state: OperationsState) => state.loading;
// export const selectError = (state: OperationsState) => state.error;
// export const selectClinics = (state: OperationsState) => state.clinics;
// export const selectClinicId = (state: OperationsState) => state.clinicId;
// export const selectClinicsLoaded = (state: OperationsState) => state.clinicsLoaded;


//2nd version :

import { create } from "zustand";
import * as commonConstants from "@walkinwatch/common/constants";

const { DEFAULT_CLINIC_ID } = commonConstants;
export { DEFAULT_CLINIC_ID };

import {
  callNextWalkIn,
  createAppointment as createAppointmentRequest,
  createWalkIn as createWalkInRequest,
  deleteWalkIn,
  fetchAppointments,
  fetchClinics,
  fetchWaitTime,
  fetchWalkIns,
  updateAppointment as updateAppointmentRequest,
  updateAppointmentStatus as updateAppointmentStatusRequest,
  updateWaitTime as updateWaitTimeRequest,
  updateWalkIn as updateWalkInRequest,
} from "../features/operations/api";

import type {
  AppointmentApiModel,
  AppointmentStatus,
  ClinicApiModel,
  CreateAppointmentPayload,
  WalkInApiModel,
  WalkInPriority,
  WalkInStatus,
  WaitTimeApiModel,
} from "../features/operations/api";

type NullableDate = string | null;

/* ===============================
   Appointment Interface
================================== */
export interface Appointment {
  id: string;
  clinicId: string;
  createdBy: string;
  patientId?: string | null;
  startTime: string;
  durationMinutes: number;
  status: AppointmentStatus;
  waitTime?: number;
  providerId?: string | null;
  providerName?: string | null;
  patientName?: string | null;
  reasonCode?: string | null;
  notes?: string | null;
  contactInfo?: string | null;
  checkInTime?: NullableDate;
  serviceStartTime?: NullableDate;
  createdAt: string;
  updatedAt: string;
}

/* ===============================
   Walk-in Ticket Interface
================================== */
export interface WalkInTicket {
  id: string; // ✅ frontend ID only
  clinicId: string;
  patientName: string;
  reason?: string;
  priority: WalkInPriority;
  status: WalkInStatus;
  token?: string;
  tokenNumber?: string | number;

   // 👇 NEW: link to clinic time slot (e.g. "2025-01-15T09:30")
  slotId?: string | null;

  contactInfo?: string;
  notes?: string;
  createdAt: string; // ✅ replaces issuedAt
  updatedAt?: string;
  calledAt?: NullableDate;
  completedAt?: NullableDate;
}

/* ===============================
   Wait Time Snapshot
================================== */
export interface WaitTimeSnapshot {
  clinicId: string;
  averageMinutes: number;
  updatedAt: string;
}

/* ===============================
   Clinic Interface
================================== */
export interface Clinic {
  id?: string; // ✅ optional for mock/fallback data
  code: string;
  name: string;
  timezone?: string;
  phoneNumber?: string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  province?: string | null;
  postalCode?: string | null;
  country?: string | null;
  isActive?: boolean;
}

/* ===============================
   Zustand Store Definition
================================== */
interface OperationsState {
  clinicId: string;
  clinics: Clinic[];
  clinicsLoaded: boolean;
  appointments: Appointment[];
  walkIns: WalkInTicket[];
  waitTime: WaitTimeSnapshot | null;
  loading: boolean;
  error: string | null;
  setClinicId: (clinicId: string) => void;
  loadClinics: () => Promise<string | null>;
  reset: () => void;
  loadAll: (clinicId?: string) => Promise<void>;
  createAppointment: (
    payload: CreateAppointmentPayload,
    clinicId?: string
  ) => Promise<Appointment>;
  updateAppointmentStatus: (
    id: string,
    status: AppointmentStatus
  ) => Promise<void>;
  updateAppointmentDetails: (
    id: string,
    updates: Partial<Appointment>
  ) => Promise<void>;
  updateClinicWaitTime: (
    averageMinutes: number,
    clinicId?: string
  ) => Promise<void>;
  issueWalkIn: (
    payload: {
      patientName: string;
      reason: string;
      priority: WalkInPriority;
      contactInfo?: string;
      notes?: string;
    },
    clinicId?: string
  ) => Promise<WalkInTicket>;
  updateWalkInStatus: (
    id: string,
    updates: Partial<
      Pick<WalkInTicket, "status" | "priority" | "notes" | "contactInfo">
    >
  ) => Promise<void>;
  removeWalkIn: (id: string) => Promise<void>;
  callNextWalkIn: (clinicId?: string) => Promise<WalkInTicket | null>;
}

/* ===============================
   Mappers
================================== */
const toAppointment = (apiModel: AppointmentApiModel): Appointment => ({
  id: apiModel.id,
  clinicId: apiModel.clinicId,
  createdBy: apiModel.createdBy,
  patientId: apiModel.patientId ?? null,
  startTime: new Date(apiModel.startTime).toISOString(),
  durationMinutes: apiModel.durationMinutes,
  status: apiModel.status,
  waitTime: apiModel.waitTime ?? undefined,
  providerId: apiModel.providerId ?? null,
  providerName: apiModel.providerName ?? null,
  patientName: apiModel.patientName ?? null,
  reasonCode: apiModel.reasonCode ?? null,
  notes: apiModel.notes ?? null,
  contactInfo: apiModel.contactInfo ?? null,
  checkInTime: apiModel.checkInTime
    ? new Date(apiModel.checkInTime).toISOString()
    : null,
  serviceStartTime: apiModel.serviceStartTime
    ? new Date(apiModel.serviceStartTime).toISOString()
    : null,
  createdAt: new Date(apiModel.createdAt).toISOString(),
  updatedAt: new Date(apiModel.updatedAt).toISOString(),
});

const sortAppointments = (appointments: Appointment[]) =>
  [...appointments].sort(
    (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
  );

const toWalkIn = (apiModel: WalkInApiModel): WalkInTicket => ({
  id: apiModel.id || apiModel.id,
  clinicId: apiModel.clinicId,
  patientName: apiModel.patientName ?? "Anonymous",
  reason: apiModel.reason ?? "",
  priority: apiModel.priority ?? "STANDARD",
  status: apiModel.status ?? "WAITING",
  token: apiModel.token ?? undefined,
  tokenNumber: apiModel.tokenNumber ?? undefined,

  slotId: apiModel.slotId ?? null,

  contactInfo: apiModel.contactInfo ?? undefined,
  notes: apiModel.notes ?? undefined,
  createdAt: apiModel.createdAt
    ? new Date(apiModel.createdAt).toISOString()
    : apiModel.issuedAt
    ? new Date(apiModel.issuedAt).toISOString()
    : new Date().toISOString(),
  updatedAt: apiModel.updatedAt
    ? new Date(apiModel.updatedAt).toISOString()
    : undefined,
  calledAt: apiModel.calledAt
    ? new Date(apiModel.calledAt).toISOString()
    : null,
  completedAt: apiModel.completedAt
    ? new Date(apiModel.completedAt).toISOString()
    : null,
});

const toWaitTime = (
  apiModel: WaitTimeApiModel | null
): WaitTimeSnapshot | null => {
  if (!apiModel) return null;
  return {
    clinicId: apiModel.clinicId,
    averageMinutes: apiModel.averageMinutes,
    updatedAt: new Date(apiModel.updatedAt).toISOString(),
  };
};

const toClinic = (apiModel: ClinicApiModel): Clinic => ({
  id: apiModel.id ?? apiModel.code ?? "UNKNOWN",
  code: apiModel.code,
  name: apiModel.name,
  timezone: apiModel.timezone ?? "America/Toronto",
  phoneNumber: apiModel.phoneNumber ?? null,
  addressLine1: apiModel.addressLine1 ?? null,
  addressLine2: apiModel.addressLine2 ?? null,
  city: apiModel.city ?? null,
  province: apiModel.province ?? null,
  postalCode: apiModel.postalCode ?? null,
  country: apiModel.country ?? null,
  isActive: apiModel.isActive ?? true,
});

const toAppointmentUpdatePayload = (
  updates: Partial<Appointment>
): Partial<AppointmentApiModel> => {
  const payload: Partial<AppointmentApiModel> = {};
  Object.assign(payload, updates);
  return payload;
};

/* ===============================
   Zustand Store Implementation
================================== */
export const useOperationsStore = create<OperationsState>((set, get) => ({
  clinicId: DEFAULT_CLINIC_ID,
  clinics: [],
  clinicsLoaded: false,
  appointments: [],
  walkIns: [],
  waitTime: null,
  loading: false,
  error: null,

  setClinicId: (clinicId) => set({ clinicId }),

  loadClinics: async () => {
    try {
      const clinics = await fetchClinics();
      const normalized = clinics.map(toClinic).filter((c) => c.isActive);
      let nextClinicId = get().clinicId;

      if (!normalized.some((c) => c.id === nextClinicId)) {
        nextClinicId = normalized[0]?.id ?? DEFAULT_CLINIC_ID;
      }

      set({
        clinics: normalized,
        clinicsLoaded: true,
        clinicId: nextClinicId,
        error: null,
      });

      return normalized.length > 0 ? nextClinicId : null;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to load clinics";
      set({ error: message, clinicsLoaded: true });
      throw error;
    }
  },

  reset: () =>
    set({
      appointments: [],
      walkIns: [],
      waitTime: null,
      loading: false,
      error: null,
    }),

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
      const message =
        error instanceof Error ? error.message : "Unable to load clinic data";
      set({ error: message, loading: false });
      // 👇 no re-throw – keep the newly selected clinic
      console.error("Failed to load clinic data", error);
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
        state.appointments.map((a) => (a.id === id ? normalized : a))
      ),
    }));
  },

  updateAppointmentDetails: async (id, updates) => {
    const appointment = await updateAppointmentRequest(
      id,
      toAppointmentUpdatePayload(updates)
    );
    const normalized = toAppointment(appointment);
    set((state) => ({
      appointments: sortAppointments(
        state.appointments.map((a) => (a.id === id ? normalized : a))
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
      walkIns: state.walkIns.map((t) => (t.id === id ? normalized : t)),
    }));
  },

  removeWalkIn: async (id) => {
    await deleteWalkIn(id);
    set((state) => ({
      walkIns: state.walkIns.filter((t) => t.id !== id),
    }));
  },

  callNextWalkIn: async (clinicId) => {
    const targetClinic = clinicId ?? get().clinicId;
    const ticket = await callNextWalkIn(targetClinic);
    if (!ticket) return null;
    const normalized = toWalkIn(ticket);
    set((state) => ({
      walkIns: state.walkIns.map((t) =>
        t.id === normalized.id ? normalized : t
      ),
    }));
    return normalized;
  },
}));

/* ===============================
   Selectors
================================== */
export const selectAppointments = (s: OperationsState) => s.appointments;
export const selectWalkIns = (s: OperationsState) => s.walkIns;
export const selectWaitTime = (s: OperationsState) => s.waitTime;
export const selectLoading = (s: OperationsState) => s.loading;
export const selectError = (s: OperationsState) => s.error;
export const selectClinics = (s: OperationsState) => s.clinics;
export const selectClinicId = (s: OperationsState) => s.clinicId;
export const selectClinicsLoaded = (s: OperationsState) => s.clinicsLoaded;
