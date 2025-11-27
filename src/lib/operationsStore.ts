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

// import { create } from "zustand";
// import * as commonConstants from "@walkinwatch/common/constants";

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
// } from "../features/operations/api";

// import type {
//   AppointmentApiModel,
//   AppointmentStatus,
//   ClinicApiModel,
//   CreateAppointmentPayload,
//   WalkInApiModel,
//   WalkInPriority,
//   WalkInStatus,
//   WaitTimeApiModel,
// } from "../features/operations/api";

// type NullableDate = string | null;

// /* ===============================
//    Appointment Interface
// ================================== */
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

// /* ===============================
//    Walk-in Ticket Interface
// ================================== */
// export interface WalkInTicket {
//   id: string; // ✅ frontend ID only
//   clinicId: string;
//   patientName: string;
//   reason?: string;
//   priority: WalkInPriority;
//   status: WalkInStatus;
//   token?: string;
//   tokenNumber?: string | number;

//    // 👇 NEW: link to clinic time slot (e.g. "2025-01-15T09:30")
//   slotId?: string | null;

//   contactInfo?: string;
//   notes?: string;
//   createdAt: string; // ✅ replaces issuedAt
//   updatedAt?: string;
//   calledAt?: NullableDate;
//   completedAt?: NullableDate;
// }

// /* ===============================
//    Wait Time Snapshot
// ================================== */
// export interface WaitTimeSnapshot {
//   clinicId: string;
//   averageMinutes: number;
//   updatedAt: string;
// }

// /* ===============================
//    Clinic Interface
// ================================== */
// export interface Clinic {
//   id?: string; // ✅ optional for mock/fallback data
//   code: string;
//   name: string;
//   timezone?: string;
//   phoneNumber?: string | null;
//   addressLine1?: string | null;
//   addressLine2?: string | null;
//   city?: string | null;
//   province?: string | null;
//   postalCode?: string | null;
//   country?: string | null;
//   isActive?: boolean;
// }

// /* ===============================
//    Zustand Store Definition
// ================================== */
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
//     clinicId?: string
//   ) => Promise<Appointment>;
//   updateAppointmentStatus: (
//     id: string,
//     status: AppointmentStatus
//   ) => Promise<void>;
//   updateAppointmentDetails: (
//     id: string,
//     updates: Partial<Appointment>
//   ) => Promise<void>
//   checkInAppointment: (id: string) => Promise<void>;

//   updateClinicWaitTime: (
//     averageMinutes: number,
//     clinicId?: string
//   ) => Promise<void>;
//   issueWalkIn: (
//     payload: {
//       patientName: string;
//       reason: string;
//       priority: WalkInPriority;
//       contactInfo?: string;
//       notes?: string;
//     },
//     clinicId?: string
//   ) => Promise<WalkInTicket>;
//   updateWalkInStatus: (
//     id: string,
//     updates: Partial<
//       Pick<WalkInTicket, "status" | "priority" | "notes" | "contactInfo">
//     >
//   ) => Promise<void>;
//   removeWalkIn: (id: string) => Promise<void>;
//   callNextWalkIn: (clinicId?: string) => Promise<WalkInTicket | null>;
// }

// /* ===============================
//    Mappers
// ================================== */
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
//   checkInTime: apiModel.checkInTime
//     ? new Date(apiModel.checkInTime).toISOString()
//     : null,
//   serviceStartTime: apiModel.serviceStartTime
//     ? new Date(apiModel.serviceStartTime).toISOString()
//     : null,
//   createdAt: new Date(apiModel.createdAt).toISOString(),
//   updatedAt: new Date(apiModel.updatedAt).toISOString(),
// });

// const sortAppointments = (appointments: Appointment[]) =>
//   [...appointments].sort(
//     (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
//   );

// const toWalkIn = (apiModel: WalkInApiModel): WalkInTicket => ({
//   id: apiModel.id || apiModel.id,
//   clinicId: apiModel.clinicId,
//   patientName: apiModel.patientName ?? "Anonymous",
//   reason: apiModel.reason ?? "",
//   priority: apiModel.priority ?? "STANDARD",
//   status: apiModel.status ?? "WAITING",
//   token: apiModel.token ?? undefined,
//   tokenNumber: apiModel.tokenNumber ?? undefined,

//   slotId: apiModel.slotId ?? null,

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

// const toWaitTime = (
//   apiModel: WaitTimeApiModel | null
// ): WaitTimeSnapshot | null => {
//   if (!apiModel) return null;
//   return {
//     clinicId: apiModel.clinicId,
//     averageMinutes: apiModel.averageMinutes,
//     updatedAt: new Date(apiModel.updatedAt).toISOString(),
//   };
// };

// const toClinic = (apiModel: ClinicApiModel): Clinic => ({
//   id: apiModel.id ?? apiModel.code ?? "UNKNOWN",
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

// const toAppointmentUpdatePayload = (
//   updates: Partial<Appointment>
// ): Partial<AppointmentApiModel> => {
//   const payload: Partial<AppointmentApiModel> = {};
//   Object.assign(payload, updates);
//   return payload;
// };

// /* ===============================
//    Zustand Store Implementation
// ================================== */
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
//       const normalized = clinics.map(toClinic).filter((c) => c.isActive);
//       let nextClinicId = get().clinicId;

//       if (!normalized.some((c) => c.id === nextClinicId)) {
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
//       const message =
//         error instanceof Error ? error.message : "Unable to load clinics";
//       set({ error: message, clinicsLoaded: true });
//       throw error;
//     }
//   },

//   reset: () =>
//     set({
//       appointments: [],
//       walkIns: [],
//       waitTime: null,
//       loading: false,
//       error: null,
//     }),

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
//       const message =
//         error instanceof Error ? error.message : "Unable to load clinic data";
//       set({ error: message, loading: false });
//       // 👇 no re-throw – keep the newly selected clinic
//       console.error("Failed to load clinic data", error);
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
//         state.appointments.map((a) => (a.id === id ? normalized : a))
//       ),
//     }));
//   },

//   updateAppointmentDetails: async (id, updates) => {
//     const appointment = await updateAppointmentRequest(
//       id,
//       toAppointmentUpdatePayload(updates)
//     );
//     const normalized = toAppointment(appointment);
//     set((state) => ({
//       appointments: sortAppointments(
//         state.appointments.map((a) => (a.id === id ? normalized : a))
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
//       walkIns: state.walkIns.map((t) => (t.id === id ? normalized : t)),
//     }));
//   },

//   removeWalkIn: async (id) => {
//     await deleteWalkIn(id);
//     set((state) => ({
//       walkIns: state.walkIns.filter((t) => t.id !== id),
//     }));
//   },

//   callNextWalkIn: async (clinicId) => {
//     const targetClinic = clinicId ?? get().clinicId;
//     const ticket = await callNextWalkIn(targetClinic);
//     if (!ticket) return null;
//     const normalized = toWalkIn(ticket);
//     set((state) => ({
//       walkIns: state.walkIns.map((t) =>
//         t.id === normalized.id ? normalized : t
//       ),
//     }));
//     return normalized;
//   },
// }));

// /* ===============================
//    Selectors
// ================================== */
// export const selectAppointments = (s: OperationsState) => s.appointments;
// export const selectWalkIns = (s: OperationsState) => s.walkIns;
// export const selectWaitTime = (s: OperationsState) => s.waitTime;
// export const selectLoading = (s: OperationsState) => s.loading;
// export const selectError = (s: OperationsState) => s.error;
// export const selectClinics = (s: OperationsState) => s.clinics;
// export const selectClinicId = (s: OperationsState) => s.clinicId;
// export const selectClinicsLoaded = (s: OperationsState) => s.clinicsLoaded;



//Version 3 :


// import { create } from "zustand";
// import * as commonConstants from "@walkinwatch/common/constants";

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
// } from "../features/operations/api";

// import type {
//   AppointmentApiModel,
//   AppointmentStatus,
//   ClinicApiModel,
//   CreateAppointmentPayload,
//   WalkInApiModel,
//   WalkInPriority,
//   WalkInStatus,
//   WaitTimeApiModel,
// } from "../features/operations/api";

// type NullableDate = string | null;

// /* ===============================
//    Appointment Interface
// ================================== */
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

