import { useContext } from 'react';

import { AuthContext } from '../context';

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};




// import { useEffect, useState, useCallback } from "react";
// import { apiRequest } from "../../../lib/httpClient";

// const BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

// export function useAuth() {
//   const [user, setUser] = useState<any>(() => {
//     const stored = localStorage.getItem("user");
//     return stored ? JSON.parse(stored) : null;
//   });

//   const [status, setStatus] = useState<"loading" | "authenticated" | "unauthenticated">(
//     localStorage.getItem("token") ? "authenticated" : "unauthenticated"
//   );

//   // Auto-verify token on reload
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       setStatus("unauthenticated");
//       return;
//     }

//     (async () => {
//       try {
//         const res = await apiRequest<{ user: any }>(BASE, "/api/auth/me", { method: "GET" });
//         setUser(res.user);
//         setStatus("authenticated");
//       } catch {
//         localStorage.removeItem("token");
//         localStorage.removeItem("user");
//         setStatus("unauthenticated");
//       }
//     })();
//   }, []);

//   const login = useCallback(async (email: string, password: string) => {
//     try {
//       const res = await apiRequest<{ token: string; user: any }>(BASE, "/api/auth/login", {
//         method: "POST",
//         body: { email, password },
//       });

//       localStorage.setItem("token", res.token);
//       localStorage.setItem("user", JSON.stringify(res.user));

//       setUser(res.user);
//       setStatus("authenticated");
//     } catch (err) {
//       setStatus("unauthenticated");
//       throw err;
//     }
//   }, []);

//   const logout = useCallback(() => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//     setStatus("unauthenticated");
//   }, []);

//   return { status, user, login, logout };
// }
