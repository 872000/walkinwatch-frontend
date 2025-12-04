import type {
  AppointmentApiModel,
  AppointmentStatus,
  ClinicApiModel,
  SuccessResponse,
  WalkInPriority,
  WalkInStatus,
  WalkInTicketDTO,
  WaitTimeApiModel,
  WalkInApiModel as BaseWalkInApiModel
} from '@walkinwatch/common/types';


import { appConfig } from '../../lib/config';
import { apiRequest } from '../../lib/httpClient';


export interface WalkInApiModelOverride {

  id: string;
  clinicId: string;
  patientName: string;

  priority: WalkInPriority;
  status: WalkInStatus;

  token: string;
  tokenNumber: number;

  createdAt: string;
  updatedAt?: string;

  calledAt?: string | null;
  completedAt?: string | null;

  slotId?: string;

  sourceType: "WALK_IN" | "APPOINTMENT";  
  appointmentId?: string | null;

  contactInfo?: string | null;
  notes?: string | null;

  issuedAt?: string;
}

export type {
  AppointmentStatus,
  WalkInPriority,
  WalkInStatus,
  AppointmentApiModel,
  ClinicApiModel,
  WalkInApiModelOverride as WalkInApiModel,
  WaitTimeApiModel,
};

type ApiSuccess<T> = SuccessResponse<T>;

const base = appConfig.apiBaseUrl;

export const fetchAppointments = (clinicId: string) =>
  apiRequest<ApiSuccess<AppointmentApiModel[]>>(base, '/appointments', {
    method: 'GET',
    query: { clinicId },
  }).then((response) => response.data);

export const fetchClinics = () =>
  apiRequest<ApiSuccess<ClinicApiModel[]>>(base, '/clinics', {
    method: 'GET',
  }).then((response) => response.data);

export type CreateAppointmentPayload = {
  startTime: string;
  durationMinutes?: number;
  patientId?: string;
  providerId?: string | null;
  reasonCode?: string | null;
  contactInfo?: string | null;
  notes?: string | null;
};

export const createAppointment = (
  clinicId: string,
  payload: CreateAppointmentPayload,
) =>
  apiRequest<ApiSuccess<AppointmentApiModel>>(base, '/appointments', {
    method: 'POST',
    body: { ...payload, clinicId },
  }).then((response) => response.data);

export const updateAppointment = (
  id: string,
  updates: Partial<AppointmentApiModel>,
) =>
  apiRequest<ApiSuccess<AppointmentApiModel>>(base, `/appointments/${id}`, {
    method: 'PUT',
    body: updates,
  }).then((response) => response.data);

export const updateAppointmentStatus = (
  id: string,
  status: AppointmentStatus,
) =>
  apiRequest<ApiSuccess<AppointmentApiModel>>(base, `/appointments/${id}/status`, {
    method: 'PATCH',
    body: { status },
  }).then((response) => response.data);

export const setAppointmentWait = (
  id: string,
  waitTime: number,
) =>
  apiRequest<ApiSuccess<AppointmentApiModel>>(base, `/appointments/${id}/set-wait-time`, {
    method: 'POST',
    body: { waitTime },
  }).then((response) => response.data);

export const fetchWalkIns = (clinicId: string) =>
  apiRequest<ApiSuccess<WalkInApiModelOverride[]>>(base, '/walk-ins', {
    method: 'GET',
    query: { clinicId },
  }).then((response) => response.data);

export type CreateWalkInPayload = Pick<
  WalkInTicketDTO,
  'patientName' | 'reason' | 'priority' | 'contactInfo' | 'notes'
>;

export const createWalkIn = (
  clinicId: string,
  payload: CreateWalkInPayload,
) =>
  apiRequest<ApiSuccess<WalkInApiModelOverride>>(base, '/walk-ins', {
    method: 'POST',
    body: { ...payload, clinicId },
  }).then((response) => response.data);

export const updateWalkIn = (
  id: string,
  updates: Partial<WalkInApiModelOverride>,
) =>
  apiRequest<ApiSuccess<WalkInApiModelOverride>>(base, `/walk-ins/${id}`, {
    method: 'PATCH',
    body: updates,
  }).then((response) => response.data);

export const deleteWalkIn = (id: string) =>
  apiRequest<ApiSuccess<{ success: boolean }>>(base, `/walk-ins/${id}`, {
    method: 'DELETE',
  }).then((response) => response.data);

export const callNextWalkIn = (clinicId: string) =>
  apiRequest<ApiSuccess<WalkInApiModelOverride | null>>(base, '/walk-ins/next', {
    method: 'POST',
    query: { clinicId },
  }).then((response) => response.data);

export const fetchWaitTime = (clinicId: string) =>
  apiRequest<ApiSuccess<WaitTimeApiModel | null>>(base, `/wait-times/${clinicId}`, {
    method: 'GET',
  }).then((response) => response.data);

  export function checkInAppointment(base: string, id: string) {
  return apiRequest<ApiSuccess<any>>(
    base,
    `/appointments/${id}/check-in`,
    {
      method: "POST",
    }
  );
}

export const updateWaitTime = (
  clinicId: string,
  averageMinutes: number,
) =>
  apiRequest<ApiSuccess<WaitTimeApiModel>>(base, `/wait-times/${clinicId}`, {
    method: 'PUT',
    body: { averageMinutes },
  }).then((response) => response.data);