// /* ===============================
//    Walk-in Ticket Interface
// ================================== */
// export interface WalkInTicket {
//   id: string;
//   clinicId: string;
//   patientName: string;
//   reason?: string;
//   priority: WalkInPriority;
//   status: WalkInStatus;
//   token?: string;
//   tokenNumber?: string | number;

//   // link to clinic slot (e.g. "2025-01-15T09:30")
//   slotId?: string | null;

//   // NEW: distinguish source
//   sourceType?: "WALK_IN" | "APPOINTMENT";
//   appointmentId?: string | null;

//   contactInfo?: string;
//   notes?: string;
//   createdAt: string;
//   updatedAt?: string;
//   calledAt?: NullableDate;
//   completedAt?: NullableDate;
// }

// /* ===============================
//    Wait Time Snapshot
// ================================== */
// export interface WaitTimeSnapshot {
//   clinicId: string;
//   averageMinutes: number;
//   updatedAt: string;
// }

// /* ===============================
//    Clinic Interface
// ================================== */
// export interface Clinic {
//   id?: string;
//   code: string;
//   name: string;
//   timezone?: string;
//   phoneNumber?: string | null;
//   addressLine1?: string | null;
//   addressLine2?: string | null;
//   city?: string | null;
//   province?: string | null;
//   postalCode?: string | null;
//   country?: string | null;
//   isActive?: boolean;
// }

// /* ===============================
//    Zustand Store Definition
// ================================== */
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
//     clinicId?: string
//   ) => Promise<Appointment>;
//   updateAppointmentStatus: (
//     id: string,
//     status: AppointmentStatus
//   ) => Promise<void>;
//   updateAppointmentDetails: (
//     id: string,
//     updates: Partial<Appointment>
//   ) => Promise<void>;

//   /** 🔥 FIX ADDED */
//   checkInAppointment: (id: string) => Promise<void>;

//   updateClinicWaitTime: (
//     averageMinutes: number,
//     clinicId?: string
//   ) => Promise<void>;
//   issueWalkIn: (
//     payload: {
//       patientName: string;
//       reason: string;
//       priority: WalkInPriority;
//       contactInfo?: string;
//       notes?: string;
//     },
//     clinicId?: string
//   ) => Promise<WalkInTicket>;
//   updateWalkInStatus: (
//     id: string,
//     updates: Partial<
//       Pick<WalkInTicket, "status" | "priority" | "notes" | "contactInfo">
//     >
//   ) => Promise<void>;
//   removeWalkIn: (id: string) => Promise<void>;
//   callNextWalkIn: (clinicId?: string) => Promise<WalkInTicket | null>;
// }

// export interface UnifiedQueueItem {
//   id: string;
//   clinicId: string;
//   patientName: string;
//   reason?: string;

//   slotId: string | null;
//   sourceType: "WALK_IN" | "APPOINTMENT";
//   appointmentId?: string | null;

//   priority: WalkInPriority | "STANDARD"; // for appointments
//   status: WalkInStatus | AppointmentStatus;

//   token?: string;
//   tokenNumber?: string | number;

//   createdAt: string;
//   updatedAt?: string;
// }


// /* ===============================
//    Mappers
// ================================== */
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
//   checkInTime: apiModel.checkInTime
//     ? new Date(apiModel.checkInTime).toISOString()
//     : null,
//   serviceStartTime: apiModel.serviceStartTime
//     ? new Date(apiModel.serviceStartTime).toISOString()
//     : null,
//   createdAt: new Date(apiModel.createdAt).toISOString(),
//   updatedAt: new Date(apiModel.updatedAt).toISOString(),
// });

// const sortAppointments = (appointments: Appointment[]) =>
//   [...appointments].sort(
//     (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
//   );

// const toWalkIn = (apiModel: WalkInApiModel): WalkInTicket => ({
//   id: apiModel.id || apiModel.id,
//   clinicId: apiModel.clinicId,
//   patientName: apiModel.patientName ?? "Anonymous",
//   reason: apiModel.reason ?? "",
//   priority: apiModel.priority ?? "STANDARD",
//   status: apiModel.status ?? "WAITING",
//   token: apiModel.token ?? undefined,
//   tokenNumber: apiModel.tokenNumber ?? undefined,

//   slotId: apiModel.slotId ?? null,

//   // NEW: reflect backend DTO
//   sourceType: apiModel.sourceType ?? "WALK_IN",
//   appointmentId: apiModel.appointmentId ?? null,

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


// const toWaitTime = (
//   apiModel: WaitTimeApiModel | null
// ): WaitTimeSnapshot | null => {
//   if (!apiModel) return null;
//   return {
//     clinicId: apiModel.clinicId,
//     averageMinutes: apiModel.averageMinutes,
//     updatedAt: new Date(apiModel.updatedAt).toISOString(),
//   };
// };

// const toClinic = (apiModel: ClinicApiModel): Clinic => ({
//   id: apiModel.id ?? apiModel.code ?? "UNKNOWN",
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

// const toAppointmentUpdatePayload = (
//   updates: Partial<Appointment>
// ): Partial<AppointmentApiModel> => {
//   const payload: Partial<AppointmentApiModel> = {};
//   Object.assign(payload, updates);
//   return payload;
// };

// function sortUnifiedQueue(list: UnifiedQueueItem[]): UnifiedQueueItem[] {
//   return list.sort((a, b) => {
//     // 1️⃣ Sort by slot time if present
//     if (a.slotId && b.slotId && a.slotId !== b.slotId) {
//       return a.slotId.localeCompare(b.slotId);
//     }

//     // 2️⃣ URGENT always comes before STANDARD
//     if (a.priority !== b.priority) {
//       return a.priority === "URGENT" ? -1 : 1;
//     }

//     // 3️⃣ fallback = createdAt
//     return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
//   });
// }

// /* ===============================
//    Zustand Store Implementation
// ================================== */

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
//       const normalized = clinics.map(toClinic).filter((c) => c.isActive);
//       let nextClinicId = get().clinicId;

//       if (!normalized.some((c) => c.id === nextClinicId)) {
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
//       const message =
//         error instanceof Error ? error.message : "Unable to load clinics";
//       set({ error: message, clinicsLoaded: true });
//       throw error;
//     }
//   },

//   reset: () =>
//     set({
//       appointments: [],
//       walkIns: [],
//       waitTime: null,
//       loading: false,
//       error: null,
//     }),
//     loadAll: async (clinicId) => {
//   const target = clinicId ?? get().clinicId;
//   set({ loading: true, error: null, clinicId: target });

//   try {
//     const [appointments, walkIns, waitTime] = await Promise.all([
//       fetchAppointments(target),
//       fetchWalkIns(target),
//       fetchWaitTime(target),
//     ]);

//     set({
//       appointments: sortAppointments(appointments.map(toAppointment)),
//       walkIns: walkIns.map(toWalkIn),
//       waitTime: toWaitTime(waitTime),
//       loading: false,
//     });

//     get().rebuildUnifiedQueue();   // 🔥 add this line
//   } catch (error) {
//     console.error("Failed to load clinic data", error);
//     set({ loading: false });
//   }
// },


//   // loadAll: async (clinicId) => {
//   //   const targetClinic = clinicId ?? get().clinicId;
//   //   set({ loading: true, error: null, clinicId: targetClinic });

//   //   try {
//   //     const [appointments, walkIns, waitTime] = await Promise.all([
//   //       fetchAppointments(targetClinic),
//   //       fetchWalkIns(targetClinic),
//   //       fetchWaitTime(targetClinic),
//   //     ]);

//   //     set({
//   //       appointments: sortAppointments(appointments.map(toAppointment)),
//   //       walkIns: walkIns.map(toWalkIn),
//   //       waitTime: toWaitTime(waitTime),
//   //       loading: false,
//   //     });
//   //   } catch (error) {
//   //     const message =
//   //       error instanceof Error ? error.message : "Unable to load clinic data";
//   //     set({ error: message, loading: false });
//   //     console.error("Failed to load clinic data", error);
//   //   }
//   // },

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
//         state.appointments.map((a) => (a.id === id ? normalized : a))
//       ),
//     }));
//   },

