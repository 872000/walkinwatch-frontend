// import { useState } from "react";
// import axios from "axios";

// export default function TokenPage() {
//   const [clinicId, setClinicId] = useState("");
//   const [patientName, setPatientName] = useState("");
//   const [tokenNumber, setTokenNumber] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const generateToken = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/walk-ins`, {
//         clinicId,
//         patientName
//       });
//       setTokenNumber(res.data?.data?.tokenNumber);
//     } catch (err) {
//       console.error("Token generation failed", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-6 max-w-lg mx-auto">
//       <h1 className="text-2xl font-bold mb-4">Generate Walk-In Token</h1>

//       <label className="block mb-2 font-medium">Select Clinic</label>
//       <select
//         className="border rounded p-2 w-full mb-4"
//         value={clinicId}
//         onChange={(e) => setClinicId(e.target.value)}
//       >
//         <option value="">Select Clinic</option>
//         <option value="burlington-medical-centre">Burlington Medical Centre</option>
//         <option value="queen-medical-pharmacy">Queen’s Medical & Pharmacy</option>
//       </select>

//       <label className="block mb-2 font-medium">Patient Name (optional)</label>
//       <input
//         className="border rounded p-2 w-full mb-4"
//         value={patientName}
//         onChange={(e) => setPatientName(e.target.value)}
//         placeholder="Enter patient name"
//       />

//       <button
//         onClick={generateToken}
//         disabled={!clinicId || loading}
//         className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-60"
//       >
//         {loading ? "Generating..." : "Generate Token"}
//       </button>

//       {tokenNumber && (
//         <div className="mt-6 bg-green-100 text-green-800 p-4 rounded">
//           <h2 className="font-semibold">Token Generated Successfully!</h2>
//           <p className="text-lg mt-2">Your Token Number: <strong>{tokenNumber}</strong></p>
//         </div>
//       )}
//     </div>
//   );
// }


// import { useState } from "react";
// import axios from "axios";

// export default function TokenPage() {
//   const [clinicId, setClinicId] = useState("");
//   const [patientName, setPatientName] = useState("");
//   const [tokenNumber, setTokenNumber] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const generateToken = async () => {
//     setLoading(true);
//     setError(null);
//     setTokenNumber(null);

//     try {
//       // ✅ backend expects `/api/walk-ins`, not `/walk-ins`
//       const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/walk-ins`, {
//         clinicId,
//         patientName,
//       });

//       setTokenNumber(res.data?.data?.tokenNumber || null);
//     } catch (err: any) {
//       console.error("Token generation failed:", err);
//       setError(err?.response?.data?.message || "Failed to generate token.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-6 max-w-lg mx-auto">
//       <h1 className="text-2xl font-bold mb-4">Generate Walk-In Token</h1>

//       <label className="block mb-2 font-medium">Select Clinic</label>
//       <select
//         className="border rounded p-2 w-full mb-4"
//         value={clinicId}
//         onChange={(e) => setClinicId(e.target.value)}
//       >
//         <option value="">Select Clinic</option>
//         <option value="burlington-medical-centre">Burlington Medical Centre</option>
//         <option value="queen-medical-pharmacy">Queen’s Medical & Pharmacy</option>
//       </select>

//       <label className="block mb-2 font-medium">Patient Name (optional)</label>
//       <input
//         className="border rounded p-2 w-full mb-4"
//         value={patientName}
//         onChange={(e) => setPatientName(e.target.value)}
//         placeholder="Enter patient name"
//       />

//       <button
//         onClick={generateToken}
//         disabled={!clinicId || loading}
//         className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-60"
//       >
//         {loading ? "Generating..." : "Generate Token"}
//       </button>

//       {error && <p className="text-red-600 mt-4">{error}</p>}

//       {tokenNumber && (
//         <div className="mt-6 bg-green-100 text-green-800 p-4 rounded">
//           <h2 className="font-semibold">Token Generated Successfully!</h2>
//           <p className="text-lg mt-2">
//             Your Token Number: <strong>{tokenNumber}</strong>
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }



// **** Demo ****

// import { useState } from "react";
// import "./TokenPage.css";

// interface TokenData {
//   id: string;
//   tokenNumber: string;
//   patientName: string;
//   status: string;
//   createdAt: string;
// }

// export default function TokenPage() {
//   const [clinicId, setClinicId] = useState("");
//   const [patientName, setPatientName] = useState("");
//   const [tokenNumber, setTokenNumber] = useState<string | null>(null);
//   const [tokens, setTokens] = useState<TokenData[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   // Generate a fake incremental token
//   const generateToken = async () => {
//     if (!clinicId) return;
//     setLoading(true);
//     setError(null);

