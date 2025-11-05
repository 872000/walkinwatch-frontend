import { create } from 'zustand';
import type { ClinicAvailabilitySlot, ClinicRealtimeListing } from '@walkinwatch/common/types';

import * as commonConstants from '@walkinwatch/common/constants';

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
} from '../features/operations/api';
import type {
  AppointmentApiModel,
  AppointmentStatus,
  ClinicApiModel,
  CreateAppointmentPayload,
  WalkInApiModel,
  WalkInPriority,
  WalkInStatus,
  WaitTimeApiModel,
} from '../features/operations/api';

type NullableDate = string | null;

const formatWaitTimeLabel = (minutes?: number | null): string | undefined => {
  if (typeof minutes !== 'number' || Number.isNaN(minutes)) {
    return undefined;
  }
  const normalized = Math.max(0, Math.round(minutes));
  return `${normalized} min`;
};

const sanitizeServices = (services?: string[] | null): string[] | undefined => {
  if (!Array.isArray(services)) {
    return undefined;
  }

  const normalized = services
    .map((service) => (typeof service === 'string' ? service.trim() : ''))
    .filter((service) => service.length > 0);

  return normalized.length > 0 ? normalized : [];
};

const normalizeTimeSlots = (
  slots?: ClinicAvailabilitySlot[] | null,
): ClinicAvailabilitySlot[] | undefined => {
  if (!Array.isArray(slots)) {
    return undefined;
  }

  const normalized = slots.filter(
    (slot) => slot && typeof slot.date === 'string' && typeof slot.time === 'string',
  );

  return normalized.length > 0 ? normalized : [];
};

const buildFormattedAddress = (clinic: ClinicApiModel): string | undefined => {
  const segments: string[] = [];
  const push = (value?: string | null) => {
    if (value && value.trim().length > 0) {
      segments.push(value.trim());
    }
  };

  push(clinic.addressLine1);
  push(clinic.addressLine2);

  const cityProvince = [clinic.city, clinic.province]
    .map((value) => (typeof value === 'string' ? value.trim() : ''))
    .filter((value) => value.length > 0)
    .join(', ');
  if (cityProvince) {
    segments.push(cityProvince);
  }

  const postalCountry = [clinic.postalCode, clinic.country]
    .map((value) => (typeof value === 'string' ? value.trim() : ''))
    .filter((value) => value.length > 0)
    .join(' ');
  if (postalCountry) {
    segments.push(postalCountry);
  }

  return segments.length > 0 ? segments.join(', ') : undefined;
};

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

export interface Clinic {
  id: string;
  code?: string;
  name: string;
  timezone?: string;
  phoneNumber?: string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  province?: string | null;
  postalCode?: string | null;
  country?: string | null;
  formattedAddress?: string;
  isActive?: boolean;
  waitTime?: string;
  distance?: string;
  rating?: number;
  numberOfRatings?: number;
  imageURL?: string | null;
  isOpen?: boolean;
  services?: string[];
  coordinate?: ClinicRealtimeListing['coordinate'];
  availableTimeSlots?: ClinicAvailabilitySlot[];
  bookingHorizonDays?: number | null;
}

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
  applyClinicRealtimeSnapshot: (clinics: ClinicRealtimeListing[]) => void;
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
  checkInTime: apiModel.checkInTime ? new Date(apiModel.checkInTime).toISOString() : null,
  serviceStartTime: apiModel.serviceStartTime
    ? new Date(apiModel.serviceStartTime).toISOString()
    : null,
  createdAt: new Date(apiModel.createdAt).toISOString(),
  updatedAt: new Date(apiModel.updatedAt).toISOString(),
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

const toClinic = (apiModel: ClinicApiModel): Clinic => {
  const metadata = apiModel.metadata ?? undefined;

  return {
    id: apiModel.id,
    code: apiModel.code,
    name: apiModel.name,
    timezone: apiModel.timezone,
    phoneNumber: apiModel.phoneNumber ?? null,
    addressLine1: apiModel.addressLine1 ?? null,
    addressLine2: apiModel.addressLine2 ?? null,
    city: apiModel.city ?? null,
    province: apiModel.province ?? null,
    postalCode: apiModel.postalCode ?? null,
    country: apiModel.country ?? null,
    formattedAddress: buildFormattedAddress(apiModel),
    isActive: apiModel.isActive,
    waitTime: formatWaitTimeLabel(metadata?.waitTimeMinutes ?? undefined),
    rating: typeof metadata?.rating === 'number' ? metadata.rating : undefined,
    numberOfRatings: typeof metadata?.numberOfRatings === 'number'
      ? metadata.numberOfRatings
      : undefined,
    imageURL: metadata?.imageUrl ?? undefined,
    isOpen: metadata?.isOpen ?? undefined,
    services: sanitizeServices(metadata?.services),
    coordinate: metadata?.location ?? undefined,
    availableTimeSlots: normalizeTimeSlots(metadata?.availableTimeSlots),
    bookingHorizonDays: typeof metadata?.bookingHorizonDays === 'number'
      ? metadata.bookingHorizonDays
      : undefined,
  };
};

