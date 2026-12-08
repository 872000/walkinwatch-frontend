import { useEffect } from 'react';

import { clinicWebsocketClient } from '../../lib/websocket';
import { useOperationsStore } from '../../lib/operationsStore';
import { useAuth } from '../auth/hooks/useAuth';

export function ClinicWebsocketBridge() {
  const { status } = useAuth();
  const applySnapshot = useOperationsStore((state) => state.applyClinicRealtimeSnapshot);

  useEffect(() => {
    if (status !== 'authenticated') {
      clinicWebsocketClient.disconnect();
      console.info('Clinic websocket disconnected (auth state)');
      return;
    }

    clinicWebsocketClient.connect();

    const unsubscribeUpdates = clinicWebsocketClient.subscribe((clinics) => {
      applySnapshot(clinics);
    });

    const unsubscribeStatus = clinicWebsocketClient.subscribeStatus((nextStatus, details) => {
      switch (nextStatus) {
        case 'connected':
          console.info('Clinic websocket connected');
          break;
        case 'connecting':
          console.info('Clinic websocket connecting…');
          break;
        case 'disconnected':
          console.info('Clinic websocket disconnected');
          break;
        case 'error':
          console.warn('Clinic websocket error', details);
          break;
        default:
          break;
      }
    });

    return () => {
      unsubscribeUpdates();
      unsubscribeStatus();
      clinicWebsocketClient.disconnect();
      console.info('Clinic websocket disconnected');
    };
  }, [status, applySnapshot]);

  return null;
}

export default ClinicWebsocketBridge;