//   updateAppointmentDetails: async (id, updates) => {
//     const appointment = await updateAppointmentRequest(
//       id,
//       toAppointmentUpdatePayload(updates)
//     );
//     const normalized = toAppointment(appointment);
//     set((state) => ({
//       appointments: sortAppointments(
//         state.appointments.map((a) => (a.id === id ? normalized : a))
//       ),
//     }));
//   },

//   /** 🔥 FINAL FIX IMPLEMENTED */
//   checkInAppointment: async (id) => {
//     const updated = await updateAppointmentStatusRequest(id, "CHECKED_IN");
//     const normalized = toAppointment(updated);

//     set((state) => ({
//       appointments: sortAppointments(
//         state.appointments.map((a) =>
//           a.id === id ? normalized : a
//         )
//       ),
//     }));
//   },

//   unifiedQueue: [],
// rebuildUnifiedQueue: () => {
//   const state = get();

//   const walkInItems: UnifiedQueueItem[] = state.walkIns.map((w) => ({
//     id: w.id,
//     clinicId: w.clinicId,
//     patientName: w.patientName,
//     reason: w.reason,
//     slotId: w.slotId ?? null,
//     sourceType: "WALK_IN",
//     appointmentId: null,
//     priority: w.priority,
//     status: w.status,
//     token: w.token,
//     tokenNumber: w.tokenNumber,
//     createdAt: w.createdAt,
//     updatedAt: w.updatedAt,
//   }));

//   const appointmentItems: UnifiedQueueItem[] = state.appointments
//     .filter((a) => a.status === "CHECKED_IN")
//     .map((a) => ({
//       id: a.id,
//       clinicId: a.clinicId,
//       patientName: a.patientName ?? "Unknown",
//       reason: a.reasonCode ?? undefined,
//       slotId: a.startTime,
//       sourceType: "APPOINTMENT",
//       appointmentId: a.id,
//       priority: "STANDARD",
//       status: a.status,
//       token: undefined,
//       tokenNumber: undefined,
//       createdAt: a.createdAt,
//       updatedAt: a.updatedAt,
//     }));

//   const combined = [...walkInItems, ...appointmentItems];
//   set({ unifiedQueue: sortUnifiedQueue(combined) });
// },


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
//     get().rebuildUnifiedQueue();
//     return normalized;
//   },

//   updateWalkInStatus: async (id, updates) => {
//     const ticket = await updateWalkInRequest(id, updates);
//     const normalized = toWalkIn(ticket);
//     set((state) => ({
//       walkIns: state.walkIns.map((t) =>
//         t.id === id ? normalized : t
//       ),
//       get().rebuildUnifiedQueue();
//     }));
//   },

//   removeWalkIn: async (id) => {
//     await deleteWalkIn(id);
//     set((state) => ({
//       walkIns: state.walkIns.filter((t) => t.id !== id),
//     }));
//   },

//   callNextWalkIn: async (clinicId) => {
//     const targetClinic = clinicId ?? get().clinicId;
//     const ticket = await callNextWalkIn(targetClinic);
//     if (!ticket) return null;
//     const normalized = toWalkIn(ticket);
//     set((state) => ({
//       walkIns: state.walkIns.map((t) =>
//         t.id === normalized.id ? normalized : t
//       ),
//     }));
//     return normalized;
//   },
// }));

// /* ===============================
//    Selectors
// ================================== */
// export const selectAppointments = (s: OperationsState) => s.appointments;
// export const selectWalkIns = (s: OperationsState) => s.walkIns;
// export const selectWaitTime = (s: OperationsState) => s.waitTime;
// export const selectLoading = (s: OperationsState) => s.loading;
// export const selectError = (s: OperationsState) => s.error;
// export const selectClinics = (s: OperationsState) => s.clinics;
// export const selectClinicId = (s: OperationsState) => s.clinicId;
// export const selectClinicsLoaded = (s: OperationsState) => s.clinicsLoaded;


//Version #4:

// import { create } from "zustand";
// import * as commonConstants from "@walkinwatch/common/constants";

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
// } from "../features/operations/api";



// import type {
//   AppointmentApiModel,
//   AppointmentStatus,
//   ClinicApiModel,
//   CreateAppointmentPayload,
//   WalkInApiModel,
//   WalkInPriority,
//   WalkInStatus,
//   WaitTimeApiModel,
// } from "../features/operations/api";


// // ---- Realtime event payloads coming from WebSocket ----
// export type OperationsRealtimeMessage =
//   | { type: "WALKIN_CREATED"; data: WalkInApiModel }
//   | { type: "WALKIN_UPDATED"; data: WalkInApiModel }
//   | { type: "WALKIN_DELETED"; data: { id: string } }
//   | { type: "APPOINTMENT_CREATED"; data: AppointmentApiModel }
//   | { type: "APPOINTMENT_UPDATED"; data: AppointmentApiModel }
//   | { type: "APPOINTMENT_STATUS_CHANGED"; data: AppointmentApiModel }
//   | { type: "WAIT_TIME_UPDATED"; data: WaitTimeApiModel | null };

// type NullableDate = string | null;

// /* ===============================
//    Appointment Interface
// ================================== */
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

// /* ===============================
//    Walk-in Ticket Interface
// ================================== */
// export interface WalkInTicket {
//   id: string;
//   clinicId: string;
//   patientName: string;
//   reason?: string;
//   priority: WalkInPriority;
//   status: WalkInStatus;
//   token?: string;
//   tokenNumber?: string | number;
//   slotId?: string | null;
//   sourceType?: "WALK_IN" | "APPOINTMENT";
//   appointmentId?: string | null;
//   contactInfo?: string;
//   notes?: string;
//   createdAt: string;
//   updatedAt?: string;
//   calledAt?: NullableDate;
//   completedAt?: NullableDate;
// }

// /* ===============================
//    Unified Queue Item
// ================================== */
// export interface UnifiedQueueItem {
//   id: string;
//   clinicId: string;
//   patientName: string;
//   reason?: string;
//   slotId: string | null;
//   sourceType: "WALK_IN" | "APPOINTMENT";
//   appointmentId?: string | null;
//   priority: WalkInPriority | "STANDARD";
//   status: WalkInStatus | AppointmentStatus;
//   token?: string;
//   tokenNumber?: string | number;
//   createdAt: string;
//   updatedAt?: string;
// }

// /* ===============================
//    Wait Time Snapshot
// ================================== */
// export interface WaitTimeSnapshot {
//   clinicId: string;
//   averageMinutes: number;
//   updatedAt: string;
// }

// /* ===============================
//    Clinic Interface
// ================================== */
// export interface Clinic {
//   id?: string;
//   code: string;
//   name: string;
//   timezone?: string;
//   phoneNumber?: string | null;
//   addressLine1?: string | null;
//   addressLine2?: string | null;
//   city?: string | null;
//   province?: string | null;
//   postalCode?: string | null;
//   country?: string | null;
//   isActive?: boolean;
// }

// /* ===============================
//    Zustand Store Definition
// ================================== */
// interface OperationsState {
//   clinicId: string;
//   clinics: Clinic[];
//   clinicsLoaded: boolean;
//   appointments: Appointment[];
//   walkIns: WalkInTicket[];
//   waitTime: WaitTimeSnapshot | null;
//   unifiedQueue: UnifiedQueueItem[];
//   loading: boolean;
//   error: string | null;
//    // handleRealtime: (msg: OperationsRealtimeMessage) => void;


//   setClinicId: (clinicId: string) => void;
//   loadClinics: () => Promise<string | null>;
//   reset: () => void;
//   loadAll: (clinicId?: string) => Promise<void>;

//   rebuildUnifiedQueue: () => void;

//   createAppointment: (
//     payload: CreateAppointmentPayload,
//     clinicId?: string
//   ) => Promise<Appointment>;

//   updateAppointmentStatus: (
//     id: string,
//     status: AppointmentStatus
//   ) => Promise<void>;

//   updateAppointmentDetails: (
//     id: string,
//     updates: Partial<Appointment>
//   ) => Promise<void>;

//   checkInAppointment: (id: string) => Promise<void>;

//   updateClinicWaitTime: (
//     averageMinutes: number,
//     clinicId?: string
//   ) => Promise<void>;

