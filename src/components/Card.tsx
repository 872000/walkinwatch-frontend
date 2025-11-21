// import type { ReactNode } from 'react';
// import clsx from 'clsx';

// interface CardProps {
//   title?: string;
//   subtitle?: string;
//   actions?: ReactNode;
//   children: ReactNode;
//   className?: string;
// }

// export function Card({ title, subtitle, actions, children, className }: CardProps) {
//   return (
//     <section className={clsx('card', className)}>
//       {(title || subtitle || actions) && (
//         <header className="card__header">
//           <div>
//             {title && <h2 className="card__title">{title}</h2>}
//             {subtitle && <p className="card__subtitle">{subtitle}</p>}
//           </div>
//           {actions && <div className="card__actions">{actions}</div>}
//         </header>
//       )}
//       <div className="card__body">{children}</div>
//     </section>
//   );
// }


//version #2 :

// import type { ReactNode } from "react";
// import clsx from "clsx"; // if you don’t use this yet, you can just string-concat

// interface CardProps {
//   title?: string;
//   subtitle?: string;
//   children: ReactNode;
//   className?: string;
// }

// export function Card({ title, subtitle, children, className }: CardProps) {
//   return (
//     <section className={clsx("apple-card", className)}>
//       {title && <h2>{title}</h2>}
//       {subtitle && (
//         <p className="apple-card__subtitle">
//           {subtitle}
//         </p>
//       )}
//       {children}
//     </section>
//   );
// }

//version #3 :

// import type { ReactNode, MouseEvent } from "react";
// import clsx from "clsx";

// interface CardProps {
//   title?: string;
//   subtitle?: string;
//   children: ReactNode;
//   className?: string;
// }

// export function Card({ title, subtitle, children, className }: CardProps) {
//   const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
//     const card = event.currentTarget;
//     const rect = card.getBoundingClientRect();

//     const x = event.clientX - rect.left;
//     const y = event.clientY - rect.top;

//     const rotateX = ((y - rect.height / 2) / rect.height) * -6; // tilt up/down
//     const rotateY = ((x - rect.width / 2) / rect.width) * 6;   // tilt left/right

//     card.style.setProperty("--tilt-x", `${rotateX}deg`);
//     card.style.setProperty("--tilt-y", `${rotateY}deg`);
//   };

//   const handleMouseLeave = (event: MouseEvent<HTMLElement>) => {
//     const card = event.currentTarget;
//     card.style.setProperty("--tilt-x", "0deg");
//     card.style.setProperty("--tilt-y", "0deg");
//   };

//   return (
//     <section
//       className={clsx("apple-card", className)}
//       onMouseMove={handleMouseMove}
//       onMouseLeave={handleMouseLeave}
//     >
//       {title && <h2>{title}</h2>}
//       {subtitle && <p className="apple-card__subtitle">{subtitle}</p>}
//       {children}
//     </section>
//   );
// }


//Version #4 :


import type { ReactNode } from "react";

interface CardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  actions?: ReactNode;
}

export function Card({ title, subtitle, children, actions }: CardProps) {
  return (
    <section className="apple-card">
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 12,
          marginBottom: 14,
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{title}</h2>
          {subtitle && (
            <p className="apple-card__subtitle" style={{ marginTop: 4 }}>
              {subtitle}
            </p>
          )}
        </div>
        {actions && <div>{actions}</div>}
      </header>

      <div>{children}</div>
    </section>
  );
}

export default Card;
