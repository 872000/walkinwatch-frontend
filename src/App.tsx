import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { AuthProvider } from "./features/auth/AuthProvider";
import { ProtectedRoute } from "./features/auth/components/ProtectedRoute";
import LoginPage from "./features/auth/pages/LoginPage";
import { OverviewPage } from "./app/OverviewPage";
import AppointmentsPage from "./features/appointments/pages/AppointmentsPage";
import WalkInsPage from "./features/walkins/pages/WalkInsPage";
import TokenPage from "./features/tokens/TokenPage";

import { useEffect } from "react";
import { useOperationsStore } from "./lib/operationsStore";
import {
  connectOperationsRealtime,
  disconnectOperationsRealtime,
} from "./lib/operationsStore";

import { Toaster } from "react-hot-toast";

import { PatientTrackingPage } from "./features/patient/PatientTrackingPage";
import { ClinicWebsocketBridge } from "./features/operations/ClinicWebsocketBridge";

function ConsoleLayout() {
  return (
    <Layout>
      <ClinicWebsocketBridge />
      <Outlet />
    </Layout>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<ConsoleLayout />}>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="/walk-ins" element={<WalkInsPage />} />
          <Route path="/tokens" element={<TokenPage />} />
          <Route path="/track/:publicId" element={<PatientTrackingPage />} />

        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  useEffect(() => {
    // Start WebSockets
    connectOperationsRealtime({ getState: useOperationsStore.getState });

    // Auto-refresh ETAs
    const interval = setInterval(() => {
      useOperationsStore.getState().calculateWaitEstimates();
    }, 60000);

    // Patient event listeners
    function nearFront(e: CustomEvent<{ ticketId: string; position: number }>) {
      const { ticketId, position } = e.detail;
      alert(`Patient ${ticketId} is near the front! Position: ${position}`);
    }

    function ready(e: CustomEvent<{ ticketId: string; position: number }>) {
      const { ticketId, position } = e.detail;
      alert(`Patient ${ticketId} is READY! Position: ${position}`);
    }

    window.addEventListener("patient-near-front", nearFront);
    window.addEventListener("patient-ready", ready);

    return () => {
      clearInterval(interval);
      window.removeEventListener("patient-near-front", nearFront);
      window.removeEventListener("patient-ready", ready);
      disconnectOperationsRealtime();
    };
  }, []);

  return (
    <AuthProvider>
      <AppRoutes />
      <Toaster position="top-right" />
    </AuthProvider>
  );
}

export default App;