//   issueWalkIn: (
//     payload: {
//       patientName: string;
//       reason: string;
//       priority: WalkInPriority;
//       contactInfo?: string;
//       notes?: string;
//     },
//     clinicId?: string
//   ) => Promise<WalkInTicket>;

//   updateWalkInStatus: (
//     id: string,
//     updates: Partial<
//       Pick<WalkInTicket, "status" | "priority" | "notes" | "contactInfo">
//     >
//   ) => Promise<void>;

//   removeWalkIn: (id: string) => Promise<void>;

//   callNextWalkIn: (clinicId?: string) => Promise<WalkInTicket | null>,
//     // -----------------------------
//   // Realtime WebSocket handler
//   // -----------------------------
//   handleRealtime: (msg) => {
//     const { type, data } = msg;

//     switch (type) {
//       case "WALKIN_CREATED": {
//         const ticket = toWalkIn(data as WalkInApiModel);
//         set((state) => ({
//           walkIns: [...state.walkIns, ticket],
//         }));
//         break;
//       }

//       case "WALKIN_UPDATED": {
//         const ticket = toWalkIn(data as WalkInApiModel);
//         set((state) => ({
//           walkIns: state.walkIns.map((w) =>
//             w.id === ticket.id ? ticket : w
//           ),
//         }));
//         break;
//       }

//       case "WALKIN_DELETED": {
//         const { id } = data as { id: string };
//         set((state) => ({
//           walkIns: state.walkIns.filter((w) => w.id !== id),
//         }));
//         break;
//       }

//       case "APPOINTMENT_CREATED": {
//         const appt = toAppointment(data as AppointmentApiModel);
//         set((state) => ({
//           appointments: sortAppointments([
//             ...state.appointments,
//             appt,
//           ]),
//         }));
//         break;
//       }

//       case "APPOINTMENT_UPDATED":
//       case "APPOINTMENT_STATUS_CHANGED": {
//         const appt = toAppointment(data as AppointmentApiModel);
//         set((state) => ({
//           appointments: sortAppointments(
//             state.appointments.map((a) =>
//               a.id === appt.id ? appt : a
//             )
//           ),
//         }));
//         break;
//       }

//       case "WAIT_TIME_UPDATED": {
//         const snapshot = data as WaitTimeApiModel | null;
//         set({
//           waitTime: toWaitTime(snapshot),
//         });
//         break;
//       }

//       default: {
//         // Unknown realtime event – safe no-op
//         if (process.env.NODE_ENV !== "production") {
//           console.warn("[operationsStore] Unknown realtime message", msg);
//         }
//       }
//     }

//     // Any change to walkIns / appointments should rebuild the unified queue
//     if (
//       type === "WALKIN_CREATED" ||
//       type === "WALKIN_UPDATED" ||
//       type === "WALKIN_DELETED" ||
//       type === "APPOINTMENT_CREATED" ||
//       type === "APPOINTMENT_UPDATED" ||
//       type === "APPOINTMENT_STATUS_CHANGED"
//     ) {
//       get().rebuildUnifiedQueue();
//     }
//   }
// }


// /* ===============================
//    Mappers
// ================================== */
// const toAppointment = (api: AppointmentApiModel): Appointment => ({
//   id: api.id,
//   clinicId: api.clinicId,
//   createdBy: api.createdBy,
//   patientId: api.patientId ?? null,
//   startTime: new Date(api.startTime).toISOString(),
//   durationMinutes: api.durationMinutes,
//   status: api.status,
//   waitTime: api.waitTime ?? undefined,
//   providerId: api.providerId ?? null,
//   providerName: api.providerName ?? null,
//   patientName: api.patientName ?? null,
//   reasonCode: api.reasonCode ?? null,
//   notes: api.notes ?? null,
//   contactInfo: api.contactInfo ?? null,
//   checkInTime: api.checkInTime
//     ? new Date(api.checkInTime).toISOString()
//     : null,
//   serviceStartTime: api.serviceStartTime
//     ? new Date(api.serviceStartTime).toISOString()
//     : null,
//   createdAt: new Date(api.createdAt).toISOString(),
//   updatedAt: new Date(api.updatedAt).toISOString(),
// });

// const sortAppointments = (list: Appointment[]) =>
//   [...list].sort(
//     (a, b) =>
//       new Date(a.startTime).getTime() -
//       new Date(b.startTime).getTime()
//   );

// // const toWalkIn = (api: WalkInApiModel): WalkInTicket => ({
// //   id: api.id,
// //   clinicId: api.clinicId,
// //   patientName: api.patientName ?? "Anonymous",
// //   reason: api.reason ?? "",
// //   priority: api.priority ?? "STANDARD",
// //   status: api.status ?? "WAITING",
// //   token: api.token,
// //   tokenNumber: api.tokenNumber,
// //   slotId: (api as any).slotId ?? null, // backend may not send this yet
// //   sourceType: (api as any).sourceType ?? "WALK_IN",
// //   appointmentId: (api as any).appointmentId ?? null,
// //   contactInfo: api.contactInfo,
// //   notes: api.notes,
// //   createdAt: api.createdAt
// //     ? new Date(api.createdAt).toISOString()
// //     : (api as any).issuedAt
// //     ? new Date((api as any).issuedAt).toISOString()
// //     : new Date().toISOString(),
// //   updatedAt: api.updatedAt
// //     ? new Date(api.updatedAt).toISOString()
// //     : undefined,
// //   calledAt: (api as any).calledAt
// //     ? new Date((api as any).calledAt).toISOString()
// //     : null,
// //   completedAt: (api as any).completedAt
// //     ? new Date((api as any).completedAt).toISOString()
// //     : null,
// // });

// const toWalkIn = (api: WalkInApiModel): WalkInTicket => ({
//   id: api.id,
//   clinicId: api.clinicId,
//   patientName: api.patientName ?? "Anonymous",

//   // these fields DO exist in backend (safe)
//   priority: api.priority ?? "STANDARD",
//   status: api.status ?? "WAITING",
//   token: api.token,
//   tokenNumber: api.tokenNumber,

//   // backend does NOT guarantee these → cast & default correctly
//   reason: (api as any).reason ?? "",
//   contactInfo: (api as any).contactInfo ?? undefined,
//   notes: (api as any).notes ?? undefined,

//   slotId: (api as any).slotId ?? null,
//   sourceType: (api as any).sourceType ?? "WALK_IN",
//   appointmentId: (api as any).appointmentId ?? null,

//   createdAt: api.createdAt
//     ? new Date(api.createdAt).toISOString()
//     : (api as any).issuedAt
//     ? new Date((api as any).issuedAt).toISOString()
//     : new Date().toISOString(),

//   updatedAt: api.updatedAt
//     ? new Date(api.updatedAt).toISOString()
//     : undefined,

//   calledAt: (api as any).calledAt
//     ? new Date((api as any).calledAt).toISOString()
//     : null,

//   completedAt: (api as any).completedAt
//     ? new Date((api as any).completedAt).toISOString()
//     : null,
// });


// const toWaitTime = (
//   api: WaitTimeApiModel | null
// ): WaitTimeSnapshot | null => {
//   if (!api) return null;
//   return {
//     clinicId: api.clinicId,
//     averageMinutes: api.averageMinutes,
//     updatedAt: new Date(api.updatedAt).toISOString(),
//   };
// };

// const toClinic = (api: ClinicApiModel): Clinic => ({
//   id: api.id ?? api.code ?? "UNKNOWN",
//   code: api.code,
//   name: api.name,
//   timezone: api.timezone ?? "America/Toronto",
//   phoneNumber: api.phoneNumber ?? null,
//   addressLine1: api.addressLine1 ?? null,
//   addressLine2: api.addressLine2 ?? null,
//   city: api.city ?? null,
//   province: api.province ?? null,
//   postalCode: api.postalCode ?? null,
//   country: api.country ?? null,
//   isActive: api.isActive ?? true,
// });

// const toAppointmentUpdatePayload = (
//   updates: Partial<Appointment>
// ): Partial<AppointmentApiModel> => {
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
//     payload.patientName = updates.patientName ?? undefined;
//   }
//   if (updates.reasonCode !== undefined) {
//     payload.reasonCode = updates.reasonCode ?? null;
//   }
//   if (updates.clinicId !== undefined) {
//     payload.clinicId = updates.clinicId;
//   }

//   return payload;
// };

