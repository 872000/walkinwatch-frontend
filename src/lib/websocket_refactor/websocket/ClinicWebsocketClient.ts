// import { WEBSOCKET_EVENT } from '@walkinwatch/common/constants';
// import type {
//   // ClinicLocation,
//   // ClinicRealtimeListing,
//   // ClinicsUpdateMessage,
//   WebsocketMessage,
// } from '@walkinwatch/common/types';

// export type WebsocketConnectionStatus =
//   | 'idle'
//   | 'connecting'
//   | 'connected'
//   | 'disconnected'
//   | 'error';

// type ClinicsUpdateListener = (clinics: ClinicRealtimeListing[]) => void;
// type StatusListener = (status: WebsocketConnectionStatus, details?: unknown) => void;

// const MAX_BACKOFF_MS = 30000;
// const BASE_BACKOFF_MS = 1000;

// function isBrowserWebSocketAvailable(): boolean {
//   return typeof window !== 'undefined' && typeof window.WebSocket !== 'undefined';
// }

// export class ClinicWebsocketClient {
//   private socket: WebSocket | null = null;
//   private reconnectTimer: number | null = null;
//   private reconnectAttempts = 0;
//   private shouldReconnect = true;
//   private manualClose = false;
//   private status: WebsocketConnectionStatus = 'idle';
//   private readonly updateListeners = new Set<ClinicsUpdateListener>();
//   private readonly statusListeners = new Set<StatusListener>();
//   private lastRequestedLocation: ClinicLocation | null = null;
//   private readonly url: string;

//   constructor(url: string) {
//     this.url = url;
//   }

//   public connect(): void {
//     if (!isBrowserWebSocketAvailable()) {
//       this.notifyStatus('error', new Error('WebSocket API not available in this environment'));
//       return;
//     }

//     if (this.socket && (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING)) {
//       return;
//     }

//     this.shouldReconnect = true;
//     this.manualClose = false;
//     this.openSocket();
//   }

//   public disconnect(): void {
//     this.shouldReconnect = false;
//     this.manualClose = true;
//     this.clearReconnectTimer();

//     if (!this.socket) {
//       this.status = 'disconnected';
//       this.notifyStatus('disconnected');
//       return;
//     }

//     const socket = this.socket;
//     this.detachSocketListeners(socket);
//     this.socket = null;

//     try {
//       socket.close(1000, 'Client closed connection');
//     } catch {
//       // no-op — best effort close
//     }

//     this.status = 'disconnected';
//     this.notifyStatus('disconnected');
//   }

//   public setLocation(location: ClinicLocation | null): void {
//     this.lastRequestedLocation = location;
//     if (this.status === 'connected') {
//       this.requestClinics(location);
//     }
//   }

//   public requestClinics(location?: ClinicLocation | null): void {
//     if (typeof location !== 'undefined') {
//       this.lastRequestedLocation = location ?? null;
//     }

//     const payload = location ?? this.lastRequestedLocation;
//     const data =
//       payload && typeof payload.latitude === 'number' && typeof payload.longitude === 'number'
//         ? {
//             latitude: payload.latitude,
//             longitude: payload.longitude,
//           }
//         : {};

//     this.send(WEBSOCKET_EVENT.CLINICS_GET, data);
//   }

//   public subscribe(listener: ClinicsUpdateListener): () => void {
//     this.updateListeners.add(listener);
//     return () => {
//       this.updateListeners.delete(listener);
//     };
//   }

//   public subscribeStatus(listener: StatusListener): () => void {
//     this.statusListeners.add(listener);
//     listener(this.status);
//     return () => {
//       this.statusListeners.delete(listener);
//     };
//   }

//   private openSocket(): void {
//     try {
//       this.changeStatus('connecting');
//       this.socket = new WebSocket(this.url);
//     } catch (error) {
//       this.notifyStatus('error', error);
//       this.scheduleReconnect();
//       return;
//     }

//     this.attachSocketListeners(this.socket);
//   }

