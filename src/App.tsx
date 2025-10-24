// import { Navigate, Outlet, Route, Routes } from "react-router-dom";

// import { Layout } from "./components/Layout";
// import { AuthProvider } from "./features/auth/AuthProvider";
// import { ProtectedRoute } from "./features/auth/components/ProtectedRoute";
// import LoginPage from "./features/auth/pages/LoginPage";
// import { OverviewPage } from "./app/OverviewPage";
// import AppointmentsPage from "./features/appointments/pages/AppointmentsPage";
// import WalkInsPage from "./features/walkins/pages/WalkInsPage";
// import TokenPage from "./features/tokens/TokenPage";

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
//       {/* Public routes */}
//       <Route path="/login" element={<LoginPage />} />

//       {/* Protected routes */}
//       <Route element={<ProtectedRoute />}>
//         <Route element={<ConsoleLayout />}>
//           <Route path="/" element={<OverviewPage />} />
//           <Route path="/appointments" element={<AppointmentsPage />} />
//           <Route path="/walk-ins" element={<WalkInsPage />} />
//           <Route path="/tokens" element={<TokenPage />} />
//         </Route>
//       </Route>

//       {/* Fallback route */}
//       <Route path="*" element={<Navigate to="/" replace />} />
//     </Routes>
//   );
// }

// function App() {
//   return (
//     <AuthProvider>
//       <AppRoutes />
//     </AuthProvider>
//   );
// }

// export default App;

import { Navigate, Outlet, Route, Routes } from 'react-router-dom';

import { Layout } from './components/Layout';
import { AuthProvider } from './features/auth/AuthProvider';
import { ProtectedRoute } from './features/auth/components/ProtectedRoute';
import LoginPage from './features/auth/pages/LoginPage';
import { OverviewPage } from './app/OverviewPage';
import AppointmentsPage from './features/appointments/pages/AppointmentsPage';
import WalkInsPage from './features/walkins/pages/WalkInsPage';
import TokenPage from "./features/tokens/TokenPage";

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

         
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
      <Route path="/tokens" element={<TokenPage />} />

      {/* Added a new route here just ! */}
      <Route path="/tokens" element={<TokenPage />} />
        <Route path="/" element={<OverviewPage />} />
        <Route path="/tokens" element={<TokenPage />} />

    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