// /* ===============================
//    Unified Queue Sort
// ================================== */
// function sortUnifiedQueue(list: UnifiedQueueItem[]): UnifiedQueueItem[] {
//   return [...list].sort((a, b) => {
//     if (a.slotId && b.slotId && a.slotId !== b.slotId) {
//       return a.slotId.localeCompare(b.slotId);
//     }
//     if (a.priority !== b.priority) {
//       return a.priority === "URGENT" ? -1 : 1;
//     }
//     return (
//       new Date(a.createdAt).getTime() -
//       new Date(b.createdAt).getTime()
//     );
//   });
// }
// /* ===============================
//    Zustand Store Implementation
// ================================== */

// export const useOperationsStore = create<OperationsState>((set, get) => ({
//   clinicId: DEFAULT_CLINIC_ID,
//   clinics: [],
//   clinicsLoaded: false,
//   appointments: [],
//   walkIns: [],
//   unifiedQueue: [],
//   waitTime: null,
//   loading: false,
//   error: null,

//   setClinicId: (clinicId) => set({ clinicId }),

//   loadClinics: async () => {
//     try {
//       const clinics = await fetchClinics();
//       const normalized = clinics
//         .map((c) => {
//           const { id, ...rest } = c;
//           return {
//             id: id ?? c.code,
//             ...rest,
//           };
//         })
//         .filter((c) => c.isActive);

//       let nextId = get().clinicId;
//       if (!normalized.some((c) => c.id === nextId)) {
//         nextId = normalized[0]?.id ?? DEFAULT_CLINIC_ID;
//       }

//       set({
//         clinics: normalized,
//         clinicsLoaded: true,
//         clinicId: nextId,
//         error: null,
//       });

//       return nextId;
//     } catch (err) {
//       set({ error: "Unable to load clinics", clinicsLoaded: true });
//       throw err;
//     }
//   },

//   reset: () =>
//     set({
//       appointments: [],
//       walkIns: [],
//       unifiedQueue: [],
//       waitTime: null,
//       loading: false,
//       error: null,
//     }),

//   loadAll: async (clinicId) => {
//     const target = clinicId ?? get().clinicId;
//     set({ loading: true, error: null });

//     try {
//       const [appointments, walkIns, waitTime] = await Promise.all([
//         fetchAppointments(target),
//         fetchWalkIns(target),
//         fetchWaitTime(target),
//       ]);

//       set({
//         appointments: sortAppointments(appointments.map(toAppointment)),
//         walkIns: walkIns.map(toWalkIn),
//         waitTime: toWaitTime(waitTime),
//         loading: false,
//       });

//       get().rebuildUnifiedQueue();
//     } catch {
//       set({ loading: false });
//     }
//   },

//   rebuildUnifiedQueue: () => {
//     const { walkIns, appointments } = get();

//     const walkItems: UnifiedQueueItem[] = walkIns.map((w) => ({
//       id: w.id,
//       clinicId: w.clinicId,
//       patientName: w.patientName,
//       reason: w.reason,
//       slotId: w.slotId ?? null,
//       sourceType: "WALK_IN",
//       appointmentId: null,
//       priority: w.priority,
//       status: w.status,
//       token: w.token,
//       tokenNumber: w.tokenNumber,
//       createdAt: w.createdAt,
//       updatedAt: w.updatedAt,
//     }));

//     const apptItems: UnifiedQueueItem[] = appointments
//       .filter((a) => a.status === "CHECKED_IN")
//       .map((a) => ({
//         id: a.id,
//         clinicId: a.clinicId,
//         patientName: a.patientName ?? "Unknown",
//         reason: a.reasonCode ?? undefined,
//         slotId: a.startTime,
//         sourceType: "APPOINTMENT",
//         appointmentId: a.id,
//         priority: "STANDARD",
//         status: a.status,
//         createdAt: a.createdAt,
//         updatedAt: a.updatedAt,
//       }));

//     set({
//       unifiedQueue: sortUnifiedQueue([...walkItems, ...apptItems]),
//     });
//   },

//   createAppointment: async (payload, clinicId) => {
//     const target = clinicId ?? get().clinicId;
//     const appt = await createAppointmentRequest(target, payload);
//     const normalized = toAppointment(appt);

//     set((state) => ({
//       appointments: sortAppointments([...state.appointments, normalized]),
//     }));

//     get().rebuildUnifiedQueue();
//     return normalized;
//   },

//   updateAppointmentStatus: async (id, status) => {
//     const updated = await updateAppointmentStatusRequest(id, status);
//     const normalized = toAppointment(updated);

//     set((state) => ({
//       appointments: state.appointments.map((a) =>
//         a.id === id ? normalized : a
//       ),
//     }));

//     get().rebuildUnifiedQueue();
//   },

//   updateAppointmentDetails: async (id, updates) => {
//     const updated = await updateAppointmentRequest(
//       id,
//       toAppointmentUpdatePayload(updates)
//     );
//     const normalized = toAppointment(updated);

//     set((state) => ({
//       appointments: state.appointments.map((a) =>
//         a.id === id ? normalized : a
//       ),
//     }));

//     get().rebuildUnifiedQueue();
//   },

//   checkInAppointment: async (id) => {
//     const updated = await updateAppointmentStatusRequest(id, "CHECKED_IN");
//     const normalized = toAppointment(updated);

//     set((state) => ({
//       appointments: state.appointments.map((a) =>
//         a.id === id ? normalized : a
//       ),
//     }));

//     get().rebuildUnifiedQueue();
//   },

//   updateClinicWaitTime: async (averageMinutes, clinicId) => {
//     const target = clinicId ?? get().clinicId;
//     const snapshot = await updateWaitTimeRequest(target, averageMinutes);
//     set({ waitTime: toWaitTime(snapshot) });
//   },

//   issueWalkIn: async (payload, clinicId) => {
//     const target = clinicId ?? get().clinicId;
//     const ticket = await createWalkInRequest(target, payload);
//     const normalized = toWalkIn(ticket);

//     set((state) => ({
//       walkIns: [...state.walkIns, normalized],
//     }));

//     get().rebuildUnifiedQueue();
//     return normalized;
//   },

//   updateWalkInStatus: async (id, updates) => {
//     const updated = await updateWalkInRequest(id, updates);
//     const normalized = toWalkIn(updated);

//     set((state) => ({
//       walkIns: state.walkIns.map((w) =>
//         w.id === id ? normalized : w
//       ),
//     }));

//     get().rebuildUnifiedQueue();
//   },

//   removeWalkIn: async (id) => {
//     await deleteWalkIn(id);

//     set((state) => ({
//       walkIns: state.walkIns.filter((w) => w.id !== id),
//     }));

//     get().rebuildUnifiedQueue();
//   },

//   callNextWalkIn: async (clinicId) => {
//     const target = clinicId ?? get().clinicId;
//     const next = await callNextWalkIn(target);

//     if (!next) return null;

//     const normalized = toWalkIn(next);

//     set((state) => ({
//       walkIns: state.walkIns.map((w) =>
//         w.id === normalized.id ? normalized : w
//       ),
//     }));

//     get().rebuildUnifiedQueue();
//     return normalized;
//   },
// }));

// /* ===============================
//    Selectors
// ================================== */
// export const selectAppointments = (s: OperationsState) => s.appointments;
// export const selectWalkIns = (s: OperationsState) => s.walkIns;
// export const selectUnifiedQueue = (s: OperationsState) => s.unifiedQueue;
// export const selectWaitTime = (s: OperationsState) => s.waitTime;
// export const selectClinics = (s: OperationsState) => s.clinics;
// export const selectClinicId = (s: OperationsState) => s.clinicId;
// export const selectClinicsLoaded = (s: OperationsState) => s.clinicsLoaded;
// export const selectLoading = (s: OperationsState) => s.loading;
// export const selectError = (s: OperationsState) => s.error;

//Version #5:

import { create } from "zustand";
import * as commonConstants from "@walkinwatch/common/constants";
import { toast } from "react-hot-toast";   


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



