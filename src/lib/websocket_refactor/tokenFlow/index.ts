import { TokenFlowWebsocketClient } from "./TokenFlowWebsocketClient";

export const tokenFlowSocket = new TokenFlowWebsocketClient("ws://localhost:3002/ws");

export * from "./TokenFlowWebsocketClient";
