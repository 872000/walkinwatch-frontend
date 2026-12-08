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
                  } ${sidebarOpen ? "expanded" : "collapsed"}`
                }
              >
                {/* ICON ALWAYS VISIBLE */}
                <span className="app-sidebar__item-icon">
                  {item.label.charAt(0)}
                </span>

                {/* LABEL ONLY WHEN EXPANDED */}
                {sidebarOpen && (
                  <span className="app-sidebar__item-label">
                    {item.label}
                  </span>
                )}
              </NavLink>
            ))}

      </aside>

      {/* MAIN CONTENT */}
      <main className="app-main">{children}</main>
    </div>
  );
}

export default Layout;