// ---------------------------
// WebSocket realtime messages
// ---------------------------
export type OperationsRealtimeMessage =
  | { type: "WALKIN_CREATED"; data: WalkInApiModel }
  | { type: "WALKIN_UPDATED"; data: WalkInApiModel }
  | { type: "WALKIN_DELETED"; data: { id: string } }
  | { type: "APPOINTMENT_CREATED"; data: AppointmentApiModel }
  | { type: "APPOINTMENT_UPDATED"; data: AppointmentApiModel }
  | { type: "APPOINTMENT_STATUS_CHANGED"; data: AppointmentApiModel }
  | { type: "WAIT_TIME_UPDATED"; data: WaitTimeApiModel | null }

  // NEW EVENTS — CORRECT SHAPE
  | { type: "CALL_NEXT"; data: WalkInApiModel }

  | {
      type: "QUEUE_SNAPSHOT";
      data: Array<WalkInApiModel | AppointmentApiModel>;
    }

  | {
      type: "PATIENT_NEAR_FRONT";
      data: {
        ticketId: string;
        position: number;
      };
    }

  | {
      type: "PATIENT_READY";
      data: {
        ticketId: string;
        position: number;
      };
    };
type NullableDate = string | null;
    

// ---------------------------
// Appointment
// ---------------------------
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

// ---------------------------
// Walk-In Ticket
// ---------------------------
export interface WalkInTicket {
  id: string;
  clinicId: string;
  patientName: string;
  reason?: string;
  priority: WalkInPriority;
  status: WalkInStatus;
  token?: string;
  tokenNumber?: string | number;
  slotId?: string | null;
  sourceType?: "WALK_IN" | "APPOINTMENT";
  appointmentId?: string | null;
  contactInfo?: string;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
  calledAt?: NullableDate;
  completedAt?: NullableDate;
}

// ---------------------------
// Unified Queue Item
// ---------------------------
export interface UnifiedQueueItem {
  id: string;
  clinicId: string;
  patientName: string;
  reason?: string;
  slotId: string | null;
  sourceType: "WALK_IN" | "APPOINTMENT";
  appointmentId?: string | null;
  priority: WalkInPriority | "STANDARD";
  status: WalkInStatus | AppointmentStatus;
  token?: string;
  tokenNumber?: string | number;
  createdAt: string;
  updatedAt?: string;
}

// ---------------------------
// Wait Time
// ---------------------------
export interface WaitTimeSnapshot {
  clinicId: string;
  averageMinutes: number;
  updatedAt: string;
}

// ---------------------------
// Clinic
// ---------------------------
export interface Clinic {
  id?: string;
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

// Ensures snapshot items ALWAYS have a sourceType
export type SnapshotItem =
  | (WalkInApiModel & { sourceType: "WALK_IN" })
  | (AppointmentApiModel & { sourceType: "APPOINTMENT" });


// ---------------------------------------------------------
// MAPPERS — MUST BE ABOVE ZUSTAND
// ---------------------------------------------------------

const toAppointment = (api: AppointmentApiModel): Appointment => ({
  id: api.id,
  clinicId: api.clinicId,
  createdBy: api.createdBy,
  patientId: api.patientId ?? null,
  startTime: new Date(api.startTime).toISOString(),
  durationMinutes: api.durationMinutes,
  status: api.status,
  waitTime: api.waitTime ?? undefined,
  providerId: api.providerId ?? null,
  providerName: api.providerName ?? null,
  patientName: api.patientName ?? null,
  reasonCode: api.reasonCode ?? null,
  notes: api.notes ?? null,
  contactInfo: api.contactInfo ?? null,
  checkInTime: api.checkInTime
    ? new Date(api.checkInTime).toISOString()
    : null,
  serviceStartTime: api.serviceStartTime
    ? new Date(api.serviceStartTime).toISOString()
    : null,
  createdAt: new Date(api.createdAt).toISOString(),
  updatedAt: new Date(api.updatedAt).toISOString(),
});

const toWalkIn = (api: WalkInApiModel): WalkInTicket => ({
  id: api.id,
  clinicId: api.clinicId,
  patientName: api.patientName ?? "Anonymous",

  priority: api.priority ?? "STANDARD",
  status: api.status ?? "WAITING",
  token: api.token,
  tokenNumber: api.tokenNumber,

  reason: (api as any).reason ?? "",
  contactInfo: (api as any).contactInfo ?? undefined,
  notes: (api as any).notes ?? undefined,

  slotId: (api as any).slotId ?? null,
  sourceType: (api as any).sourceType ?? "WALK_IN",
  appointmentId: (api as any).appointmentId ?? null,

  createdAt: api.createdAt
    ? new Date(api.createdAt).toISOString()
    : (api as any).issuedAt
    ? new Date((api as any).issuedAt).toISOString()
    : new Date().toISOString(),

  updatedAt: api.updatedAt
    ? new Date(api.updatedAt).toISOString()
    : undefined,

  calledAt: (api as any).calledAt
    ? new Date((api as any).calledAt).toISOString()
    : null,

  completedAt: (api as any).completedAt
    ? new Date((api as any).completedAt).toISOString()
    : null,
});

const toWaitTime = (
  api: WaitTimeApiModel | null
): WaitTimeSnapshot | null => {
  if (!api) return null;
  return {
    clinicId: api.clinicId,
    averageMinutes: api.averageMinutes,
    updatedAt: new Date(api.updatedAt).toISOString(),
  };
};

const toClinic = (api: ClinicApiModel): Clinic => ({
  id: api.id ?? api.code ?? "UNKNOWN",
  code: api.code,
  name: api.name,
  timezone: api.timezone ?? "America/Toronto",
  phoneNumber: api.phoneNumber ?? null,
  addressLine1: api.addressLine1 ?? null,
  addressLine2: api.addressLine2 ?? null,
  city: api.city ?? null,
  province: api.province ?? null,
  postalCode: api.postalCode ?? null,
  country: api.country ?? null,
  isActive: api.isActive ?? true,
});

// ✔️ FIXED: moved above Zustand
const toAppointmentUpdatePayload = (
  updates: Partial<Appointment>
): Partial<AppointmentApiModel> => {
  const payload: Partial<AppointmentApiModel> = {};

  if (updates.startTime !== undefined) payload.startTime = updates.startTime;
  if (updates.durationMinutes !== undefined)
    payload.durationMinutes = updates.durationMinutes;
  if (updates.status !== undefined) payload.status = updates.status;
  if (updates.patientId !== undefined)
    payload.patientId = updates.patientId ?? null;
  if (updates.contactInfo !== undefined)
    payload.contactInfo = updates.contactInfo ?? null;
  if (updates.notes !== undefined) payload.notes = updates.notes ?? null;
  if (updates.waitTime !== undefined) payload.waitTime = updates.waitTime;
  if (updates.checkInTime !== undefined)
    payload.checkInTime = updates.checkInTime ?? undefined;
  if (updates.serviceStartTime !== undefined)
    payload.serviceStartTime = updates.serviceStartTime ?? undefined;
  if (updates.providerId !== undefined)
    payload.providerId = updates.providerId ?? null;
  if (updates.providerName !== undefined)
    payload.providerName = updates.providerName ?? null;
  if (updates.patientName !== undefined)
    payload.patientName = updates.patientName ?? undefined;
  if (updates.reasonCode !== undefined)
    payload.reasonCode = updates.reasonCode ?? null;
  if (updates.clinicId !== undefined)
    payload.clinicId = updates.clinicId;

  return payload;
};

// ============================================================================
// V4 — WEBSOCKET REALTIME ENGINE
// ============================================================================

let ws: WebSocket | null = null;
let reconnectTimer: any = null;
let heartbeatTimer: any = null;

const WS_URL = `${import.meta.env.VITE_API_BASE_WS ?? "ws://localhost:3000"}/realtime`;

let lastClinicId: string | null = null;
let reconnectAttempts = 0;


// ------------------------------------------------------------
// Start heartbeat (ping every 25 seconds)
// ------------------------------------------------------------
function startHeartbeat() {
  clearInterval(heartbeatTimer);
  heartbeatTimer = setInterval(() => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: "PING" }));
    }
  }, 25000);
}

// ------------------------------------------------------------
// Attempt reconnect with exponential backoff
// ------------------------------------------------------------
function scheduleReconnect(store: any) {
  if (reconnectTimer) return;

  reconnectAttempts++;
  const delay = Math.min(1000 * reconnectAttempts, 10000); // max 10 sec

  reconnectTimer = setTimeout(() => {
    reconnectTimer = null;
    connectOperationsRealtime(store);
  }, delay);
}


