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


import { NavLink } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '../features/auth/hooks/useAuth';

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { label: 'Overview', to: '/' },
  { label: 'Appointments', to: '/appointments' },
  { label: 'Walk-Ins', to: '/walk-ins' },
];

export function Layout({ children }: LayoutProps) {
  const { user, logout } = useAuth();

  const roleLabel =
    user?.roles?.length
      ? user.roles
          .map((role: string) =>
            role
              .toLowerCase()
              .replace(/(^|_)(\w)/g, (_match: string, _sep: string, char: string) => char.toUpperCase())
          )
          .join(', ')
      : 'Staff';

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__branding">
          <span className="app-logo" aria-hidden>
            WW
          </span>
          <div>
            <p className="app-title">WalkInWatch Clinic Console</p>
            <p className="app-caption">Manage appointments, wait times, and walk-in flow</p>
          </div>
        </div>
        <div className="app-header__meta">
          <nav className="app-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? 'app-nav__link app-nav__link--active' : 'app-nav__link'
                }
                end={item.to === '/'}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="app-account">
            <div className="app-account__details">
              <p className="app-account__name">{user?.name}</p>
              <p className="app-account__role">{roleLabel}</p>
            </div>
            <button type="button" className="button button--ghost" onClick={logout}>
              Sign out
            </button>
          </div>
        </div>
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
}

export default Layout;
