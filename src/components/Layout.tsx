// import { NavLink } from 'react-router-dom';
// import type { ReactNode } from 'react';

// import { useAuth } from '../features/auth/hooks/useAuth';

// interface LayoutProps {
//   children: ReactNode;
// }

// const navItems = [
//   { label: 'Overview', to: '/' },
//   { label: 'Appointments', to: '/appointments' },
//   { label: 'Walk-Ins', to: '/walk-ins' },
// ];

// export function Layout({ children }: LayoutProps) {
//   const { user, logout } = useAuth();
//   const roleLabel = user?.roles?.length
//     ? user.roles
//         .map((role) => role.toLowerCase().replace(/(^|_)(\w)/g, (_match, _sep, char) => char.toUpperCase()))
//         .join(', ')
//     : 'Staff';

//   return (
//     <div className="app-shell">
//       <header className="app-header">
//         <div className="app-header__branding">
//           <span className="app-logo" aria-hidden>
//             WW
//           </span>
//           <div>
//             <p className="app-title">WalkInWatch Clinic Console</p>
//             <p className="app-caption">Manage appointments, wait times, and walk-in flow</p>
//           </div>
//         </div>
//         <div className="app-header__meta">
//           <nav className="app-nav" aria-label="Primary navigation">
//             {navItems.map((item) => (
//               <NavLink
//                 key={item.to}
//                 to={item.to}
//                 className={({ isActive }) =>
//                   isActive ? 'app-nav__link app-nav__link--active' : 'app-nav__link'
//                 }
//                 end={item.to === '/'}
//               >
//                 {item.label}
//               </NavLink>
//             ))}
//           </nav>
//           <div className="app-account">
//             <div className="app-account__details">
//               <p className="app-account__name">{user?.name}</p>
//               <p className="app-account__role">{roleLabel}</p>
//             </div>
//             <button type="button" className="button button--ghost" onClick={logout}>
//               Sign out
//             </button>
//           </div>
//         </div>
//       </header>
//       <main className="app-main">{children}</main>
//     </div>
//   );
// }

// export default Layout;


//Version #2 :


// import { NavLink } from 'react-router-dom';
// import type { ReactNode } from 'react';
// import { useAuth } from '../features/auth/hooks/useAuth';

// interface LayoutProps {
//   children: ReactNode;
// }

// const navItems = [
//   { label: 'Overview', to: '/' },
//   { label: 'Appointments', to: '/appointments' },
//   { label: 'Walk-Ins', to: '/walk-ins' },
// ];

// export function Layout({ children }: LayoutProps) {
//   const { user, logout } = useAuth();

//   const roleLabel =
//     user?.roles?.length
//       ? user.roles
//           .map((role: string) =>
//             role
//               .toLowerCase()
//               .replace(/(^|_)(\w)/g, (_match: string, _sep: string, char: string) => char.toUpperCase())
//           )
//           .join(', ')
//       : 'Staff';

//   return (
//     <div className="app-shell">
//       <header className="app-header">
//         <div className="app-header__branding">
//           <span className="app-logo" aria-hidden>
//             WW
//           </span>
//           <div>
//             <p className="app-title">WalkInWatch Clinic Console</p>
//             <p className="app-caption">Manage appointments, wait times, and walk-in flow</p>
//           </div>
//         </div>
//         <div className="app-header__meta">
//           <nav className="app-nav" aria-label="Primary navigation">
//             {navItems.map((item) => (
//               <NavLink
//                 key={item.to}
//                 to={item.to}
//                 className={({ isActive }) =>
//                   isActive ? 'app-nav__link app-nav__link--active' : 'app-nav__link'
//                 }
//                 end={item.to === '/'}
//               >
//                 {item.label}
//               </NavLink>
//             ))}
//           </nav>
//           <div className="app-account">
//             <div className="app-account__details">
//               <p className="app-account__name">{user?.name}</p>
//               <p className="app-account__role">{roleLabel}</p>
//             </div>
//             <button type="button" className="button button--ghost" onClick={logout}>
//               Sign out
//             </button>
//           </div>
//         </div>
//       </header>
//       <main className="app-main">{children}</main>
//     </div>
//   );
// }

// export default Layout;

//Version #3:

// import { NavLink } from "react-router-dom";
// import type { ReactNode } from "react";
// import { useState } from "react";
// import { useAuth } from "../features/auth/hooks/useAuth";
// import clsx from "clsx";

// interface LayoutProps {
//   children: ReactNode;
// }