// ------------------------------------------------------------
// Attach WebSocket listeners
// ------------------------------------------------------------
function attachListeners(store: any) {
  if (!ws) return;

  ws.onopen = () => {
    reconnectAttempts = 0;

    if (import.meta.env.MODE !== "production") {
      console.log("[WS] Connected");
    }

    ws?.send(
      JSON.stringify({
        type: "SUBSCRIBE",
        clinicId: store.getState().clinicId,
      })
    );

    startHeartbeat();
  };

  ws.onclose = () => {
    if (import.meta.env.MODE !== "production") {
      console.log("[WS] Disconnected");
    }
    scheduleReconnect(store);
  };

  ws.onerror = () => {
    if (import.meta.env.MODE !== "production") {
      console.error("[WS] Error");
    }
    ws?.close();
  };

  ws.onmessage = (event) => {
    let json: any;
    try {
      json = JSON.parse(event.data);
    } catch {
      console.warn("[WS] Invalid JSON", event.data);
      return;
    }

    if (json.type === "PONG") return;

    if (import.meta.env.MODE !== "production") {
      console.log("[WS] Message:", json);
    }

    store.getState().handleRealtime(json);
  };
}


// ------------------------------------------------------------
// Connect WebSocket — CALL THIS ONCE at app load
// ------------------------------------------------------------
// export function connectOperationsRealtime(store: any) {
//   const clinicId = store.getState().clinicId;

//   // Re-subscribe if clinic changed (clinic switch)
//   if (lastClinicId && lastClinicId !== clinicId && ws) {
//     ws.send(JSON.stringify({ type: "SUBSCRIBE", clinicId }));
//   }

//   lastClinicId = clinicId;

//   // Already connected?
//   if (ws && ws.readyState === WebSocket.OPEN) return;

//   // Create WS
//   ws = new WebSocket(WS_URL);
//   attachListeners(store);
// }

export function connectOperationsRealtime(store: any) {
  const token = localStorage.getItem("token");

  // IMPORTANT: send token via query string
  const socket = new WebSocket(
    `ws://localhost:3001/realtime?token=${token}`
  );

  socket.onopen = () => {
    console.log("[WS] Connected");
  };

  socket.onmessage = (msg) => {
    const data = JSON.parse(msg.data);
    store.getState().handleRealtimeUpdate(data);
  };

  socket.onclose = () => {
    console.log("[WS] Disconnected");
  };
}



// ------------------------------------------------------------
// Disconnect (logout / teardown)
// ------------------------------------------------------------
export function disconnectOperationsRealtime() {
  if (import.meta.env.MODE!== "production") {
    console.log("[WS] Manual disconnect");
  }

  clearInterval(heartbeatTimer);
  clearTimeout(reconnectTimer);

  if (ws) {
    ws.onopen = null;
    ws.onclose = null;
    ws.onerror = null;
    ws.onmessage = null;
    ws.close();
  }

  ws = null;
  reconnectTimer = null;
  reconnectAttempts = 0;
}


// ---------------------------------------------------------
// Queue Sort
// ---------------------------------------------------------
const sortAppointments = (list: Appointment[]) =>
  [...list].sort(
    (a, b) =>
      new Date(a.startTime).getTime() -
      new Date(b.startTime).getTime()
  );

function sortUnifiedQueue(list: UnifiedQueueItem[]): UnifiedQueueItem[] {
  return [...list].sort((a, b) => {
    if (a.slotId && b.slotId && a.slotId !== b.slotId) {
      return a.slotId.localeCompare(b.slotId);
    }
    if (a.priority !== b.priority) {
      return a.priority === "URGENT" ? -1 : 1;
    }
    return (
      new Date(a.createdAt).getTime() -
      new Date(b.createdAt).getTime()
    );
  });
}


// ---------------------------------------------------------
// ZUSTAND STORE
// ---------------------------------------------------------
interface OperationsState {
  clinicId: string;
  clinics: Clinic[];
  clinicsLoaded: boolean;
  appointments: Appointment[];
  walkIns: WalkInTicket[];
  waitTime: WaitTimeSnapshot | null;
  unifiedQueue: UnifiedQueueItem[];
  loading: boolean;
  error: string | null;
  highlightedTicketId?: string | null;
  

  setClinicId: (clinicId: string) => void;
  loadClinics: () => Promise<string | null>;
  reset: () => void;
  loadAll: (clinicId?: string) => Promise<void>;

  rebuildUnifiedQueue: () => void;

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

  checkInAppointment: (id: string) => Promise<void>;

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

  handleRealtime: (msg: OperationsRealtimeMessage) => void;
  calculateWaitEstimates: () => void;
}