//   private attachSocketListeners(socket: WebSocket): void {
//     socket.addEventListener('open', this.handleOpen);
//     socket.addEventListener('message', this.handleMessage);
//     socket.addEventListener('close', this.handleClose);
//     socket.addEventListener('error', this.handleError);
//   }

//   private detachSocketListeners(socket: WebSocket | null): void {
//     if (!socket) {
//       return;
//     }

//     socket.removeEventListener('open', this.handleOpen);
//     socket.removeEventListener('message', this.handleMessage);
//     socket.removeEventListener('close', this.handleClose);
//     socket.removeEventListener('error', this.handleError);
//   }

//   private handleOpen = () => {
//     this.reconnectAttempts = 0;
//     this.changeStatus('connected');
//     this.requestClinics();
//   };

//   private handleMessage = (event: MessageEvent) => {
//     if (typeof event.data === 'string') {
//       this.processMessage(event.data);
//       return;
//     }

//     if (event.data instanceof Blob) {
//       event.data
//         .text()
//         .then((text) => this.processMessage(text))
//         .catch((error) => {
//           this.notifyStatus('error', error);
//         });
//     }
//   };

//   private processMessage(raw: string): void {
//     let parsed: WebsocketMessage | null = null;

//     try {
//       parsed = JSON.parse(raw) as WebsocketMessage;
//     } catch (error) {
//       this.notifyStatus('error', error);
//       return;
//     }

//     if (!parsed || typeof parsed !== 'object') {
//       return;
//     }

//     if (parsed.event === WEBSOCKET_EVENT.CLINICS_UPDATE) {
//       const message = parsed as ClinicsUpdateMessage;
//       const clinics = message.data?.result?.clinics;
//       if (Array.isArray(clinics)) {
//         this.updateListeners.forEach((listener) => listener(clinics));
//       }
//       return;
//     }

//     if (parsed.event === WEBSOCKET_EVENT.ERROR) {
//       this.notifyStatus('error', parsed.data);
//     }
//   }

//   private handleClose = (event: CloseEvent) => {
//     this.detachSocketListeners(event.target instanceof WebSocket ? event.target : this.socket);
//     this.socket = null;

//     if (this.manualClose) {
//       this.changeStatus('disconnected');
//       return;
//     }

//     this.changeStatus('disconnected', event);

//     if (this.shouldReconnect) {
//       this.scheduleReconnect();
//     }
//   };

//   private handleError = (event: Event) => {
//     this.notifyStatus('error', event);
//     if (!this.socket) {
//       return;
//     }
//     try {
//       this.socket.close();
//     } catch {
//       /* swallow */
//     }
//   };

//   private scheduleReconnect(): void {
//     if (!this.shouldReconnect) {
//       return;
//     }

//     this.clearReconnectTimer();
//     const delay = Math.min(BASE_BACKOFF_MS * Math.pow(2, this.reconnectAttempts), MAX_BACKOFF_MS);
//     this.reconnectAttempts += 1;

//     this.reconnectTimer = window.setTimeout(() => {
//       this.openSocket();
//     }, delay);
//   }

//   private clearReconnectTimer(): void {
//     if (this.reconnectTimer !== null) {
//       clearTimeout(this.reconnectTimer);
//       this.reconnectTimer = null;
//     }
//   }

//   private send(event: string, data: Record<string, unknown>): void {
//     if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
//       return;
//     }

//     const payload = JSON.stringify({ event, data });
//     try {
//       this.socket.send(payload);
//     } catch (error) {
//       this.notifyStatus('error', error);
//     }
//   }

//   private changeStatus(status: WebsocketConnectionStatus, details?: unknown): void {
//     this.status = status;
//     this.notifyStatus(status, details);
//   }

//   private notifyStatus(status: WebsocketConnectionStatus, details?: unknown): void {
//     this.statusListeners.forEach((listener) => {
//       try {
//         listener(status, details);
//       } catch {
//         // listeners should be isolated
//       }
//     });
//   }
// }

// export default ClinicWebsocketClient;


//version #2 :

import { WEBSOCKET_EVENT } from "@walkinwatch/common/constants";

