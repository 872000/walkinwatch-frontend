import { appConfig } from '../config';
import ClinicWebsocketClient from './ClinicWebsocketClient';

export const clinicWebsocketClient = new ClinicWebsocketClient(appConfig.wsUrl);

export type { WebsocketConnectionStatus } from './ClinicWebsocketClient';
export { ClinicWebsocketClient };
