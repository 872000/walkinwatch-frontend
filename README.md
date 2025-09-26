# WalkInWatch Web Console

A focused React + TypeScript web console that helps clinics manage scheduled appointments, walk-in queues, and real-time wait expectations. The app is designed as the front-desk control center for the WalkInWatch platform and ships with an opinionated yet minimal UI that follows modern accessibility and product principles.

## Highlights
- **Use case coverage** – Implements the "Manage Appointments and Wait Times" and "Walk-In Token Management" user goals from the WalkInWatch WBS.
- **Operator-first UX** – Dashboard surfaces the next three appointments, urgent walk-ins, and daily operational guardrails at a glance.
- **State management ready for APIs** – Centralised store (Zustand) models appointments, wait metrics, and walk-in tokens with persistence hooks for future backend integration.
- **Design system scaffold** – Card, metric tiles, and pill components establish consistent visual language without pulling in a heavy UI kit.
- **Demo seed data** – The first load hydrates realistic sample data so stakeholders can explore flows immediately.

## Tech Stack
- [React 18](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) for fast local DX
- [React Router](https://reactrouter.com/) for page-level routing
- [Zustand](https://github.com/pmndrs/zustand) for lightweight, testable state management
- [date-fns](https://date-fns.org/) for time formatting utilities

## Getting Started

### Prerequisites
- Node 20.19.0 (use .nvmrc or .node-version to align)
- npm 10.9+


### Run locally
```bash
npm install
npm run dev
```

The app seeds demo data on first run. Clear `localStorage` (key: `walkinwatch-operations`) to reset.
Authentication relies on an httpOnly session cookie issued by the backend. Make sure the API instance is running with `/users/login`, `/users/logout`, and `/users/me` endpoints so the console can establish and hydrate the session when you sign in.

## Key Flows
- **Overview:** High-level metrics, upcoming appointments, and urgent walk-ins.
- **Appointments:** Create appointments, adjust the live wait estimate, and update appointment status.
- **Walk-Ins:** Issue queue tokens, prioritise urgent visitors, call the next patient, and track completion/no-show outcomes.

## Directory Structure
```
src/
  app/                 # Cross-feature pages and bootstrapping
  components/          # Reusable UI elements (Layout, Card, MetricTile)
  data/                # Demo data seeds
  features/
    appointments/
      components/      # Appointment-specific UI building blocks
      pages/           # Routed appointment views
    walkins/
      components/      # Walk-in queue widgets and forms
      pages/           # Routed walk-in pages
  lib/                 # Shared utilities such as the operations store
```

## Extension Ideas
1. Wire the store actions to the existing backend APIs (see `repos/walkinwatch-backend`).
2. Add authentication gates and role-based screens for clinic staff vs. management.
3. Expose a public-facing wait time display that consumes the same store or backend endpoints.
4. Layer on analytics (e.g., visit throughput, average service times) using the stored metrics scaffold.

## Testing
A Vitest configuration can be added later to cover store reducers and component behaviour. The state container is already pure-function friendly for unit testing (`useOperationsStore.getState()` exposes all actions for inspection).

---

This repo lives alongside the existing WalkInWatch backend, common library, and iOS client under `repos/`, giving the team a cohesive, multi-platform foundation.