// const navItems = [
//   { label: "Overview", to: "/" },
//   { label: "Appointments", to: "/appointments" },
//   { label: "Walk-Ins", to: "/walk-ins" },
// ];

// const sidebarItems = [
//   { label: "Dashboard", to: "/" },
//   { label: "Walk-Ins", to: "/walk-ins" },
//   { label: "Appointments", to: "/appointments" },
//   { label: "Queue", to: "/queue" },
//   { label: "Admin", to: "/admin" },
// ];

// export function Layout({ children }: LayoutProps) {
//   const { user, logout } = useAuth();
//   const [open, setOpen] = useState(false);

//   const roleLabel =
//     user?.roles?.length
//       ? user.roles
//           .map((role) =>
//             role
//               .toLowerCase()
//               .replace(/(^|_)(\w)/g, (_match, _sep, char) => char.toUpperCase())
//           )
//           .join(", ")
//       : "Staff";

//   return (
//     <div className="min-h-screen bg-slate-50 flex">

//       {/* LEFT SIDEBAR — CPIN STYLE */}
//       <aside
//         className={clsx(
//           "flex flex-col bg-slate-900 text-white transition-all duration-300 ease-out border-r border-slate-800",
//           open ? "w-64" : "w-16"
//         )}
//         onMouseEnter={() => setOpen(true)}
//         onMouseLeave={() => setOpen(false)}
//       >
//         {/* HAMBURGER ICON */}
//         <div className="flex items-center justify-center h-14 border-b border-slate-800">
//           <button
//             type="button"
//             onClick={() => setOpen((v) => !v)}
//             className="p-2 rounded hover:bg-slate-800 transition"
//           >
//             <div className="space-y-[4px]">
//               <span className="block w-5 h-[2px] bg-white rounded"></span>
//               <span className="block w-5 h-[2px] bg-white rounded"></span>
//               <span className="block w-5 h-[2px] bg-white rounded"></span>
//             </div>
//           </button>
//         </div>

//         {/* SIDEBAR NAV LINKS */}
//         <nav className="p-2 space-y-1">
//           {sidebarItems.map((item) => (
//             <NavLink
//               key={item.to}
//               to={item.to}
//               className={({ isActive }) =>
//                 clsx(
//                   "flex items-center gap-3 rounded px-3 py-2 text-sm transition-all",
//                   isActive ? "bg-slate-700 text-white" : "text-slate-300 hover:bg-slate-800",
//                   !open && "justify-center"
//                 )
//               }
//             >
//               {/* ICON PLACEHOLDER */}
//               <div className="h-6 w-6 flex items-center justify-center bg-slate-800 rounded-full text-xs">
//                 {item.label[0]}
//               </div>

//               {/* LABEL (shows only when expanded) */}
//               {open && <span>{item.label}</span>}
//             </NavLink>
//           ))}
//         </nav>

//         <div
//           className={clsx(
//             "mt-auto p-3 text-xs text-slate-500 transition-opacity",
//             open ? "opacity-100" : "opacity-0"
//           )}
//         >
//           WalkInWatch · v1.0
//         </div>
//       </aside>

//       {/* MAIN CONTENT AREA */}
//       <div className="flex-1 flex flex-col">

//         {/* HEADER — EXACTLY LIKE YOUR ORIGINAL BUT CLEANER */}
//         <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 backdrop-blur-md">
//           <div className="flex items-center gap-3">
//             <span className="app-logo">WW</span>
//             <div>
//               <p className="text-sm font-bold">WalkInWatch Clinic Console</p>
//               <p className="text-xs text-slate-500">
//                 Manage appointments, wait times, and walk-in flow
//               </p>
//             </div>
//           </div>

//           {/* TOP NAV */}
//           <nav className="flex gap-2 rounded-full bg-slate-100 px-2 py-1">
//             {navItems.map((item) => (
//               <NavLink
//                 key={item.to}
//                 to={item.to}
//                 className={({ isActive }) =>
//                   clsx(
//                     "px-3 py-1 rounded-full text-sm transition",
//                     isActive ? "bg-white shadow-sm" : "hover:bg-white/70"
//                   )
//                 }
//               >
//                 {item.label}
//               </NavLink>
//             ))}
//           </nav>

//           {/* ACCOUNT */}
//           <div className="flex items-center gap-3">
//             <div className="text-right">
//               <p className="text-sm font-medium">{user?.name}</p>
//               <p className="text-xs text-slate-500">{roleLabel}</p>
//             </div>
//             <button
//               type="button"
//               onClick={logout}
//               className="button button--ghost"
//             >
//               Sign out
//             </button>
//           </div>
//         </header>

