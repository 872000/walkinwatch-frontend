import { WEBSOCKET_EVENT } from "@walkinwatch/common/constants";

// Token / queue-entry payload as sent by the backend token-flow socket.
export interface TokenFlowToken {
  id: string;
  [key: string]: unknown;
}

export type TokenFlowMessage =
  | { action: "token_created"; token: TokenFlowToken }
  | { action: "token_updated"; token: TokenFlowToken }
  | { action: "token_deleted"; tokenId: string }
  | { action: "QUEUE_ENTRY_CREATED"; queueEntry: TokenFlowToken }
  | { action: "QUEUE_ENTRY_UPDATED"; queueEntry: TokenFlowToken }
  | { action: "QUEUE_ENTRY_DELETED"; queueEntryId: string };

export type TokenFlowStatus = "connected" | "disconnected";

export class TokenFlowWebsocketClient {
  private ws: WebSocket | null = null;
  private subscribers: ((resp: TokenFlowMessage) => void)[] = [];
  private statusSubscribers: ((status: TokenFlowStatus) => void)[] = [];
  private url: string;

  constructor(url: string) {
    this.url = url;
  }

  private notifyStatus(status: TokenFlowStatus) {
    this.statusSubscribers.forEach((cb) => cb(status));
  }

  connect() {
    this.ws = new WebSocket(this.url);

    this.ws.onopen = () => {
      console.log("TokenFlow WS connected");
      this.notifyStatus("connected");
    };

    this.ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);

        if (message.event !== WEBSOCKET_EVENT.TOKEN_FLOW) return;

        const data = message.data as TokenFlowMessage;

        switch (data.action) {
          case "token_created":
          case "token_updated":
          case "token_deleted":
            // forward token events to subscribers
            this.subscribers.forEach((cb) => cb(data));
            break;

          case "QUEUE_ENTRY_CREATED":
            console.log("WS: QUEUE_ENTRY_CREATED", data.queueEntry);
            // no direct store mutations here – store has no queue API
            this.subscribers.forEach((cb) => cb(data));
            break;

          case "QUEUE_ENTRY_UPDATED":
            console.log("WS: QUEUE_ENTRY_UPDATED", data.queueEntry);
            this.subscribers.forEach((cb) => cb(data));
            break;

          case "QUEUE_ENTRY_DELETED":
            console.log("WS: QUEUE_ENTRY_DELETED", data.queueEntryId);
            this.subscribers.forEach((cb) => cb(data));
            break;

          default:
            // just in case TS narrows weirdly
            this.subscribers.forEach((cb) => cb(data));
            break;
        }
      } catch (err) {
        console.error("Failed to parse WS message:", err);
      }
    };

    this.ws.onclose = () => {
      console.warn("TokenFlow WS disconnected — reconnecting in 3s...");
      this.notifyStatus("disconnected");
      setTimeout(() => this.connect(), 3000);
    };
  }

  subscribe(cb: (resp: TokenFlowMessage) => void) {
    this.subscribers.push(cb);
    return () => {
      this.subscribers = this.subscribers.filter((fn) => fn !== cb);
    };
  }

  subscribeStatus(cb: (status: TokenFlowStatus) => void) {
    this.statusSubscribers.push(cb);
    return () => {
      this.statusSubscribers = this.statusSubscribers.filter((fn) => fn !== cb);
    };
  }

  send(data: unknown) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    } else {
      console.error("WS not ready.");
    }
  }

  // Legacy WS commands (still supported)
  createToken(payload: Record<string, unknown>) {
    this.send({
      event: WEBSOCKET_EVENT.TOKEN_FLOW,
      data: { action: "create_token", ...payload },
    });
  }

  updateToken(payload: Record<string, unknown>) {
    this.send({
      event: WEBSOCKET_EVENT.TOKEN_FLOW,
      data: { action: "update_token", ...payload },
    });
  }

  deleteToken(tokenId: string) {
    this.send({
      event: WEBSOCKET_EVENT.TOKEN_FLOW,
      data: { action: "delete_token", tokenId },
    });
  }
}
