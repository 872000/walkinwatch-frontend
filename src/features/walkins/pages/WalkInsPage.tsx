import { useEffect, useState } from "react";
import axios from "axios";

import { Card } from "../../../components/Card";
import { ClinicSelector } from "../../../components/ClinicSelector";
import { WalkInControls } from "../components/WalkInControls";
import { WalkInForm } from "../components/WalkInForm";
import type { WalkInCreatePayload } from "../components/WalkInForm";

import { WalkInQueue } from "../components/WalkInQueue";
import type { WalkInTicket } from "../../../lib/operationsStore";

import { TokenFlowWebsocketClient } from "../../../lib/websocket_refactor/tokenFlow/TokenFlowWebsocketClient";

// Map UI
import ClinicsMapSelector from "../../appointments/components/ClinicsMapSelector";

import { normalizeClinicCode } from "../../../lib/clinicCoords";



const CLINIC_COORDS: Record<string, { lat: number; lng: number }> = {
  BMC: { lat: 43.3253, lng: -79.799 },
  HH: { lat: 43.2557, lng: -79.8711 },
  MUC: { lat: 43.589, lng: -79.6441 },
  OTMH: { lat: 43.4737, lng: -79.7006 },
  OWC: { lat: 43.4503, lng: -79.682 },
  QMP: { lat: 43.233, lng: -79.889 },
  TMC: { lat: 43.378, lng: -79.787 },
};

const tokenFlowSocket = new TokenFlowWebsocketClient("ws://localhost:3002/ws");

interface TokenFlowEvent {
  type: "TOKEN_CREATED" | "TOKEN_UPDATED" | "TOKEN_DELETED" | "QUEUE_SNAPSHOT";
  clinicId: string;
  payload: WalkInTicket;
}

// Raw shape arriving from the token-flow socket before normalization.
interface RawTokenFlowMessage {
  type?: TokenFlowEvent["type"];
  action?: string;
  clinicId?: string;
  payload?: WalkInTicket;
  tokenId?: string;
}

// ⏰ 10 hours threshold
const TEN_HOURS = 10 * 60 * 60 * 1000;