// ---------------------------
// STORE START
// ---------------------------
export const useOperationsStore = create<OperationsState>((set, get) => ({
  clinicId: DEFAULT_CLINIC_ID,
  clinics: [],
  clinicsLoaded: false,
  appointments: [],
  walkIns: [],
  unifiedQueue: [],
  waitTime: null,
  loading: false,
  error: null,
  highlightedTicketId: null,
  // ------------------------
  setClinicId: (clinicId) => set({ clinicId }),

  // ------------------------
  loadClinics: async () => {
    try {
      const clinics = await fetchClinics();
      // const normalized = clinics
      //   .map((c) => ({
      //     id: c.id ?? c.code,
      //     ...c,
      //   }))
      //   .filter((c) => c.isActive);
      const normalized = clinics
          .map((c) => {
            const { id, ...rest } = c;

            // Remove id from rest explicitly
            const cleanRest = { ...rest };
            delete (cleanRest as any).id;

            return {
              id: id ?? c.code,
              ...cleanRest,
            };
          })
          .filter((c) => c.isActive);


      let nextId = get().clinicId;
      if (!normalized.some((c) => c.id === nextId)) {
        nextId = normalized[0]?.id ?? DEFAULT_CLINIC_ID;
      }

      set({
        clinics: normalized,
        clinicsLoaded: true,
        clinicId: nextId,
        error: null,
      });

      return nextId;
    } catch (err) {
      set({ error: "Unable to load clinics", clinicsLoaded: true });
      throw err;
    }
  },

  // ------------------------
  reset: () =>
    set({
      appointments: [],
      walkIns: [],
      unifiedQueue: [],
      waitTime: null,
      loading: false,
      error: null,
    }),

  // ------------------------
  loadAll: async (clinicId) => {
    const target = clinicId ?? get().clinicId;
    set({ loading: true, error: null });

    try {
      const [appointments, walkIns, waitTime] = await Promise.all([
        fetchAppointments(target),
        fetchWalkIns(target),
        fetchWaitTime(target),
      ]);

      set({
        appointments: sortAppointments(appointments.map(toAppointment)),
        walkIns: walkIns.map(toWalkIn),
        waitTime: toWaitTime(waitTime),
        loading: false,
      });

      get().rebuildUnifiedQueue();
    } catch {
      set({ loading: false });
    }
  },

  // ------------------------
  rebuildUnifiedQueue: () => {
    const { walkIns, appointments } = get();

    const walkItems: UnifiedQueueItem[] = walkIns.map((w) => ({
      id: w.id,
      clinicId: w.clinicId,
      patientName: w.patientName,
      reason: w.reason,
      slotId: w.slotId ?? null,
      sourceType: "WALK_IN",
      appointmentId: null,
      priority: w.priority,
      status: w.status,
      token: w.token,
      tokenNumber: w.tokenNumber,
      createdAt: w.createdAt,
      updatedAt: w.updatedAt,
    }));
    const apptItems: UnifiedQueueItem[] = appointments
      .filter((a) => a.status === "CHECKED_IN")
      .map((a) => ({
        id: a.id,
        clinicId: a.clinicId,
        patientName: a.patientName ?? "Unknown",
        reason: a.reasonCode ?? undefined,
        slotId: a.startTime,
        sourceType: "APPOINTMENT",
        appointmentId: a.id,
        priority: "STANDARD",
        status: a.status,
        createdAt: a.createdAt,
        updatedAt: a.updatedAt,
      }));

    set({
      unifiedQueue: sortUnifiedQueue([...walkItems, ...apptItems]),
    });
     get().calculateWaitEstimates();
  },

  calculateWaitEstimates: () => {
    const { unifiedQueue, waitTime } = get()

    const avg = waitTime?.averageMinutes ?? 10

    const updated = unifiedQueue.map((item, index) => {
      const waitMinutes = index * avg

      const estimated = new Date()
      estimated.setMinutes(estimated.getMinutes() + waitMinutes)

      return {
        ...item,
        waitMinutes,
        estimatedStart: estimated.toISOString()
      }
    })

    set({ unifiedQueue: updated })
  },
  

  // ------------------------
  createAppointment: async (payload, clinicId) => {
    const target = clinicId ?? get().clinicId;
    const appt = await createAppointmentRequest(target, payload);
    const normalized = toAppointment(appt);

    set((state) => ({
      appointments: sortAppointments([...state.appointments, normalized]),
    }));

    get().rebuildUnifiedQueue();
    return normalized;
  },

  // ------------------------
  updateAppointmentStatus: async (id, status) => {
    const updated = await updateAppointmentStatusRequest(id, status);
    const normalized = toAppointment(updated);

    set((state) => ({
      appointments: state.appointments.map((a) =>
        a.id === id ? normalized : a
      ),
    }));

    get().rebuildUnifiedQueue();
  },

  // ------------------------
  updateAppointmentDetails: async (id, updates) => {
    const updated = await updateAppointmentRequest(
      id,
      toAppointmentUpdatePayload(updates)
    );

    const normalized = toAppointment(updated);

    set((state) => ({
      appointments: state.appointments.map((a) =>
        a.id === id ? normalized : a
      ),
    }));

    get().rebuildUnifiedQueue();
  },

  // ------------------------
  checkInAppointment: async (id) => {
    const updated = await updateAppointmentStatusRequest(id, "CHECKED_IN");
    const normalized = toAppointment(updated);

    set((state) => ({
      appointments: state.appointments.map((a) =>
        a.id === id ? normalized : a
      ),
    }));

    get().rebuildUnifiedQueue();
  },

  // ------------------------
  updateClinicWaitTime: async (averageMinutes, clinicId) => {
    const target = clinicId ?? get().clinicId;
    const snapshot = await updateWaitTimeRequest(target, averageMinutes);
    set({ waitTime: toWaitTime(snapshot) });
  },

  // ------------------------
  issueWalkIn: async (payload, clinicId) => {
    const target = clinicId ?? get().clinicId;
    const ticket = await createWalkInRequest(target, payload);
    const normalized = toWalkIn(ticket);

    set((state) => ({
      walkIns: [...state.walkIns, normalized],
    }));

    get().rebuildUnifiedQueue();
    return normalized;
  },

  // ------------------------
  updateWalkInStatus: async (id, updates) => {
    const updated = await updateWalkInRequest(id, updates);
    const normalized = toWalkIn(updated);

    set((state) => ({
      walkIns: state.walkIns.map((w) =>
        w.id === id ? normalized : w
      ),
    }));

    get().rebuildUnifiedQueue();
  },

  // ------------------------
  removeWalkIn: async (id) => {
    await deleteWalkIn(id);

    set((state) => ({
      walkIns: state.walkIns.filter((w) => w.id !== id),
    }));

    get().rebuildUnifiedQueue();
  },

  // ------------------------
  callNextWalkIn: async (clinicId) => {
    const target = clinicId ?? get().clinicId;
    const next = await callNextWalkIn(target);

    if (!next) return null;

    const normalized = toWalkIn(next);

    set((state) => ({
      walkIns: state.walkIns.map((w) =>
        w.id === normalized.id ? normalized : w
      ),
    }));

    get().rebuildUnifiedQueue();
    return normalized;
  },

  // ----------------------------------------------------
  // REALTIME WEB SOCKET HANDLER
  // ----------------------------------------------------
  handleRealtime: (msg) => {
    const { type, data } = msg;

    switch (type) {
      case "WALKIN_CREATED": {
        const ticket = toWalkIn(data);
        set((state) => ({
          walkIns: [...state.walkIns, ticket],
        }));
        break;
      }

      case "WALKIN_UPDATED": {
        const ticket = toWalkIn(data);
        set((state) => ({
          walkIns: state.walkIns.map((w) =>
            w.id === ticket.id ? ticket : w
          ),
        }));
        break;
      }

      case "WALKIN_DELETED": {
        const { id } = data;
        set((state) => ({
          walkIns: state.walkIns.filter((w) => w.id !== id),
        }));
        break;
      }

      case "APPOINTMENT_CREATED": {
        const appt = toAppointment(data);
        set((state) => ({
          appointments: sortAppointments([
            ...state.appointments,
            appt,
          ]),
        }));
        break;
      }

      case "APPOINTMENT_UPDATED":
      case "APPOINTMENT_STATUS_CHANGED": {
        const appt = toAppointment(data);
        set((state) => ({
          appointments: sortAppointments(
            state.appointments.map((a) =>
              a.id === appt.id ? appt : a
            )
          ),
        }));
        break;
      }

      case "WAIT_TIME_UPDATED": {
        const snapshot = data;
        set({
          waitTime: toWaitTime(snapshot),
        });
        break;
      }

      // -----------------------------------------------------
          // REALTIME: CALL_NEXT
          // -----------------------------------------------------
          case "CALL_NEXT": {
            const ticket = toWalkIn(data);

            set((state) => ({
              walkIns: state.walkIns.map((w) =>
                w.id === ticket.id ? ticket : w
              ),
            }));

            get().rebuildUnifiedQueue();
            break;
          }

          // -----------------------------------------------------
          // REALTIME: QUEUE_SNAPSHOT (full replace)
          // -----------------------------------------------------
          case "QUEUE_SNAPSHOT": {
                const snapshot = data as SnapshotItem[];

                const walkIns = snapshot
                  .filter((i) => i.sourceType === "WALK_IN")
                  .map((i) => toWalkIn(i as WalkInApiModel));

                const appts = snapshot
                  .filter((i) => i.sourceType === "APPOINTMENT")
                  .map((i) => toAppointment(i as AppointmentApiModel));

                set({
                  walkIns,
                  appointments: sortAppointments(appts),
                });

                get().rebuildUnifiedQueue();
                break;
              }
          // -----------------------------------------------------
          // REALTIME: PATIENT NEAR FRONT
          // -----------------------------------------------------
          case "PATIENT_NEAR_FRONT": {
                window.dispatchEvent(
                  new CustomEvent("patient-near-front", {
                    detail: {
                      ticketId: data.ticketId,
                      position: data.position,
                    },
                  })
                );
                break;
              }

              case "PATIENT_READY": {
                window.dispatchEvent(
                  new CustomEvent("patient-ready", {
                    detail: {
                      ticketId: data.ticketId,
                      position: data.position,
                    },
                  })
                );
                break;
              }


      default: {
        if (import.meta.env.MODE !== "production") {
          console.warn("[operationsStore] Unknown realtime message", msg);
          
        }
      }
      
    }

    if (
      type === "WALKIN_CREATED" ||
      type === "WALKIN_UPDATED" ||
      type === "WALKIN_DELETED" ||
      type === "APPOINTMENT_CREATED" ||
      type === "APPOINTMENT_UPDATED" ||
      type === "APPOINTMENT_STATUS_CHANGED"
    ) {
      get().rebuildUnifiedQueue();
      
    }
  },
}));
// ---------------------------------------------------------
// BACKGROUND ETA REFRESH ENGINE (Step 14)
// ---------------------------------------------------------

// ---------------------------------------------------------
// SELECTORS
// ---------------------------------------------------------
export const selectAppointments = (s: OperationsState) => s.appointments;
export const selectWalkIns = (s: OperationsState) => s.walkIns;
export const selectUnifiedQueue = (s: OperationsState) => s.unifiedQueue;
export const selectWaitTime = (s: OperationsState) => s.waitTime;
export const selectClinics = (s: OperationsState) => s.clinics;
export const selectClinicId = (s: OperationsState) => s.clinicId;
export const selectClinicsLoaded = (s: OperationsState) => s.clinicsLoaded;
export const selectLoading = (s: OperationsState) => s.loading;
export const selectError = (s: OperationsState) => s.error;