//         {/* CONTENT */}
//         <main className="flex-1 p-8 animate-[fadeInUp_0.3s_ease-out]">
//           {children}
//         </main>

//       </div>

//       {/* MICROANIMATION */}
//       <style>
//         {`
//           @keyframes fadeInUp {
//             from { opacity: 0; transform: translateY(8px); }
//             to { opacity: 1; transform: translateY(0); }
//           }
//         `}
//       </style>
//     </div>
//   );
// }

// export default Layout;


//Version #4 :

// import { useState } from "react";
// import { NavLink } from "react-router-dom";
// import type { ReactNode } from "react";
// import { useAuth } from "../features/auth/hooks/useAuth";

// interface LayoutProps {
//   children: ReactNode;
// }

// const navItems = [
//   { label: "Overview", to: "/" },
//   { label: "Appointments", to: "/appointments" },
//   { label: "Walk-Ins", to: "/walk-ins" },
// ];

// export function Layout({ children }: LayoutProps) {
//   const { user, logout } = useAuth();
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const roleLabel =
//     user?.roles?.length
//       ? user.roles
//           .map((role: string) =>
//             role
//               .toLowerCase()
//               .replace(/(^|_)(\w)/g, (_m: string, _s: string, ch: string) =>
//                 ch.toUpperCase()
//               )
//           )
//           .join(", ")
//       : "Staff";

//   return (
//     <div className="app-shell">
//       {/* HEADER */}
//       <header className="app-header">
//         <div className="app-header__branding">
//           <span className="app-logo" aria-hidden>
//             WW
//           </span>
//           <div>
//             <p className="app-title">WalkInWatch</p>
//             <p className="app-caption">
//               Manage appointments, walk-ins, and live clinic flow
//             </p>
//           </div>
//         </div>

//         <div className="app-header__meta" style={{ display: "flex", gap: 24 }}>
//           <nav className="app-nav" aria-label="Primary navigation">
//             {navItems.map((item) => (
//               <NavLink
//                 key={item.to}
//                 to={item.to}
//                 className={({ isActive }) =>
//                   isActive
//                     ? "app-nav__link app-nav__link--active"
//                     : "app-nav__link"
//                 }
//                 end={item.to === "/"}
//               >
//                 {item.label}
//               </NavLink>
//             ))}
//           </nav>

//           <div className="app-account">
//             <div className="app-account__details">
//               <p className="app-account__name">{user?.name ?? "Admin User"}</p>
//               <p className="app-account__role">{roleLabel}</p>
//             </div>
//             <button
//               type="button"
//               className="button button--ghost"
//               onClick={logout}
//             >
//               Sign out
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* SIDEBAR */}
//       <aside
//         className={
//           sidebarOpen ? "app-sidebar app-sidebar--open" : "app-sidebar"
//         }
//       >
//         <button
//           type="button"
//           className="app-sidebar__toggle"
//           onClick={() => setSidebarOpen((o) => !o)}
//           aria-label="Toggle navigation"
//         >
//           {/* three-line “hamburger” */}
//           <span
//             style={{
//               width: 16,
//               height: 1.5,
//               background: "#e5e7eb",
//               borderRadius: 999,
//               boxShadow: "0 5px 0 #e5e7eb, 0 -5px 0 #e5e7eb",
//             }}
//           />
//         </button>

//         <div style={{ width: "100%" }}>
//           <p className="app-sidebar__section-label">Workspace</p>

//           <NavLink
//             to="/"
//             className={({ isActive }) =>
//               isActive
//                 ? "app-sidebar__item app-sidebar__item--active"
//                 : "app-sidebar__item"
//             }
//             end
//           >
//             <span className="app-sidebar__item-icon">🏠</span>
//             <span>{sidebarOpen && "Overview"}</span>
//           </NavLink>

//           <NavLink
//             to="/appointments"
//             className={({ isActive }) =>
//               isActive
//                 ? "app-sidebar__item app-sidebar__item--active"
//                 : "app-sidebar__item"
//             }
//           >
//             <span className="app-sidebar__item-icon">📅</span>
//             <span>{sidebarOpen && "Appointments"}</span>
//           </NavLink>

//           <NavLink
//             to="/walk-ins"
//             className={({ isActive }) =>
//               isActive
//                 ? "app-sidebar__item app-sidebar__item--active"
//                 : "app-sidebar__item"
//             }
//           >
//             <span className="app-sidebar__item-icon">👣</span>
//             <span>{sidebarOpen && "Walk-Ins"}</span>
//           </NavLink>