// ------------------------------------------------------------
// MAIN PAGE
// ------------------------------------------------------------
export function WalkInsPage() {
  const [clinics, setClinics] = useState<{ code: string; name: string }[]>([]);
  const [clinicId, setClinicId] = useState<string>("");

  const [walkIns, setWalkIns] = useState<WalkInTicket[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  // ------------------------------------------------------------
  // Auto-delete logic helper
  // ------------------------------------------------------------
  const cleanOldWalkIns = async (list: WalkInTicket[]) => {
    const now = Date.now();

    const fresh = list.filter(
      (t) => now - new Date(t.createdAt).getTime() < TEN_HOURS
    );
    const oldOnes = list.filter(
      (t) => now - new Date(t.createdAt).getTime() >= TEN_HOURS
    );

    for (const t of oldOnes) {
      await axios.delete(`${API_BASE}/walk-ins/${t.id}`).catch(() => {});
    }

    return fresh;
  };

  // ------------------------------------------------------------
  // Load Clinics
  // ------------------------------------------------------------
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${API_BASE}/clinics`);
        const data = res.data?.data || [];
        const mapped = data.map((c: { code: string; name: string }) => {
          const code = normalizeClinicCode(c.code);
          return { code, name: c.name };
        });

setClinics(mapped);
if (mapped.length > 0) setClinicId(mapped[0].code);

      } catch (err) {
        console.error("Error fetching clinics:", err);
        setError("Failed to load clinics.");
      }
    })();
  }, []);

  // ------------------------------------------------------------
  // Load Walk-Ins for Clinic + Auto-delete + ETA
  // ------------------------------------------------------------
  const fetchWalkIns = async (id: string) => {
    if (!id) return;

    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/walk-ins?clinicId=${id}`);
      const raw = res.data?.data || [];

      const cleaned = await cleanOldWalkIns(raw);

      const sorted = [...cleaned].sort((a, b) => {
        if (a.priority === "URGENT" && b.priority !== "URGENT") return -1;
        if (b.priority === "URGENT" && a.priority !== "URGENT") return 1;
        return (
          new Date(a.createdAt).getTime() -
          new Date(b.createdAt).getTime()
        );
      });

      const withTimes = sorted.map((item, index) => ({
        ...item,
        waitMinutes: (index + 1) * 5,
      }));

      setWalkIns(withTimes);

      // auto-center map on current clinic
      window.flyToClinic?.(id);

      setError(null);
    } catch {
      setError("Failed to load queue data.");
      setWalkIns([]);
    } finally {
      setLoading(false);
    }
  };

  // useEffect(() => {
  //   if (clinicId) fetchWalkIns(clinicId);
  // }, [clinicId]);

  useEffect(() => {
  async function load() {
  const res = await fetch(`/api/queue/${clinicId}/merged`);
  const data = await res.json();
  setWalkIns(data);   // correct state setter
}

  load();
}, [clinicId]);

  // ------------------------------------------------------------
  // Auto-clean every 30 seconds
  // ------------------------------------------------------------
  useEffect(() => {
    const interval = setInterval(() => {
      setWalkIns((prev) =>
        prev.filter(
          (t) =>
            Date.now() - new Date(t.createdAt).getTime() < TEN_HOURS
        )
      );
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // ------------------------------------------------------------
  // WebSocket Subscriptions
  // ------------------------------------------------------------
  useEffect(() => {
    tokenFlowSocket.connect();

    const unsub = tokenFlowSocket.subscribe((msgRaw: RawTokenFlowMessage) => {
      try {
        const msg: TokenFlowEvent | null = (() => {
          if (msgRaw?.type) return msgRaw as TokenFlowEvent;

          if (msgRaw?.action) {
            return {
              type:
                msgRaw.action === "token_created"
                  ? "TOKEN_CREATED"
                  : msgRaw.action === "token_updated"
                  ? "TOKEN_UPDATED"
                  : msgRaw.action === "token_deleted"
                  ? "TOKEN_DELETED"
                  : "QUEUE_SNAPSHOT",
              clinicId: msgRaw.clinicId ?? clinicId,
              payload: (msgRaw.payload ?? { id: msgRaw.tokenId }) as WalkInTicket,
            };
          }
          return null;
        })();

        if (!msg) return;
        if (msg.clinicId !== clinicId) return;

        switch (msg.type) {
          case "TOKEN_CREATED":
            setWalkIns((prev) => {
              const updated = [...prev, msg.payload];

              const filtered = updated.filter(
                (t) =>
                  Date.now() - new Date(t.createdAt).getTime() <
                  TEN_HOURS
              );

              const sorted = filtered.sort((a, b) => {
                if (a.priority === "URGENT" && b.priority !== "URGENT")
                  return -1;
                if (b.priority === "URGENT" && a.priority !== "URGENT")
                  return 1;
                return (
                  new Date(a.createdAt).getTime() -
                  new Date(b.createdAt).getTime()
                );
              });

              return sorted.map((item, index) => ({
                ...item,
                waitMinutes: (index + 1) * 5,
              }));
            });
            break;

          case "TOKEN_UPDATED":
            setWalkIns((prev) => {
              const updated = prev.map((t) =>
                t.id === msg.payload.id ? msg.payload : t
              );

              const filtered = updated.filter(
                (t) =>
                  Date.now() - new Date(t.createdAt).getTime() <
                  TEN_HOURS
              );

              const sorted = filtered.sort((a, b) => {
                if (a.priority === "URGENT" && b.priority !== "URGENT")
                  return -1;
                if (b.priority === "URGENT" && a.priority !== "URGENT")
                  return 1;
                return (
                  new Date(a.createdAt).getTime() -
                  new Date(b.createdAt).getTime()
                );
              });

              return sorted.map((item, index) => ({
                ...item,
                waitMinutes: (index + 1) * 5,
              }));
            });
            break;

          case "TOKEN_DELETED":
            setWalkIns((prev) =>
              prev.filter((t) => t.id !== msg.payload.id)
            );
            break;

          case "QUEUE_SNAPSHOT":
            if (Array.isArray(msg.payload)) {
              fetchWalkIns(clinicId);
              window.flyToClinic?.(clinicId);
            }
            break;
        }
      } catch (err) {
        console.error("WS event error:", err);
      }
    });

    return () => unsub();
  }, [clinicId]);

  // ------------------------------------------------------------
  // REST Actions
  // ------------------------------------------------------------
  const createWalkIn = async (payload: WalkInCreatePayload) => {
    const res = await axios.post(`${API_BASE}/walk-ins`, {
      ...payload,
      clinicId,
    });

    const ticket = res.data?.data;
    if (!ticket) throw new Error("No ticket returned.");

    setWalkIns((prev) => [...prev, ticket]);
    return ticket.tokenNumber || ticket.token || "N/A";
  };

  const modifyWalkIn = async (
    id: string,
    update: string | { status?: string; priority?: "STANDARD" | "URGENT" }
  ) => {
    const res = await axios.patch(`${API_BASE}/walk-ins/${id}`, update);
    const updated = res.data?.data;

    setWalkIns((prev) =>
      prev.map((t) => (t.id === id ? updated : t))
    );
  };

  const deleteWalkInTicket = async (id: string) => {
    await axios.delete(`${API_BASE}/walk-ins/${id}`);
    setWalkIns((prev) => prev.filter((t) => t.id !== id));
  };

  const callNext = async () => {
    const res = await axios.post(
      `${API_BASE}/walk-ins/next?clinicId=${clinicId}`
    );
    const called = res.data?.data;

    if (called) {
      setWalkIns((prev) =>
        prev.map((t) => (t.id === called.id ? called : t))
      );
      return called;
    }
    return null;
  };

  // ------------------------------------------------------------
  // DELETE ALL OLD WALK-INS (button)
  // ------------------------------------------------------------
  const deleteAllOldWalkIns = async () => {
    const now = Date.now();
    const toDelete = walkIns.filter(
      (t) => now - new Date(t.createdAt).getTime() >= TEN_HOURS
    );

    for (const t of toDelete) {
      await axios.delete(`${API_BASE}/walk-ins/${t.id}`);
    }

    setWalkIns((prev) =>
      prev.filter(
        (t) => now - new Date(t.createdAt).getTime() < TEN_HOURS
      )
    );
  };

  const waitingTickets = walkIns.filter((t) => t.status === "WAITING");
  const urgentTickets = waitingTickets.filter(
    (t) => t.priority === "URGENT"
  );

  // ------------------------------------------------------------
  // RENDER UI
  // ------------------------------------------------------------
  return (
    <div className="page">
      <h1 className="text-2xl font-semibold mb-2 text-center">
        Clinics
      </h1>
      <p className="text-center text-gray-500 mb-8">
        Select a clinic from the map
      </p>

      <div
        id="selected-clinic-banner"
        style={{
          opacity: 0,
          transition: "opacity 0.3s ease",
          marginBottom: "10px",
          padding: "8px 14px",
          background: "linear-gradient(90deg, #c084fc, #ec4899)",
          borderRadius: "8px",
          color: "white",
          fontWeight: 600,
          width: "fit-content",
        }}
      />

      <div className="clinics-map-row premium-map-wrapper">
        {/* LEFT PANEL */}
        <div className="clinics-left">
          <label className="text-sm font-medium">Clinic</label>

          <ClinicSelector
            clinics={clinics}
            selectedClinicId={clinicId}
            onSelect={setClinicId}
            loading={clinics.length === 0}
            disabled={loading}
          />

          <div className="mt-4">
            <Card
              title="Queue playbook"
              subtitle="A few rules that keep things calm"
            >
              <ul className="list space-y-2">
                <li>Confirm contact details for easy follow-ups.</li>
                <li>
                  Only mark urgent when a clinician is truly ready.
                </li>
                <li>
                  Update statuses quickly to keep metrics
                  trustworthy.
                </li>
              </ul>
            </Card>
          </div>

          <button
            onClick={deleteAllOldWalkIns}
            style={{
              marginTop: "1rem",
              background: "#e11d48",
              color: "white",
              padding: "0.6rem 1rem",
              borderRadius: "8px",
              fontSize: "0.9rem",
              cursor: "pointer",
              border: "none",
            }}
          >
            🗑 Delete all walk-ins older than 10 hours
          </button>
        </div>

        {/* RIGHT PANEL */}
        <div className="clinics-right">
          <div className="glassmap animated-frame fade-scale-in">
            <ClinicsMapSelector
              clinics={Object.keys(CLINIC_COORDS).map((c) => ({
                code: c,
                name: c,
                lat: CLINIC_COORDS[c].lat,
                lng: CLINIC_COORDS[c].lng,
              }))}
              selectedClinicId={clinicId}
              onClinicSelect={(code, coords) => {
                setClinicId(code);
                if (coords && window.__wwMap) {
                  window.__wwMap.flyTo(
                    [coords.lat, coords.lng],
                    13,
                    { duration: 0.8 }
                  );
                }
              }}
            />
          </div>
        </div>
      </div>

      {/* CONTROLS */}
      <div className="queue-overlap-container mt-10">
        <Card
          title="Queue controls"
          subtitle="See the next patient at the right time"
        >
          <WalkInControls
            waitingCount={waitingTickets.length}
            urgentCount={urgentTickets.length}
            onCallNext={callNext}
          />
        </Card>
      </div>

      {/* ISSUE NEW TOKEN */}
      <div className="layout-grid">
        <Card
          title="Issue new token"
          subtitle="Capture details once, share across the team"
        >
          <WalkInForm onCreate={createWalkIn} clinicId={clinicId} />
        </Card>
      </div>

      {/* LIVE QUEUE */}
      <Card
        title="Live queue"
        subtitle="One view for front desk and clinical teams"
      >
        {loading && <p className="copy">Refreshing queue…</p>}
        {error && !loading && (
          <p className="form-error">{error}</p>
        )}

        <WalkInQueue
          tickets={walkIns}
          onUpdateStatus={modifyWalkIn}
          onRemove={deleteWalkInTicket}
        />
      </Card>
    </div>
  );
}

export default WalkInsPage;