const toAppointmentUpdatePayload = (updates: Partial<Appointment>): Partial<AppointmentApiModel> => {
  const payload: Partial<AppointmentApiModel> = {};

  if (updates.startTime !== undefined) {
    payload.startTime = updates.startTime;
  }
  if (updates.durationMinutes !== undefined) {
    payload.durationMinutes = updates.durationMinutes;
  }
  if (updates.status !== undefined) {
    payload.status = updates.status;
  }
  if (updates.patientId !== undefined) {
    payload.patientId = updates.patientId ?? null;
  }
  if (updates.contactInfo !== undefined) {
    payload.contactInfo = updates.contactInfo ?? null;
  }
  if (updates.notes !== undefined) {
    payload.notes = updates.notes ?? null;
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
  if (updates.providerId !== undefined) {
    payload.providerId = updates.providerId ?? null;
  }
  if (updates.providerName !== undefined) {
    payload.providerName = updates.providerName ?? null;
  }
  if (updates.patientName !== undefined) {
    payload.patientName =
      updates.patientName === null ? undefined : updates.patientName;
  }
  if (updates.reasonCode !== undefined) {
    payload.reasonCode = updates.reasonCode ?? null;
  }
  if (updates.clinicId !== undefined) {
    payload.clinicId = updates.clinicId;
  }

  return payload;
};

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
      const existingMap = new Map(get().clinics.map((clinic) => [clinic.id, clinic]));
      const normalized = clinics
        .map(toClinic)
        .filter((clinic) => clinic.isActive !== false);
      const merged = normalized.map((clinic) => {
        const existing = existingMap.get(clinic.id);
        if (!existing) {
          return clinic;
        }

        const mergedClinic: Clinic = {
          ...existing,
          ...clinic,
        };

        if (typeof existing.waitTime === 'string') {
          mergedClinic.waitTime = existing.waitTime;
        }
        if (typeof existing.distance === 'string') {
          mergedClinic.distance = existing.distance;
        }
        if (typeof existing.rating === 'number') {
          mergedClinic.rating = existing.rating;
        }
        if (typeof existing.numberOfRatings === 'number') {
          mergedClinic.numberOfRatings = existing.numberOfRatings;
        }
        if (existing.imageURL !== undefined) {
          mergedClinic.imageURL = existing.imageURL;
        }
        if (typeof existing.isOpen === 'boolean') {
          mergedClinic.isOpen = existing.isOpen;
        }
        if (Array.isArray(existing.services)) {
          mergedClinic.services = existing.services;
        }
        if (existing.coordinate) {
          mergedClinic.coordinate = existing.coordinate;
        }
        if (Array.isArray(existing.availableTimeSlots)) {
          mergedClinic.availableTimeSlots = existing.availableTimeSlots;
        }
        if (existing.bookingHorizonDays !== undefined) {
          mergedClinic.bookingHorizonDays = existing.bookingHorizonDays;
        }

        return mergedClinic;
      });

      let nextClinicId = get().clinicId;
      if (!merged.some((clinic) => clinic.id === nextClinicId)) {
        nextClinicId = merged[0]?.id ?? DEFAULT_CLINIC_ID;
      }

      set({
        clinics: merged,
        clinicsLoaded: true,
        clinicId: nextClinicId,
        error: null,
      });

      return merged.length > 0 ? nextClinicId : null;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to load clinics';
      set({ error: message, clinicsLoaded: true });
      throw error;
    }
  },
  applyClinicRealtimeSnapshot: (snapshot) => {
    set((state) => {
      if (!Array.isArray(snapshot)) {
        return {};
      }

      if (snapshot.length === 0) {
        return {
          clinics: [],
          clinicId: DEFAULT_CLINIC_ID,
          clinicsLoaded: true,
        };
      }

      const existingMap = new Map(state.clinics.map((clinic) => [clinic.id, clinic]));

      const merged = snapshot.map((incoming) => {
        const existing = existingMap.get(incoming.id);

        const mergedClinic: Clinic = {
          ...existing,
          id: incoming.id,
          name: incoming.name,
          timezone: incoming.timezone ?? existing?.timezone,
          phoneNumber: incoming.phoneNumber ?? existing?.phoneNumber ?? null,
          formattedAddress: incoming.address ?? existing?.formattedAddress,
          waitTime: incoming.waitTime,
          distance: incoming.distance,
          rating: incoming.rating,
          numberOfRatings: incoming.numberOfRatings,
          imageURL: incoming.imageURL,
          isOpen: incoming.isOpen,
          services: incoming.services,
          coordinate: incoming.coordinate,
          availableTimeSlots: incoming.availableTimeSlots,
          bookingHorizonDays: incoming.bookingHorizonDays,
        };

        mergedClinic.isActive = existing?.isActive ?? true;

        return mergedClinic;
      });

      const filtered = merged.filter((clinic) => clinic.isActive !== false);
      const currentClinicId = state.clinicId;
      const hasSelected = filtered.some((clinic) => clinic.id === currentClinicId);
      const fallbackClinicId = filtered[0]?.id ?? DEFAULT_CLINIC_ID;

      return {
        clinics: filtered,
        clinicId: hasSelected ? currentClinicId : fallbackClinicId,
        clinicsLoaded: true,
      };
    });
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
export const selectClinics = (state: OperationsState) => state.clinics;
export const selectClinicId = (state: OperationsState) => state.clinicId;
export const selectClinicsLoaded = (state: OperationsState) => state.clinicsLoaded;