//     setTimeout(() => {
//       try {
//         const nextNumber =
//           tokens.length > 0
//             ? String(Number(tokens[tokens.length - 1].tokenNumber) + 1)
//             : "1";

//         const newToken: TokenData = {
//           id: crypto.randomUUID(),
//           tokenNumber: nextNumber,
//           patientName: patientName || "Anonymous",
//           status: "WAITING",
//           createdAt: new Date().toISOString(),
//         };

//         setTokens([...tokens, newToken]);
//         setTokenNumber(nextNumber);
//       } catch {
//         setError("Token generation failed");
//       } finally {
//         setLoading(false);
//       }
//     }, 800); // Simulate network delay
//   };

//   const updateStatus = (id: string, status: string) => {
//     setTokens((prev) =>
//       prev.map((t) => (t.id === id ? { ...t, status } : t))
//     );
//   };

//   return (
//     <div className="token-page">
//       <h1 className="title">Walk-In Queue Management</h1>

//       <div className="form-section">
//         <label className="label">Select Clinic</label>
//         <select
//           className="input"
//           value={clinicId}
//           onChange={(e) => setClinicId(e.target.value)}
//         >
//           <option value="">Select Clinic</option>
//           <option value="burlington-medical-centre">Burlington Medical Centre</option>
//           <option value="queen-medical-pharmacy">Queen’s Medical & Pharmacy</option>
//         </select>

//         <label className="label">Patient Name (optional)</label>
//         <input
//           className="input"
//           value={patientName}
//           onChange={(e) => setPatientName(e.target.value)}
//           placeholder="Enter patient name"
//         />

//         <button
//           onClick={generateToken}
//           disabled={!clinicId || loading}
//           className="button"
//         >
//           {loading ? "Generating..." : "Generate Token"}
//         </button>
//       </div>

//       {tokenNumber && (
//         <div className="token-success fade-in">
//           <h2 className="token-heading">Token Generated Successfully!</h2>
//           <p className="token-number">
//             Your Token Number: <strong>{tokenNumber}</strong>
//           </p>
//         </div>
//       )}

//       {error && <p className="error">{error}</p>}

//       {clinicId && (
//         <div className="queue-section">
//           <h2 className="subheading">Current Queue</h2>
//           {tokens.length === 0 ? (
//             <p className="empty-text">No tokens found for this clinic.</p>
//           ) : (
//             <table className="token-table">
//               <thead>
//                 <tr>
//                   <th>Token #</th>
//                   <th>Patient Name</th>
//                   <th>Status</th>
//                   <th>Created At</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {tokens.map((t) => (
//                   <tr key={t.id}>
//                     <td>{t.tokenNumber}</td>
//                     <td>{t.patientName}</td>
//                     <td>{t.status}</td>
//                     <td>{new Date(t.createdAt).toLocaleTimeString()}</td>
//                     <td>
//                       {t.status === "WAITING" && (
//                         <>
//                           <button
//                             onClick={() => updateStatus(t.id, "SERVED")}
//                             className="action-btn serve"
//                           >
//                             Mark as Served
//                           </button>
//                           <button
//                             onClick={() => updateStatus(t.id, "CANCELLED")}
//                             className="action-btn cancel"
//                           >
//                             Cancel
//                           </button>
//                         </>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// import { useEffect, useMemo, useState } from "react";
// import "./TokenPage.css";

// interface TokenData {
//   id: string;
//   clinicId: string;
//   tokenNumber: string;          // "1", "2", ...
//   patientName: string;
//   status: "WAITING" | "SERVED" | "CANCELLED";
//   createdAt: string;            // ISO string
// }

// /* localStorage keys */
// const LS_TOKENS = "walkin_tokens";
// const LS_CLINIC = "walkin_selected_clinic";

// /* helpers */
// function loadTokens(): TokenData[] {
//   try {
//     const raw = localStorage.getItem(LS_TOKENS);
//     return raw ? (JSON.parse(raw) as TokenData[]) : [];
//   } catch {
//     return [];
//   }
// }
// function saveTokens(tokens: TokenData[]) {
//   try {
//     localStorage.setItem(LS_TOKENS, JSON.stringify(tokens));
//   } catch {/* ignore */}
// }
// function loadClinic(): string {
//   try {
//     return localStorage.getItem(LS_CLINIC) || "";
//   } catch {
//     return "";
//   }
// }
// function saveClinic(id: string) {
//   try {
//     localStorage.setItem(LS_CLINIC, id);
//   } catch {/* ignore */}
// }

// export default function TokenPage() {
//   const [clinicId, setClinicId] = useState<string>("");
//   const [patientName, setPatientName] = useState("");
//   const [tokenNumber, setTokenNumber] = useState<string | null>(null);
//   const [tokens, setTokens] = useState<TokenData[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   /* load once */
//   useEffect(() => {
//     setTokens(loadTokens());
//     const savedClinic = loadClinic();
//     if (savedClinic) setClinicId(savedClinic);
//   }, []);