/**
 * =========================
 *  Shared clinic WS types
 * =========================
 */

// Where the user is searching from (map / browser location)
export type ClinicLocation = {
  latitude: number;
  longitude: number;
};

// Minimal shape of a clinic in the realtime listing.
// Extend this later if backend returns more fields.
export type ClinicRealtimeListing = {
  id: string;
  name: string;
  waitTimeMinutes?: number;
  status?: string; // e.g. "OPEN" | "CLOSED"
};

// Message shape coming from the backend for CLINICS_UPDATE
export type ClinicsUpdateMessage = {
  event: typeof WEBSOCKET_EVENT.CLINICS_UPDATE;
  data?: {
    result?: {
      clinics?: ClinicRealtimeListing[];
    };
  };
};

// Generic WS message wrapper
export type WebsocketMessage =
  | ClinicsUpdateMessage
  | {
      event: typeof WEBSOCKET_EVENT.ERROR;
      data?: unknown;
    }
  | {
      event: string;
      data?: any;
    };

/**
 * =========================
 *  Connection + client
 * =========================
 */

export type WebsocketConnectionStatus =
  | "idle"
  | "connecting"
  | "connected"
  | "disconnected"
  | "error";

type ClinicsUpdateListener = (clinics: ClinicRealtimeListing[]) => void;
type StatusListener = (status: WebsocketConnectionStatus, details?: unknown) => void;

const MAX_BACKOFF_MS = 30000;
const BASE_BACKOFF_MS = 1000;

function isBrowserWebSocketAvailable(): boolean {
  return typeof window !== "undefined" && typeof window.WebSocket !== "undefined";
}

export class ClinicWebsocketClient {
  private socket: WebSocket | null = null;
  private reconnectTimer: number | null = null;
  private reconnectAttempts = 0;
  private shouldReconnect = true;
  private manualClose = false;
  private status: WebsocketConnectionStatus = "idle";

  private readonly updateListeners = new Set<ClinicsUpdateListener>();
  private readonly statusListeners = new Set<StatusListener>();
  private lastRequestedLocation: ClinicLocation | null = null;
  private readonly url: string;

  constructor(url: string) {
    this.url = url;
  }

  /**
   * Public API
   */

  public connect(): void {
    if (!isBrowserWebSocketAvailable()) {
      this.notifyStatus("error", new Error("WebSocket API not available in this environment"));
      return;
    }

    if (
      this.socket &&
      (this.socket.readyState === WebSocket.OPEN ||
        this.socket.readyState === WebSocket.CONNECTING)
    ) {
      return;
    }

    this.shouldReconnect = true;
    this.manualClose = false;
    this.openSocket();
  }

  public disconnect(): void {
    this.shouldReconnect = false;
    this.manualClose = true;
    this.clearReconnectTimer();

    if (!this.socket) {
      this.status = "disconnected";
      this.notifyStatus("disconnected");
      return;
    }

    const socket = this.socket;
    this.detachSocketListeners(socket);
    this.socket = null;

    try {
      socket.close(1000, "Client closed connection");
    } catch {
      // best effort close
    }

    this.status = "disconnected";
    this.notifyStatus("disconnected");
  }

  public setLocation(location: ClinicLocation | null): void {
    this.lastRequestedLocation = location;
    if (this.status === "connected") {
      this.requestClinics(location);
    }
  }

  public requestClinics(location?: ClinicLocation | null): void {
    if (typeof location !== "undefined") {
      this.lastRequestedLocation = location ?? null;
    }

    const payload = location ?? this.lastRequestedLocation;
    const data =
      payload && typeof payload.latitude === "number" && typeof payload.longitude === "number"
        ? { latitude: payload.latitude, longitude: payload.longitude }
        : {};

    this.send(WEBSOCKET_EVENT.CLINICS_GET, data);
  }

  public subscribe(listener: ClinicsUpdateListener): () => void {
    this.updateListeners.add(listener);
    return () => {
      this.updateListeners.delete(listener);
    };
  }

