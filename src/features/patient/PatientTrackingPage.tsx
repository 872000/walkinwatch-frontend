// src/features/patient/pages/PatientTrackingPage.tsx

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

type PatientStatusResponse = {
  patientName: string;
  status: string;
  priority?: string;
  position?: number;
  etaMinutes?: number;
  etaAt?: string;
  clinicId?: string;
  message?: string;
};

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export function PatientTrackingPage() {
  const { publicId } = useParams<{ publicId: string }>();

  const [data, setData] = useState<PatientStatusResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!publicId) return;

    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        const res = await axios.get<PatientStatusResponse>(
          `${API_BASE}/patient/${publicId}/status`,
        );
        if (!cancelled) {
          setData(res.data);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError("We could not find this tracking ID.");
          setData(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    // optional: simple polling every 20s
    const interval = setInterval(load, 20_000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [publicId]);

  const statusLabel = (() => {
    if (!data) return "";
    if (data.status === "DONE") return "Visit complete";
    if (data.status === "WAITING") return "Waiting in queue";
    if (data.status === "CALLED") return "You have been called";
    if (data.status === "IN_ROOM") return "In room";
    if (data.status === "COMPLETED") return "Completed";
    if (data.status === "NO_SHOW") return "Marked as no-show";
    if (data.status === "CANCELLED") return "Cancelled";
    return data.status;
  })();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-2xl font-semibold mb-2 text-gray-900">
          Your place in line
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          Keep this page open. It will update automatically.
        </p>

        {loading && (
          <p className="text-gray-600">Checking your status…</p>
        )}

        {!loading && error && (
          <p className="text-red-600 text-sm">{error}</p>
        )}

        {!loading && !error && data && (
          <>
            <div className="mb-6">
              <p className="text-sm text-gray-500">Patient</p>
              <p className="text-lg font-medium text-gray-900">
                {data.patientName}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="border rounded-xl p-4">
                <p className="text-xs uppercase tracking-wide text-gray-400 mb-1">
                  Status
                </p>
                <p className="text-sm font-semibold text-gray-900">
                  {statusLabel}
                </p>
              </div>

              {data.status !== "DONE" && (
                <div className="border rounded-xl p-4">
                  <p className="text-xs uppercase tracking-wide text-gray-400 mb-1">
                    Position in queue
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    {data.position ?? "–"}
                  </p>
                </div>
              )}
            </div>

            {data.status !== "DONE" && (
              <div className="border rounded-xl p-4 mb-4 bg-green-50">
                <p className="text-xs uppercase tracking-wide text-green-600 mb-1">
                  Estimated time to be seen
                </p>
                <p className="text-lg font-semibold text-green-800">
                  {typeof data.etaMinutes === "number"
                    ? `${data.etaMinutes} mins`
                    : "Calculating…"}
                </p>
                {data.etaAt && (
                  <p className="text-xs text-green-800 mt-1">
                    Around {new Date(data.etaAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                )}
              </div>
            )}

            {data.message && (
              <p className="text-sm text-gray-600 mt-2">{data.message}</p>
            )}

            <p className="text-xs text-gray-400 mt-6">
              If you leave the clinic area for a long time, please check
              with reception so they know you are still here.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default PatientTrackingPage;
