import { useEffect, useRef, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import type { WalkInTicket } from "../../../lib/operationsStore";
import type { WalkInPriority } from "../../../features/operations/api";

// -------------------------
// Color helpers for UI badges
// -------------------------
function getEtaColor(eta: number) {
  if (eta <= 10) return "eta-green";
  if (eta <= 30) return "eta-yellow";
  return "eta-red";
}

function getWaitingColor(mins: number) {
  if (mins <= 20) return "wait-green";
  if (mins <= 40) return "wait-yellow";
  return "wait-red";
}

interface WalkInQueueProps {
  tickets: WalkInTicket[];
  onUpdateStatus: (
    id: string,
    updates: string | { status?: string; priority?: WalkInPriority }
  ) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

export function WalkInQueue({
  tickets,
  onUpdateStatus,
  onRemove,
}: WalkInQueueProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const sorted = [...tickets].sort((a, b) => {
    // Urgent first
    if (a.priority === "URGENT" && b.priority !== "URGENT") return -1;
    if (b.priority === "URGENT" && a.priority !== "URGENT") return 1;

    // Status order
    const statusOrder: Record<string, number> = {
        CALLED: -1,   // 🚀 Move called to the top
        WAITING: 0,
        IN_ROOM: 1,
        COMPLETED: 2,
        NO_SHOW: 3,
        CANCELLED: 4,
      };


    const diff = statusOrder[a.status] - statusOrder[b.status];
    if (diff !== 0) return diff;

    // Then by token number
    const numA = Number(a.tokenNumber ?? 9999);
    const numB = Number(b.tokenNumber ?? 9999);
    return numA - numB;
  });

  if (!sorted.length) {
    return <p className="empty-state">No walk-ins in the queue right now.</p>;
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table className="apple-table">
        <thead>
          <tr>
            <th>Token</th>
            <th>Patient</th>
            <th>Priority</th>
            <th>ETA</th>
            <th>Waiting</th>
            <th>Status</th>
            <th style={{ textAlign: "right" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {sorted.map((t) => {
            const waitingMins = t.waitMinutes ?? 0;
            const waitingColor = getWaitingColor(waitingMins);

            const index = sorted.findIndex((x) => x.id === t.id);
            const eta = (index + 1) * 5;
            const etaColor = getEtaColor(eta);

            const displayToken =
              t.token ?? `WW-${String(t.tokenNumber ?? 0).padStart(3, "0")}`;

            return (
              <tr key={t.id} className="apple-row">
                {/* TOKEN */}
                <td data-heading="Token" className="table-primary">
                  <strong>{displayToken}</strong>
                  <p
                    className="table-secondary"
                    style={{ margin: 0, fontSize: "0.8rem", opacity: 0.7 }}
                  >
                    Issued {formatDistanceToNow(new Date(t.createdAt))} ago
                  </p>
                </td>

                {/* PATIENT */}
                <td>{t.patientName || "Anonymous"}</td>

                {/* PRIORITY */}
                <td>
                  <span
                    className={
                      t.priority === "URGENT"
                        ? "apple-badge apple-badge--urgent"
                        : "apple-badge apple-badge--standard"
                    }
                  >
                    {t.priority === "URGENT" ? "Urgent" : "Standard"}
                  </span>
                </td>

                {/* ETA */}
                <td>
                  <span className={`time-badge ${etaColor}`}>{eta} mins</span>
                </td>

                {/* WAITING */}
                <td>
                  <span className={`time-badge ${waitingColor}`}>
                    {waitingMins} mins
                  </span>
                </td>

                {/* STATUS */}
                <td>
                  <span
                    className={`apple-badge apple-badge--${t.status.toLowerCase()}`}
                  >
                    {t.status.replace("_", " ")}
                  </span>
                </td>

                {/* ACTIONS */}
                <td style={{ textAlign: "right", position: "relative" }}>
                  <button
                    className="three-dots-premium"
                    onClick={() => setOpenMenu(openMenu === t.id ? null : t.id)}
                  >
                    •••
                  </button>

                  {openMenu === t.id && (
                    <div className="actions-premium-menu" ref={menuRef}>
                      <button onClick={() => onUpdateStatus(t.id, "CALLED")}>
                        📣 Call next
                      </button>
                      <button onClick={() => onUpdateStatus(t.id, "COMPLETED")}>
                        ✅ Completed
                      </button>

                      <div className="menu-separator" />

                      <button onClick={() => onUpdateStatus(t.id, "WAITING")}>
                        ⏳ Waiting
                      </button>
                      <button onClick={() => onUpdateStatus(t.id, "NO_SHOW")}>
                        🚫 No-Show
                      </button>

                      <div className="menu-separator" />

                      <button
                        onClick={() =>
                          onUpdateStatus(t.id, { priority: "URGENT" })
                        }
                      >
                        🔥 Mark Urgent
                      </button>

                      <button
                        onClick={() =>
                          onUpdateStatus(t.id, { priority: "STANDARD" })
                        }
                      >
                        🔄 Standard
                      </button>

                      <div className="menu-separator" />

                      <button className="danger" onClick={() => onRemove(t.id)}>
                        🗑 Remove
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default WalkInQueue;
