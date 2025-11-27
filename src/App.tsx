// // import { Navigate, Outlet, Route, Routes } from "react-router-dom";

// // import { Layout } from "./components/Layout";
// // import { AuthProvider } from "./features/auth/AuthProvider";
// // import { ProtectedRoute } from "./features/auth/components/ProtectedRoute";
// // import LoginPage from "./features/auth/pages/LoginPage";
// // import { OverviewPage } from "./app/OverviewPage";
// // import AppointmentsPage from "./features/appointments/pages/AppointmentsPage";
// // import WalkInsPage from "./features/walkins/pages/WalkInsPage";
// // import TokenPage from "./features/tokens/TokenPage";

// // function ConsoleLayout() {
// //   return (
// //     <Layout>
// //       <Outlet />
// //     </Layout>
// //   );
// // }

// // function AppRoutes() {
// //   return (
// //     <Routes>
// //       {/* Public routes */}
// //       <Route path="/login" element={<LoginPage />} />

// //       {/* Protected routes */}
// //       <Route element={<ProtectedRoute />}>
// //         <Route element={<ConsoleLayout />}>
// //           <Route path="/" element={<OverviewPage />} />
// //           <Route path="/appointments" element={<AppointmentsPage />} />
// //           <Route path="/walk-ins" element={<WalkInsPage />} />
// //           <Route path="/tokens" element={<TokenPage />} />
// //         </Route>
// //       </Route>

// //       {/* Fallback route */}
// //       <Route path="*" element={<Navigate to="/" replace />} />
// //     </Routes>
// //   );
// // }

// // function App() {
// //   return (
// //     <AuthProvider>
// //       <AppRoutes />
// //     </AuthProvider>
// //   );
// // }

// // export default App;

// //Version #2:

// // import { Navigate, Outlet, Route, Routes } from 'react-router-dom';

// // import { Layout } from './components/Layout';
// // import { AuthProvider } from './features/auth/AuthProvider';
// // import { ProtectedRoute } from './features/auth/components/ProtectedRoute';
// // import LoginPage from './features/auth/pages/LoginPage';
// // import { OverviewPage } from './app/OverviewPage';
// // import AppointmentsPage from './features/appointments/pages/AppointmentsPage';
// // import WalkInsPage from './features/walkins/pages/WalkInsPage';
// // import TokenPage from "./features/tokens/TokenPage";

// // import { useOperationsStore } from "./store/operationsStore";
// // import { connectOperationsRealtime } from "./store/operationsStore";

// // function ConsoleLayout() {
// //   return (
// //     <Layout>
// //       <Outlet />
// //     </Layout>
// //   );
// // }


// // function AppRoutes() {
// //   return (
// //     <Routes>
// //       <Route path="/login" element={<LoginPage />} />
// //       <Route element={<ProtectedRoute />}>
// //         <Route element={<ConsoleLayout />}>
// //           <Route path="/" element={<OverviewPage />} />
// //           <Route path="/appointments" element={<AppointmentsPage />} />
// //           <Route path="/walk-ins" element={<WalkInsPage />} />

         
// //         </Route>
// //       </Route>
// //       <Route path="*" element={<Navigate to="/" replace />} />
// //       <Route path="/tokens" element={<TokenPage />} />

// //       {/* Added a new route here just ! */}
// //       <Route path="/tokens" element={<TokenPage />} />
// //         <Route path="/" element={<OverviewPage />} />
// //         <Route path="/tokens" element={<TokenPage />} />

// //     </Routes>
// //   );
// // }

// // function App() {
// //   return (
// //     <AuthProvider>
// //       <AppRoutes />
// //     </AuthProvider>
// //   );
// // }

// // export default App;


// //Version #3:
// import { Navigate, Outlet, Route, Routes } from 'react-router-dom';

// import { Layout } from './components/Layout';
// import { AuthProvider } from './features/auth/AuthProvider';
// import { ProtectedRoute } from './features/auth/components/ProtectedRoute';
// import LoginPage from './features/auth/pages/LoginPage';
// import { OverviewPage } from './app/OverviewPage';
// import AppointmentsPage from './features/appointments/pages/AppointmentsPage';
// import WalkInsPage from './features/walkins/pages/WalkInsPage';
// import TokenPage from "./features/tokens/TokenPage";

// import { useEffect } from "react";
// import { useOperationsStore } from "./lib/operationsStore";
// import { connectOperationsRealtime } from "./lib/operationsStore";


// function ConsoleLayout() {
//   return (
//     <Layout>
//       <Outlet />
//     </Layout>
//   );
// }

// function AppRoutes() {
//   return (
//     <Routes>
//       <Route path="/login" element={<LoginPage />} />

//       <Route element={<ProtectedRoute />}>
//         <Route element={<ConsoleLayout />}>
//           <Route path="/" element={<OverviewPage />} />
//           <Route path="/appointments" element={<AppointmentsPage />} />
//           <Route path="/walk-ins" element={<WalkInsPage />} />
//           <Route path="/tokens" element={<TokenPage />} />
//         </Route>
//       </Route>

//       <Route path="*" element={<Navigate to="/" replace />} />
//     </Routes>
//   );
// }

// function App() {

//   // ✅ WEBSOCKET IS ACTIVATED HERE:
//   useEffect(() => {
//     connectOperationsRealtime(useOperationsStore);
//   }, []);

//   return (
//     <AuthProvider>
//       <AppRoutes />
//     </AuthProvider>
//   );
// }

// export default App;


//Version #4:


// FINAL WORKING VERSION — COPY/PASTE EXACTLY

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

function ConsoleLayout() {
  return (
    <Layout>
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
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  // 🔥 SINGLE TOP-LEVEL EFFECT — no nested hooks
  useEffect(() => {
    // Start WebSockets
    connectOperationsRealtime({ getState: useOperationsStore.getState });

    // Auto-refresh ETAs
    const interval = setInterval(() => {
      useOperationsStore.getState().calculateWaitEstimates();
    }, 60000);

    // Patient event listeners
    function nearFront(e: any) {
      const { ticketId, position } = e.detail;
      alert(`Patient ${ticketId} is near the front! Position: ${position}`);
    }

    function ready(e: any) {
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
