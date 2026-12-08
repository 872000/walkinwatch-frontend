import { create } from "zustand";
import * as commonConstants from "@walkinwatch/common/constants";
import type {
  ClinicAvailabilitySlot,
  ClinicRealtimeListing,
} from "@walkinwatch/common/types";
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

   /** ⭐ NEW FIELDS ⭐ */
  eta?: number;          // 5 mins, 10 mins …
  waitMinutes?: number;  // same as ETA
  estimatedStart?: string;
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
  // Realtime listing metadata (clinics_update websocket). Optional and
  // additive: populated by applyClinicRealtimeSnapshot, not read by the
  // current UI.
  formattedAddress?: string;
  waitTime?: string;
  distance?: string;
  rating?: number;
  numberOfRatings?: number;
  imageURL?: string | null;
  isOpen?: boolean;
  services?: string[];
  coordinate?: ClinicRealtimeListing["coordinate"];
  availableTimeSlots?: ClinicAvailabilitySlot[];
  bookingHorizonDays?: number | null;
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
  store.getState().handleRealtime(data);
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
  applyClinicRealtimeSnapshot: (clinics: ClinicRealtimeListing[]) => void;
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
  // Clinic realtime metadata (Marcin's clinics_update channel).
  // Adapted to this store's identity model: listings are merged into
  // existing clinics by id, updating only realtime metadata fields.
  // Clinics are never added/dropped and clinicId/clinicsLoaded are
  // never touched, so the UI (keyed by clinic.code) is unaffected.
  applyClinicRealtimeSnapshot: (snapshot) => {
    if (!Array.isArray(snapshot) || snapshot.length === 0) {
      return;
    }

    const incomingById = new Map(snapshot.map((clinic) => [clinic.id, clinic]));

    set((state) => ({
      clinics: state.clinics.map((existing) => {
        const incoming = existing.id ? incomingById.get(existing.id) : undefined;
        if (!incoming) {
          return existing;
        }

        return {
          ...existing,
          formattedAddress: incoming.address ?? existing.formattedAddress,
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
      }),
    }));
  },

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
  const { unifiedQueue } = get();

  // 1) PRIORITY SORT — URGENT ALWAYS FIRST
  const sorted = [...unifiedQueue].sort((a, b) => {
    if (a.priority === "URGENT" && b.priority !== "URGENT") return -1;
    if (b.priority === "URGENT" && a.priority !== "URGENT") return 1;

    // Otherwise by tokenNumber to keep consistent visual order
    const numA = Number(a.tokenNumber ?? 9999);
    const numB = Number(b.tokenNumber ?? 9999);
    return numA - numB;
  });

  // 2) REASSIGN ETA
  let minuteCounter = 5;

  const updated = sorted.map((item) => {
    const eta = minuteCounter;
    minuteCounter += 5;

    return {
      ...item,
      eta,                  // ETA in minutes (5, 10, 15…)
      waitMinutes: eta,     // waiting column uses this
      estimatedStart: new Date(
        Date.now() + eta * 60 * 1000
      ).toISOString(),
    };
  });

  // 3) Write back the updated structure
  set({
    unifiedQueue: updated,
  });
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
