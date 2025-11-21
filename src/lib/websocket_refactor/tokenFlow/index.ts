// import { appConfig } from './config';
// import ClinicWebsocketClient from '../websocket/ClinicWebsocketClient';

// import { TokenFlowWebsocketClient } from "./TokenFlowWebsocketClient";


// export const clinicWebsocketClient = new ClinicWebsocketClient(appConfig.wsUrl);

// export type { WebsocketConnectionStatus } from '../websocket/ClinicWebsocketClient';
// export { ClinicWebsocketClient };



// export const tokenFlowSocket = new TokenFlowWebsocketClient("ws://localhost:3002/ws");



import { TokenFlowWebsocketClient } from "./TokenFlowWebsocketClient";

export const tokenFlowSocket = new TokenFlowWebsocketClient("ws://localhost:3002/ws");

export * from "./TokenFlowWebsocketClient";