  public subscribeStatus(listener: StatusListener): () => void {
    this.statusListeners.add(listener);
    // immediately tell new subscribers the current state
    listener(this.status);
    return () => {
      this.statusListeners.delete(listener);
    };
  }

  /**
   * Internal helpers
   */

  private openSocket(): void {
    try {
      this.changeStatus("connecting");
      this.socket = new WebSocket(this.url);
    } catch (error) {
      this.notifyStatus("error", error);
      this.scheduleReconnect();
      return;
    }

    this.attachSocketListeners(this.socket);
  }

  private attachSocketListeners(socket: WebSocket): void {
    socket.addEventListener("open", this.handleOpen);
    socket.addEventListener("message", this.handleMessage);
    socket.addEventListener("close", this.handleClose);
    socket.addEventListener("error", this.handleError);
  }

  private detachSocketListeners(socket: WebSocket | null): void {
    if (!socket) return;

    socket.removeEventListener("open", this.handleOpen);
    socket.removeEventListener("message", this.handleMessage);
    socket.removeEventListener("close", this.handleClose);
    socket.removeEventListener("error", this.handleError);
  }

  private handleOpen = () => {
    this.reconnectAttempts = 0;
    this.changeStatus("connected");
    this.requestClinics();
  };

  private handleMessage = (event: MessageEvent) => {
    if (typeof event.data === "string") {
      this.processMessage(event.data);
      return;
    }

    if (event.data instanceof Blob) {
      event.data
        .text()
        .then((text) => this.processMessage(text))
        .catch((error) => this.notifyStatus("error", error));
    }
  };

  private processMessage(raw: string): void {
    let parsed: WebsocketMessage | null = null;

    try {
      parsed = JSON.parse(raw) as WebsocketMessage;
    } catch (error) {
      this.notifyStatus("error", error);
      return;
    }

    if (!parsed || typeof parsed !== "object") return;

    if (parsed.event === WEBSOCKET_EVENT.CLINICS_UPDATE) {
      const message = parsed as ClinicsUpdateMessage;
      const clinics = message.data?.result?.clinics;
      if (Array.isArray(clinics)) {
        this.updateListeners.forEach((listener) => listener(clinics));
      }
      return;
    }

    if (parsed.event === WEBSOCKET_EVENT.ERROR) {
      this.notifyStatus("error", parsed.data);
    }
  }

  private handleClose = (event: CloseEvent) => {
    this.detachSocketListeners(event.target instanceof WebSocket ? event.target : this.socket);
    this.socket = null;

    if (this.manualClose) {
      this.changeStatus("disconnected");
      return;
    }

    this.changeStatus("disconnected", event);

    if (this.shouldReconnect) {
      this.scheduleReconnect();
    }
  };

  private handleError = (event: Event) => {
    this.notifyStatus("error", event);
    if (!this.socket) return;

    try {
      this.socket.close();
    } catch {
      /* swallow */
    }
  };

  private scheduleReconnect(): void {
    if (!this.shouldReconnect) return;

    this.clearReconnectTimer();
    const delay = Math.min(BASE_BACKOFF_MS * 2 ** this.reconnectAttempts, MAX_BACKOFF_MS);
    this.reconnectAttempts += 1;

    this.reconnectTimer = window.setTimeout(() => {
      this.openSocket();
    }, delay);
  }

  private clearReconnectTimer(): void {
    if (this.reconnectTimer !== null) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  private send(event: string, data: Record<string, unknown>): void {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) return;

    const payload = JSON.stringify({ event, data });

    try {
      this.socket.send(payload);
    } catch (error) {
      this.notifyStatus("error", error);
    }
  }

  private changeStatus(status: WebsocketConnectionStatus, details?: unknown): void {
    this.status = status;
    this.notifyStatus(status, details);
  }

  private notifyStatus(status: WebsocketConnectionStatus, details?: unknown): void {
    this.statusListeners.forEach((listener) => {
      try {
        listener(status, details);
      } catch {
        // listeners should be isolated
      }
    });
  }
}

export default ClinicWebsocketClient;
