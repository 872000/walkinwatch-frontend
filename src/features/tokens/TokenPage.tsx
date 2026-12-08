import { useEffect, useState } from "react";
import axios from "axios";
import "./TokenPage.css";

interface TokenData {
  _id: string;
  clinicId: string;
  tokenNumber: string;
  patientName: string;
  status: "WAITING" | "SERVED" | "CANCELLED";
  createdAt: string;
}

interface Clinic {
  code: string;
  name: string;
}

export default function TokenPage() {
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [clinicId, setClinicId] = useState("");
  const [patientName, setPatientName] = useState("");
  const [tokenNumber, setTokenNumber] = useState<string | null>(null);
  const [tokens, setTokens] = useState<TokenData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  // ✅ Load all clinics for dropdown
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/clinics`);
        const list = res.data?.data || [];
        setClinics(list);
        if (list.length > 0) setClinicId(list[0].code);
      } catch (err) {
        console.error("Failed to fetch clinics:", err);
        setError("Could not load clinics.");
      }
    })();
  }, []);

  // ✅ Fetch tokens for selected clinic
  useEffect(() => {
    if (!clinicId) return;
    (async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/walk-ins?clinicId=${clinicId}`);
        setTokens(res.data?.data || []);
      } catch (err) {
        console.error("Failed to fetch tokens:", err);
        setTokens([]);
      }
    })();
  }, [clinicId]);

  // ✅ Generate token via backend
  const generateToken = async () => {
    if (!clinicId) return;
    setLoading(true);
    setError(null);
    setTokenNumber(null);

    try {
      const res = await axios.post(`${API_BASE}/api/walk-ins`, {
        clinicId,
        patientName,
      });
      const newToken = res.data?.data;
      if (newToken) {
        setTokenNumber(newToken.tokenNumber);
        setTokens(prev => [...prev, newToken]);
      }
    } catch (err) {
      console.error("Token generation failed:", err);
      const error = err as {
        response?: { data?: { message?: string } };
      };
      setError(error?.response?.data?.message || "Failed to generate token.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Update token status
  const updateStatus = async (id: string, status: TokenData["status"]) => {
    try {
      await axios.patch(`${API_BASE}/api/walk-ins/${id}`, { status });
      setTokens(prev => prev.map(t => (t._id === id ? { ...t, status } : t)));
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  return (
    <div className="token-page">
      <div className="token-container">
        <h1 className="title">Walk-In Queue Management</h1>

        {/* ===== Form ===== */}
        <div className="form-section">
          <label className="label">Select Clinic</label>
          <select
            className="input"
            value={clinicId}
            onChange={(e) => setClinicId(e.target.value)}
          >
            <option value="">Select Clinic</option>
            {clinics.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>

          <label className="label">Patient Name (optional)</label>
          <input
            className="input"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="Enter patient name"
          />

          <button
            onClick={generateToken}
            disabled={!clinicId || loading}
            className="button"
          >
            {loading ? "Generating..." : "Generate Token"}
          </button>
        </div>

        {/* ===== Success Message ===== */}
        {tokenNumber && (
          <div className="token-success fade-in">
            <h2 className="token-heading">Token Generated Successfully!</h2>
            <p className="token-number">
              Your Token Number: <strong>{tokenNumber}</strong>
            </p>
          </div>
        )}

        {error && <p className="error">{error}</p>}

        <div className="divider"></div>

        {/* ===== Queue Table ===== */}
        {clinicId && (
          <div className="queue-section">
            <h2 className="subheading">Current Queue</h2>
            {tokens.length === 0 ? (
              <p className="empty-text">No tokens found for this clinic.</p>
            ) : (
              <table className="token-table animate-fade-in">
                <thead>
                  <tr>
                    <th>Token #</th>
                    <th>Patient Name</th>
                    <th>Status</th>
                    <th>Created At</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tokens.map((t) => (
                    <tr key={t._id}>
                      <td>{t.tokenNumber}</td>
                      <td>{t.patientName}</td>
                      <td>
                        <span
                          className={
                            t.status === "WAITING"
                              ? "badge badge-waiting"
                              : t.status === "SERVED"
                              ? "badge badge-served"
                              : "badge badge-cancelled"
                          }
                        >
                          {t.status}
                        </span>
                      </td>
                      <td>{new Date(t.createdAt).toLocaleTimeString()}</td>
                      <td>
                        {t.status === "WAITING" && (
                          <>
                            <button
                              onClick={() => updateStatus(t._id, "SERVED")}
                              className="action-btn serve"
                            >
                              Serve
                            </button>
                            <button
                              onClick={() => updateStatus(t._id, "CANCELLED")}
                              className="action-btn cancel"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