//   /* persist */
//   useEffect(() => { saveTokens(tokens); }, [tokens]);
//   useEffect(() => { saveClinic(clinicId); }, [clinicId]);

//   /* only this clinic’s tokens */
//   const clinicTokens = useMemo(
//     () => tokens.filter(t => t.clinicId === clinicId),
//     [tokens, clinicId]
//   );


//   const generateToken = async () => {
//     if (!clinicId) return;
//     setLoading(true);
//     setError(null);

//     setTimeout(() => {
//       try {
//         const safeId =
//           (window.crypto && "randomUUID" in window.crypto)
//             ? window.crypto.randomUUID()
//             : Math.random().toString(36).slice(2, 10);

//         const last = clinicTokens.at(-1);
//         const nextNumber = last ? String(Number(last.tokenNumber) + 1) : "1";

//         const newToken: TokenData = {
//           id: safeId,
//           clinicId,
//           tokenNumber: nextNumber,
//           patientName: patientName.trim() || "Anonymous",
//           status: "WAITING",
//           createdAt: new Date().toISOString(),
//         };

//         setTokens(prev => [...prev, newToken]);
//         setTokenNumber(nextNumber);
//       } catch {
//         setError("Token generation failed");
//       } finally {
//         setLoading(false);
//       }
//     }, 400); // small delay to feel like a request
//   };

//   const updateStatus = (id: string, status: TokenData["status"]) => {
//     setTokens(prev => prev.map(t => (t.id === id ? { ...t, status } : t)));
//   };

//   return (
//     <div className="token-page">
//       <div className="token-container">
//         <h1 className="title">Walk-In Queue Management</h1>

//         <div className="form-section">
//           <label className="label">Select Clinic</label>
//           <select
//             className="input"
//             value={clinicId}
//             onChange={(e) => setClinicId(e.target.value)}
//           >
//             <option value="">Select Clinic</option>
//             <option value="burlington-medical-centre">Burlington Medical Centre</option>
//             <option value="queen-medical-pharmacy">Queen’s Medical & Pharmacy</option>
//           </select>

//           <label className="label">Patient Name (optional)</label>
//           <input
//             className="input"
//             value={patientName}
//             onChange={(e) => setPatientName(e.target.value)}
//             placeholder="Enter patient name"
//           />

//           <button
//             onClick={generateToken}
//             disabled={!clinicId || loading}
//             className="button"
//           >
//             {loading ? "Generating..." : "Generate Token"}
//           </button>
//         </div>

//         {tokenNumber && (
//           <div className="token-success fade-in">
//             <h2 className="token-heading">🎉 Token Generated Successfully!</h2>
//             <p className="token-number">
//               Your Token Number: <strong>{tokenNumber}</strong>
//             </p>
//           </div>
//         )}

//         {error && <p className="error">{error}</p>}

//         <div className="divider"></div>

//         {clinicId && (
//           <div className="queue-section">
//             <h2 className="subheading">Current Queue</h2>
//             {clinicTokens.length === 0 ? (
//               <p className="empty-text">No tokens found for this clinic.</p>
//             ) : (
//               <table className="token-table animate-fade-in">
//                 <thead>
//                   <tr>
//                     <th>Token #</th>
//                     <th>Patient Name</th>
//                     <th>Status</th>
//                     <th>Created At</th>
//                     <th>Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {clinicTokens.map((t) => (
//                     <tr key={t.id}>
//                       <td>{t.tokenNumber}</td>
//                       <td>{t.patientName}</td>
//                       <td>
//                         <span
//                           className={
//                             t.status === "WAITING"
//                               ? "badge badge-waiting"
//                               : t.status === "SERVED"
//                               ? "badge badge-served"
//                               : "badge badge-cancelled"
//                           }
//                         >
//                           {t.status}
//                         </span>
//                       </td>
//                       <td>{new Date(t.createdAt).toLocaleTimeString()}</td>
//                       <td>
//                         {t.status === "WAITING" && (
//                           <>
//                             <button
//                               onClick={() => updateStatus(t.id, "SERVED")}
//                               className="action-btn serve"
//                             >
//                               Serve
//                             </button>
//                             <button
//                               onClick={() => updateStatus(t.id, "CANCELLED")}
//                               className="action-btn cancel"
//                             >
//                               Cancel
//                             </button>
//                           </>
//                         )}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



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
    } catch (err: any) {
      console.error("Token generation failed:", err);
      setError(err?.response?.data?.message || "Failed to generate token.");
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