//           {/* you can add more CPIN-style sections here later */}
//         </div>
//       </aside>

//       {/* MAIN CONTENT */}
//       <main className="app-main">{children}</main>
//     </div>
//   );
// }

// export default Layout;

//Version #5 :


// import { NavLink } from "react-router-dom";
// import { useState } from "react";
// import type { ReactNode } from "react";
// import { useAuth } from "../features/auth/hooks/useAuth";

// interface LayoutProps {
//   children: ReactNode;
// }

// const navItems = [
//   { label: "Overview", to: "/" },
//   { label: "Appointments", to: "/appointments" },
//   { label: "Walk-Ins", to: "/walk-ins" },
// ];

// export function Layout({ children }: LayoutProps) {
//   const { user, logout } = useAuth();
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const roleLabel =
//     user?.roles?.length
//       ? user.roles
//           .map((role: string) =>
//             role
//               .toLowerCase()
//               .replace(/(^|_)(\w)/g, (_m, _s, c) => c.toUpperCase())
//           )
//           .join(", ")
//       : "Staff";

//   return (
//     <div className="app-shell">
//       {/* ---------- HEADER ---------- */}
//       <header className="app-header">
//         <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//           <span className="app-logo">WW</span>
//           <div>
//             <p className="app-title">WalkinWatch</p>
//             <p className="app-caption">Next-gen clinic management</p>
//           </div>
//         </div>

//         <nav className="app-nav">
//           {navItems.map((item) => (
//             <NavLink
//               key={item.to}
//               to={item.to}
//               className={({ isActive }) =>
//                 isActive ? "app-nav__link app-nav__link--active" : "app-nav__link"
//               }
//               end={item.to === "/"}
//             >
//               {item.label}
//             </NavLink>
//           ))}
//         </nav>

//         <div className="app-account">
//           <div style={{ textAlign: "right" }}>
//             <p className="app-account__name">{user?.name}</p>
//             <p className="app-account__role">{roleLabel}</p>
//           </div>
//           <button type="button" className="button button--ghost" onClick={logout}>
//             Sign out
//           </button>
//         </div>
//       </header>

//       {/* ---------- SIDEBAR ---------- */}
//       <aside
//         className={`app-sidebar ${sidebarOpen ? "app-sidebar--open" : ""}`}
//       >
//         <button
//           className="app-sidebar__toggle"
//           onClick={() => setSidebarOpen((v) => !v)}
//         >
//           ≡
//         </button>

//         <p className="app-sidebar__section-label">Navigation</p>

//         {navItems.map((item) => (
//           <NavLink
//             key={item.to}
//             to={item.to}
//             className={({ isActive }) =>
//               isActive
//                 ? "app-sidebar__item app-sidebar__item--active"
//                 : "app-sidebar__item"
//             }
//           >
//             <div className="app-sidebar__item-icon">•</div>
//             {item.label}
//           </NavLink>
//         ))}
//       </aside>

//       {/* ---------- MAIN CONTENT ---------- */}
//       <main className="app-main">{children}</main>
//     </div>
//   );
// }

// export default Layout;


//Version #6 :

// import { NavLink } from "react-router-dom";
// import type { ReactNode } from "react";
// import { useState } from "react";
// import { useAuth } from "../features/auth/hooks/useAuth";

// interface LayoutProps {
//   children: ReactNode;
// }

// const navItems = [
//   { label: "Overview", to: "/" },
//   { label: "Appointments", to: "/appointments" },
//   { label: "Walk-Ins", to: "/walk-ins" },
// ];

// export function Layout({ children }: LayoutProps) {
//   const { user, logout } = useAuth();
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const roleLabel =
//     user?.roles?.length
//       ? user.roles
//           .map((role: string) =>
//             role
//               .toLowerCase()
//               .replace(/(^|_)(\w)/g, (_match: string, _sep: string, char: string) =>
//                 char.toUpperCase()
//               )
//           )
//           .join(", ")
//       : "Staff";

//   return (
//     <div className="app-shell">
//       {/* HEADER */}
//       <header className="app-header">
//         <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//           <span className="app-logo" aria-hidden>
//             WW
//           </span>
//           <div>
//             <p className="app-title">WalkInWatch</p>
//             <p className="app-caption">A calmer way to run your clinic day</p>
//           </div>
//         </div>

//         <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
//           {/* Top nav */}
//           <nav className="app-nav" aria-label="Primary navigation">
//             {navItems.map((item) => (
//               <NavLink
//                 key={item.to}
//                 to={item.to}
//                 className={({ isActive }) =>
//                   isActive ? "app-nav__link app-nav__link--active" : "app-nav__link"
//                 }
//                 end={item.to === "/"}
//               >
//                 {item.label}
//               </NavLink>
//             ))}
//           </nav>

//           {/* Account */}
//           <div className="app-account">
//             <div>
//               <p className="app-account__name">{user?.name ?? "WalkInWatch Staff"}</p>
//               <p className="app-account__role">{roleLabel}</p>
//             </div>
//             <button type="button" className="button button--ghost" onClick={logout}>
//               Sign out
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* SIDEBAR */}
//       <aside className={`app-sidebar ${sidebarOpen ? "app-sidebar--open" : ""}`}>
//         <button
//               type="button"
//               className="app-sidebar__toggle"
//               onClick={() => setSidebarOpen((o) => !o)}
//               aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
//             >
//               <span className="ww-bar"></span>
//               <span className="ww-bar"></span>
//               <span className="ww-bar"></span>
//             </button>
//         <p className="app-sidebar__section-label">Flow</p>
//         {navItems.map((item) => (
//           <NavLink
//             key={item.to}
//             to={item.to}
//             className={({ isActive }) =>
//               `app-sidebar__item ${isActive ? "app-sidebar__item--active" : ""}`
//             }
//           >
//             <span className="app-sidebar__item-icon">
//               {item.label.charAt(0)}
//             </span>
//             <span>{item.label}</span>
//           </NavLink>
//         ))}
//       </aside>

//       {/* MAIN CONTENT */}
//       <main className="app-main">{children}</main>
//     </div>
//   );
// }

// export default Layout


//Version #7 :

// src/components/Layout.tsx (or wherever your Layout is)

import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";
import { useState, useEffect } from "react";
import { useAuth } from "../features/auth/hooks/useAuth";

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { label: "Overview", to: "/" },
  { label: "Appointments", to: "/appointments" },
  { label: "Walk-Ins", to: "/walk-ins" },
];

// small helper so we respect localStorage and OS preference
const THEME_KEY = "ww-theme";

type ThemeMode = "light" | "dark";

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";

  const stored = window.localStorage.getItem(THEME_KEY);
  if (stored === "dark" || stored === "light") return stored as ThemeMode;

  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

export function Layout({ children }: LayoutProps) {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // 🔄 theme state
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());

  // apply to <html data-theme="dark"> so your CSS vars kick in
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const roleLabel =
    user?.roles?.length
      ? user.roles
          .map((role: string) =>
            role
              .toLowerCase()
              .replace(
                /(^|_)(\w)/g,
                (_match: string, _sep: string, char: string) => char.toUpperCase()
              )
          )
          .join(", ")
      : "Staff";

  return (
    <div className="app-shell">
      {/* HEADER */}
      <header className="app-header">
        {/* left side: logo + title + theme toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 6,
            }}
          >
            <span className="app-logo" aria-hidden>
              WW
            </span>

            {/* 🔘 theme toggle lives RIGHT under the logo */}
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${
                theme === "dark" ? "light" : "dark"
              } mode`}
            >
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </button>
          </div>

          <div>
            <p className="app-title">WalkInWatch</p>
            <p className="app-caption">A calmer way to run your clinic day</p>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* Top nav */}
          <nav className="app-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive
                    ? "app-nav__link app-nav__link--active"
                    : "app-nav__link"
                }
                end={item.to === "/"}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Account */}
          <div className="app-account">
            <div>
              <p className="app-account__name">
                {user?.name ?? "WalkInWatch Staff"}
              </p>
              <p className="app-account__role">{roleLabel}</p>
            </div>
            <button
              type="button"
              className="button button--ghost"
              onClick={logout}
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      {/* SIDEBAR */}
      <aside className={`app-sidebar ${sidebarOpen ? "app-sidebar--open" : ""}`}>
        <button
          type="button"
          className="app-sidebar__toggle"
          onClick={() => setSidebarOpen((o) => !o)}
          aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          <span className="ww-bar"></span>
          <span className="ww-bar"></span>
          <span className="ww-bar"></span>
        </button>
        <p className="app-sidebar__section-label">Flow</p>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `app-sidebar__item ${
                isActive ? "app-sidebar__item--active" : ""
              }`
            }
          >
            <span className="app-sidebar__item-icon">
              {item.label.charAt(0)}
            </span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </aside>

      {/* MAIN CONTENT */}
      <main className="app-main">{children}</main>
    </div>
  );
}

export default Layout;
