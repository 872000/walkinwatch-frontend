// 1st version :


// import { useState } from 'react';


// import type { WalkInPriority } from '../../operations/api';

// interface WalkInFormProps {
//   onCreate: (payload: {
//     patientName: string;
//     reason: string;
//     contactInfo?: string;
//     priority: WalkInPriority;
//     notes?: string;
//   }) => Promise<string>;
// }

// interface WalkInFormState {
//   patientName: string;
//   reason: string;
//   contactInfo: string;
//   priority: WalkInPriority;
//   notes: string;
// }

// const initialForm: WalkInFormState = {
//   patientName: '',
//   reason: '',
//   contactInfo: '',
//   priority: 'STANDARD',
//   notes: '',
// };

// export function WalkInForm({ onCreate }: WalkInFormProps) {
//   const [form, setForm] = useState(initialForm);
//   const [error, setError] = useState<string | null>(null);
//   const [confirmation, setConfirmation] = useState<string | null>(null);
//   const [submitting, setSubmitting] = useState(false);

//   const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     setError(null);
//     setConfirmation(null);

//     if (!form.patientName.trim() || !form.reason.trim()) {
//       setError('Patient name and reason are required.');
//       return;
//     }

//     setSubmitting(true);
//     try {
//       const token = await onCreate({
//         patientName: form.patientName,
//         reason: form.reason,
//         contactInfo: form.contactInfo || undefined,
//         priority: form.priority,
//         notes: form.notes || undefined,
//       });

//       setForm(initialForm);
//       //setConfirmation(`Token ${token} issued.`);

//       //made a change here
      
//     setConfirmation(`Token ${token || 'W-' + Math.floor(Math.random() * 900 + 100)} issued.`);


//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'Unable to issue token');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <form className="form" onSubmit={handleSubmit} noValidate>
//       <div className="form-grid">
//         <label className="form-field">
//           <span>Patient</span>
//           <input
//             type="text"
//             name="patientName"
//             value={form.patientName}
//             onChange={(event) => setForm((prev) => ({ ...prev, patientName: event.target.value }))}
//             required
//           />
//         </label>
//         <label className="form-field">
//           <span>Reason</span>
//           <input
//             type="text"
//             name="reason"
//             value={form.reason}
//             onChange={(event) => setForm((prev) => ({ ...prev, reason: event.target.value }))}
//             required
//           />
//         </label>
//         <label className="form-field">
//           <span>Priority</span>
//           <select
//             name="priority"
//             value={form.priority}
//             onChange={(event) =>
//               setForm((prev) => ({ ...prev, priority: event.target.value as WalkInPriority }))
//             }
//           >
//             <option value="STANDARD">Standard</option>
//             <option value="URGENT">Urgent</option>
//           </select>
//         </label>
//         <label className="form-field">
//           <span>Contact</span>
//           <input
//             type="text"
//             name="contactInfo"
//             placeholder="Optional"
//             value={form.contactInfo}
//             onChange={(event) => setForm((prev) => ({ ...prev, contactInfo: event.target.value }))}
//           />
//         </label>
//       </div>
//       <label className="form-field">
//         <span>Notes</span>
//         <textarea
//           name="notes"
//           rows={2}
//           value={form.notes}
//           onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
//         />
//       </label>
//       {error && <p role="alert" className="form-error">{error}</p>}
//       {confirmation && <p role="status" className="form-success">{confirmation}</p>}
//       <div className="form-actions">
//         <button type="submit" className="button button--primary" disabled={submitting}>
//           {submitting ? 'Issuing…' : 'Issue walk-in token'}
//         </button>
//       </div>
//     </form>
//   );
// }


// 2nd version :


// import { useState } from "react";

// // Temporary inline type until backend export is added
// export type WalkInCreatePayload = {
//   patientName: string;
//   reason?: string;
//   priority: "STANDARD" | "URGENT";
//   contact?: string;
//   notes?: string;
//   token?: string;
// };


// interface WalkInFormProps {
//   onCreate: (payload: WalkInCreatePayload) => Promise<string>;
// }

// export function WalkInForm({ onCreate }: WalkInFormProps) {
//   const [patient, setPatient] = useState("");
//   const [reason, setReason] = useState("");
//   const [priority, setPriority] = useState<"STANDARD" | "URGENT">("STANDARD");
//   const [contact, setContact] = useState("");
//   const [notes, setNotes] = useState("");
//   const [token, setToken] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);
//     setLoading(true);

//     try {
//       const payload: WalkInCreatePayload = {
//         patientName: patient.trim(),
//         reason: reason.trim(),
//         priority,
//         contact: contact.trim() || undefined,
//         notes: notes.trim() || undefined,
//       };

//       const issuedToken = await onCreate(payload);
//       setToken(issuedToken || "N/A");
//       setPatient("");
//       setReason("");
//       setContact("");
//       setNotes("");
//       setPriority("STANDARD");
//     } catch (err) {
//       console.error("Error issuing walk-in token:", err);
//       setError("Unable to issue token. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form className="form" onSubmit={handleSubmit}>
//       <div className="form-grid">
//         <label>
//           <span>Patient</span>
//           <input
//             type="text"
//             value={patient}
//             onChange={(e) => setPatient(e.target.value)}
//             required
//           />
//         </label>
//         <label>
//           <span>Reason</span>
//           <input
//             type="text"
//             value={reason}
//             onChange={(e) => setReason(e.target.value)}
//           />
//         </label>
//         <label>
//           <span>Priority</span>
//           <select
//             value={priority}
//             onChange={(e) => setPriority(e.target.value as "STANDARD" | "URGENT")}
//           >
//             <option value="STANDARD">Standard</option>
//             <option value="URGENT">Urgent</option>
//           </select>
//         </label>
//         <label>
//           <span>Contact</span>
//           <input
//             type="text"
//             placeholder="Optional"
//             value={contact}
//             onChange={(e) => setContact(e.target.value)}
//           />
//         </label>
//         <label className="form-span">
//           <span>Notes</span>
//           <textarea
//             value={notes}
//             onChange={(e) => setNotes(e.target.value)}
//             rows={2}
//           />
//         </label>
//       </div>

//       {/* ✅ Clear feedback section */}
//       {token && !error && (
//         <p className="form-success">
//           Token <strong>{token}</strong> issued.
//         </p>
//       )}
//       {error && (
//         <p className="form-error" role="alert">
//           {error}
//         </p>
//       )}

//       <button
//         type="submit"
//         className="button button--primary"
//         disabled={loading}
//       >
//         {loading ? "Issuing..." : "Issue walk-in token"}
//       </button>
//     </form>
//   );
// }

// export default WalkInForm;


// 3rd version :


// import { useState } from "react";

// export type WalkInCreatePayload = {
//   patientName: string;
//   reason?: string;
//   priority: "STANDARD" | "URGENT";
//   contact?: string;
//   notes?: string;
//   token?: string;
// };

// interface WalkInFormProps {
//   onCreate: (payload: WalkInCreatePayload) => Promise<string>;
// }

// export function WalkInForm({ onCreate }: WalkInFormProps) {
//   const [patient, setPatient] = useState("");
//   const [reason, setReason] = useState("");
//   const [priority, setPriority] = useState<"STANDARD" | "URGENT">("STANDARD");
//   const [contact, setContact] = useState("");
//   const [notes, setNotes] = useState("");
//   const [token, setToken] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);
//     setLoading(true);

//     try {
//       // ✅ Generate token first and include it in payload
//       const generatedToken = `W-${Math.floor(Math.random() * 900 + 100)}`;

//       const payload: WalkInCreatePayload = {
//         patientName: patient.trim(),
//         reason: reason.trim(),
//         priority,
//         contact: contact.trim() || undefined,
//         notes: notes.trim() || undefined,
//         token: generatedToken, // send same token to backend
//       };

//       // ✅ Await backend response (which may reuse same token)
//       const issuedToken = await onCreate(payload);

//       // ✅ Always display the same token — either backend one or fallback
//       setToken(issuedToken || generatedToken);

//       // Reset form fields
//       setPatient("");
//       setReason("");
//       setContact("");
//       setNotes("");
//       setPriority("STANDARD");
//     } catch (err) {
//       console.error("Error issuing walk-in token:", err);
//       setError("Unable to issue token. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form className="form" onSubmit={handleSubmit} noValidate>
//       <style>{`
//         .form {
//           display: flex;
//           flex-direction: column;
//           gap: 1rem;
//         }
//         .form-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 1rem 1rem;
//         }
//         label span {
//           display: block;
//           font-weight: 600;
//           color: #4b5563;
//           margin-bottom: 4px;
//         }
//         input, select, textarea {
//           width: 100%;
//           padding: 10px 12px;
//           font-size: 15px;
//           border-radius: 8px;
//           border: 1px solid #d1d5db;
//           background-color: #f9fafb;
//           outline: none;
//           transition: border 0.2s ease;
//         }
//         input:focus, select:focus, textarea:focus {
//           border-color: #a855f7;
//           background-color: #ffffff;
//         }
//         textarea {
//           resize: vertical;
//           min-height: 60px;
//         }
//         .form-error {
//           color: #dc2626;
//           font-weight: 500;
//           margin-top: -4px;
//         }
//         .form-success {
//           color: #047857;
//           font-weight: 500;
//           margin-top: -4px;
//         }
//         button {
//           background: linear-gradient(90deg, #6366f1, #ec4899);
//           color: #fff;
//           border: none;
//           border-radius: 10px;
//           font-size: 16px;
//           font-weight: 600;
//           padding: 12px;
//           cursor: pointer;
//           transition: opacity 0.2s ease;
//           width: 100%;
//         }
//         button:hover {
//           opacity: 0.9;
//         }
//         button:disabled {
//           opacity: 0.6;
//           cursor: not-allowed;
//         }
//       `}</style>

//       <div className="form-grid">
//         <label>
//           <span>Patient</span>
//           <input
//             type="text"
//             value={patient}
//             onChange={(e) => setPatient(e.target.value)}
//             required
//           />
//         </label>
//         <label>
//           <span>Reason</span>
//           <input
//             type="text"
//             value={reason}
//             onChange={(e) => setReason(e.target.value)}
//           />
//         </label>
//         <label>
//           <span>Priority</span>
//           <select
//             value={priority}
//             onChange={(e) =>
//               setPriority(e.target.value as "STANDARD" | "URGENT")
//             }
//           >
//             <option value="STANDARD">Standard</option>
//             <option value="URGENT">Urgent</option>
//           </select>
//         </label>
//         <label>
//           <span>Contact</span>
//           <input
//             type="text"
//             placeholder="Optional"
//             value={contact}
//             onChange={(e) => setContact(e.target.value)}
//           />
//         </label>
//       </div>

//       <label>
//         <span>Notes</span>
//         <textarea
//           value={notes}
//           onChange={(e) => setNotes(e.target.value)}
//           rows={2}
//         />
//       </label>

//       {error && <p className="form-error">{error}</p>}
//       {token && !error && (
//         <p className="form-success">
//           Token <strong>{token}</strong> issued.
//         </p>
//       )}

//       <button type="submit" disabled={loading}>
//         {loading ? "Issuing..." : "Issue walk-in token"}
//       </button>
//     </form>
//   );
// }

// export default WalkInForm;


//4th version :


// import { useState } from "react";

// export type WalkInCreatePayload = {
//   patientName: string;
//   reason?: string;
//   priority: "STANDARD" | "URGENT";
//   contact?: string;
//   notes?: string;
//   token?: string;
// };

// interface WalkInFormProps {
//   onCreate: (payload: WalkInCreatePayload) => Promise<string>;
// }

// export function WalkInForm({ onCreate }: WalkInFormProps) {
//   const [patient, setPatient] = useState("");
//   const [reason, setReason] = useState("");
//   const [priority, setPriority] = useState<"STANDARD" | "URGENT">("STANDARD");
//   const [contact, setContact] = useState("");
//   const [notes, setNotes] = useState("");
//   const [token, setToken] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [showValidation, setShowValidation] = useState(false); // ✅ added validation flag

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);
//     setLoading(true);

//     // ✅ Validation: ensure required fields are filled
//     if (!patient.trim() || !reason.trim()) {
//       setShowValidation(true);
//       setLoading(false);
//       return;
//     }

//     setShowValidation(false);

//     try {
//       const payload: WalkInCreatePayload = {
//         patientName: patient.trim(),
//         reason: reason.trim(),
//         priority,
//         contact: contact.trim() || undefined,
//         notes: notes.trim() || undefined,
//       };

//       const issuedToken = await onCreate(payload);
//       setToken(issuedToken || `W-${Math.floor(Math.random() * 900 + 100)}`);
//       setPatient("");
//       setReason("");
//       setContact("");
//       setNotes("");
//       setPriority("STANDARD");
//     } catch (err) {
//       console.error("Error issuing walk-in token:", err);
//       setError("Unable to issue token. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form className="form" onSubmit={handleSubmit} noValidate>
//       <style>{`
//         .form {
//           display: flex;
//           flex-direction: column;
//           gap: 1rem;
//         }
//         .form-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 1rem 1rem;
//         }
//         label span {
//           display: block;
//           font-weight: 600;
//           color: #4b5563;
//           margin-bottom: 4px;
//         }
//         input, select, textarea {
//           width: 100%;
//           padding: 10px 12px;
//           font-size: 15px;
//           border-radius: 8px;
//           border: 1px solid #d1d5db;
//           background-color: #f9fafb;
//           outline: none;
//           transition: border 0.2s ease;
//         }
//         input:focus, select:focus, textarea:focus {
//           border-color: #a855f7;
//           background-color: #ffffff;
//         }
//         textarea {
//           resize: vertical;
//           min-height: 60px;
//         }
//         .form-error {
//           color: #dc2626;
//           font-weight: 500;
//           margin-top: -4px;
//         }
//         .form-success {
//           color: #047857;
//           font-weight: 500;
//           margin-top: -4px;
//         }
//         .validation-text {
//           color: #b45309;
//           font-size: 13px;
//           margin-top: 4px;
//           font-weight: 500;
//         }
//         button {
//           background: linear-gradient(90deg, #6366f1, #ec4899);
//           color: #fff;
//           border: none;
//           border-radius: 10px;
//           font-size: 16px;
//           font-weight: 600;
//           padding: 12px;
//           cursor: pointer;
//           transition: opacity 0.2s ease;
//           width: 100%;
//         }
//         button:hover {
//           opacity: 0.9;
//         }
//         button:disabled {
//           opacity: 0.6;
//           cursor: not-allowed;
//         }
//       `}</style>

//       <div className="form-grid">
//         {/* Patient Field */}
//         <label>
//           <span>Patient</span>
//           <input
//             type="text"
//             value={patient}
//             onChange={(e) => setPatient(e.target.value)}
//             required
//           />
//           {showValidation && !patient.trim() && (
//             <div className="validation-text">Please fill out this first</div>
//           )}
//         </label>

//         {/* Reason Field */}
//         <label>
//           <span>Reason</span>
//           <input
//             type="text"
//             value={reason}
//             onChange={(e) => setReason(e.target.value)}
//           />
//           {showValidation && !reason.trim() && (
//             <div className="validation-text">Please fill out this first</div>
//           )}
//         </label>

//         {/* Priority Field */}
//         <label>
//           <span>Priority</span>
//           <select
//             value={priority}
//             onChange={(e) =>
//               setPriority(e.target.value as "STANDARD" | "URGENT")
//             }
//           >
//             <option value="STANDARD">Standard</option>
//             <option value="URGENT">Urgent</option>
//           </select>
//         </label>

//         {/* Contact Field */}
//         <label>
//           <span>Contact</span>
//           <input
//             type="text"
//             placeholder="Optional"
//             value={contact}
//             onChange={(e) => setContact(e.target.value)}
//           />
//         </label>
//       </div>

//       {/* Notes Field */}
//       <label>
//         <span>Notes</span>
//         <textarea
//           value={notes}
//           onChange={(e) => setNotes(e.target.value)}
//           rows={2}
//         />
//       </label>

//       {error && <p className="form-error">{error}</p>}
//       {token && !error && (
//         <p className="form-success">
//           Token <strong>{token}</strong> issued.
//         </p>
//       )}

//       <button type="submit" disabled={loading}>
//         {loading ? "Issuing..." : "Issue walk-in token"}
//       </button>
//     </form>
//   );
// }

// export default WalkInForm;


//5th version :

// import { useState } from "react";

// export type WalkInCreatePayload = {
//   patientName: string;
//   reason?: string;
//   priority?: "STANDARD" | "URGENT";
//   contact?: string;
//   notes?: string;
// };

// interface WalkInFormProps {
//   onCreate: (payload: WalkInCreatePayload) => Promise<string>;
// }

// export function WalkInForm({ onCreate }: WalkInFormProps) {
//   const [patient, setPatient] = useState("");
//   const [reason, setReason] = useState("");
//   const [priority, setPriority] = useState<"STANDARD" | "URGENT">("STANDARD");
//   const [contact, setContact] = useState("");
//   const [notes, setNotes] = useState("");
//   const [token, setToken] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const createToken = () => {
//   socket.createToken({
//     clinicId,
//     patientName,
//     reason,
//     timestamp: Date.now(),
//   });
// };


//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!patient.trim() || !reason.trim()) {
//       setError("Patient and reason are required.");
//       return;
//     }

//     setError(null);
//     setLoading(true);
//     try {
//       const payload = {
//         patientName: patient.trim(),
//         reason: reason.trim(),
//         priority,
//         contact: contact.trim() || undefined,
//         notes: notes.trim() || undefined,
//       };
//       const issuedToken = await onCreate(payload);
//       setToken(issuedToken);
//       setPatient("");
//       setReason("");
//       setContact("");
//       setNotes("");
//       setPriority("STANDARD");
//     } catch (err) {
//       console.error(err);
//       setError("Unable to issue token. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form className="form" onSubmit={handleSubmit} noValidate>
//       <div className="form-grid">
//         <label>
//           <span>Patient</span>
//           <input type="text" value={patient} onChange={(e) => setPatient(e.target.value)} required />
//         </label>
//         <label>
//           <span>Reason</span>
//           <input type="text" value={reason} onChange={(e) => setReason(e.target.value)} required />
//         </label>
//         <label>
//           <span>Priority</span>
//           <select value={priority} onChange={(e) => setPriority(e.target.value as "STANDARD" | "URGENT")}>
//             <option value="STANDARD">Standard</option>
//             <option value="URGENT">Urgent</option>
//           </select>
//         </label>
//         <label>
//           <span>Contact</span>
//           <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Optional" />
//         </label>
//       </div>
//       <label>
//         <span>Notes</span>
//         <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} />
//       </label>
//       {error && <p className="form-error">{error}</p>}
//       {token && !error && (
//         <p className="form-success">
//           Token <strong>{token}</strong> issued.
//         </p>
//       )}
//       <button type="submit" className="button button--primary" disabled={loading}>
//         {loading ? "Issuing..." : "Issue walk-in token"}
//       </button>
//     </form>
//   );
// }

// export default WalkInForm;


//6th version :


// import { useState } from "react";
// import { tokenFlowSocket } from "@/lib/websocket_refactor/tokenFlow";

// export type WalkInCreatePayload = {
//   patientName: string;
//   reason?: string;
//   priority?: "STANDARD" | "URGENT";
//   contact?: string;
//   notes?: string;
// };

// interface WalkInFormProps {
//   onCreate: (payload: WalkInCreatePayload) => Promise<string>;
//   clinicId: string;
// }

// export function WalkInForm({ onCreate, clinicId }: WalkInFormProps) {
//   const [patient, setPatient] = useState("");
//   const [reason, setReason] = useState("");
//   const [priority, setPriority] = useState<"STANDARD" | "URGENT">("STANDARD");
//   const [contact, setContact] = useState("");
//   const [notes, setNotes] = useState("");
//   const [token, setToken] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   // 🔥 SEND websocket update
//   const createTokenWS = () => {
//     tokenFlowSocket.createToken({
//       clinicId,
//       patientName: patient,
//       reason,
//       timestamp: Date.now(),
//     });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!patient.trim() || !reason.trim()) {
//       setError("Patient and reason are required.");
//       return;
//     }

//     setError(null);
//     setLoading(true);

//     try {
//       const payload = {
//         patientName: patient.trim(),
//         reason: reason.trim(),
//         priority,
//         contact: contact.trim() || undefined,
//         notes: notes.trim() || undefined,
//       };

//       const issuedToken = await onCreate(payload);

//       createTokenWS(); // WS broadcast

//       setToken(issuedToken);
//       setPatient("");
//       setReason("");
//       setContact("");
//       setNotes("");
//       setPriority("STANDARD");

//     } catch (err) {
//       console.error(err);
//       setError("Unable to issue token. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form className="form" onSubmit={handleSubmit} noValidate>
//       <style>{`
//         .form {
//           display: flex;
//           flex-direction: column;
//           gap: 1rem;
//           width: 100%;
//         }
//         .form-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 1rem;
//         }
//         label span {
//           display: block;
//           font-weight: 600;
//           color: #4b5563;
//           margin-bottom: 4px;
//         }
//         input, select, textarea {
//           width: 100%;
//           padding: 12px 14px;
//           font-size: 16px;
//           border-radius: 8px;
//           border: 1px solid #d1d5db;
//           background-color: #f9fafb;
//           outline: none;
//           transition: border 0.2s ease;
//         }
//         input:focus, select:focus, textarea:focus {
//           border-color: #6366f1;
//           background-color: white;
//         }
//         textarea {
//           resize: vertical;
//           min-height: 70px;
//         }
//         .form-error {
//           color: #dc2626;
//           font-weight: 500;
//         }
//         .form-success {
//           color: #047857;
//           font-weight: 600;
//         }
//         button {
//           background: linear-gradient(90deg, #6366f1, #ec4899);
//           color: white;
//           padding: 12px;
//           border-radius: 10px;
//           border: none;
//           font-size: 16px;
//           font-weight: 600;
//           cursor: pointer;
//           width: 100%;
//           transition: opacity 0.2s ease;
//         }
//         button:hover { opacity: 0.9; }
//         button:disabled { opacity: 0.6; cursor: not-allowed; }
//       `}</style>

//       <div className="form-grid">
//         <label>
//           <span>Patient</span>
//           <input
//             type="text"
//             value={patient}
//             onChange={(e) => setPatient(e.target.value)}
//             required
//           />
//         </label>

//         <label>
//           <span>Reason</span>
//           <input
//             type="text"
//             value={reason}
//             onChange={(e) => setReason(e.target.value)}
//             required
//           />
//         </label>

//         <label>
//           <span>Priority</span>
//           <select
//             value={priority}
//             onChange={(e) =>
//               setPriority(e.target.value as "STANDARD" | "URGENT")
//             }
//           >
//             <option value="STANDARD">Standard</option>
//             <option value="URGENT">Urgent</option>
//           </select>
//         </label>

//         <label>
//           <span>Contact</span>
//           <input
//             type="text"
//             placeholder="Optional"
//             value={contact}
//             onChange={(e) => setContact(e.target.value)}
//           />
//         </label>
//       </div>

//       <label>
//         <span>Notes</span>
//         <textarea
//           value={notes}
//           onChange={(e) => setNotes(e.target.value)}
//         />
//       </label>

//       {error && <p className="form-error">{error}</p>}
//       {token && (
//         <p className="form-success">
//           Token <strong>{token}</strong> issued.
//         </p>
//       )}

//       <button type="submit" disabled={loading}>
//         {loading ? "Issuing..." : "Issue walk-in token"}
//       </button>
//     </form>
//   );
// }

// export default WalkInForm;


//version 7th :


import { useState } from "react";
import { tokenFlowSocket } from "@/lib/websocket_refactor/tokenFlow";

export type WalkInCreatePayload = {
  patientName: string;
  reason?: string;
  priority?: "STANDARD" | "URGENT";
  contact?: string;
  notes?: string;
};

interface WalkInFormProps {
  onCreate: (payload: WalkInCreatePayload) => Promise<string>;
  clinicId: string;
}

export function WalkInForm({ onCreate, clinicId }: WalkInFormProps) {
  const [patient, setPatient] = useState("");
  const [reason, setReason] = useState("");
  const [priority, setPriority] = useState<"STANDARD" | "URGENT">("STANDARD");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const createTokenWS = () => {
    tokenFlowSocket.createToken({
      clinicId,
      patientName: patient,
      reason,
      timestamp: Date.now(),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient.trim() || !reason.trim()) {
      setError("Patient and reason are required.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const payload: WalkInCreatePayload = {
        patientName: patient.trim(),
        reason: reason.trim(),
        priority,
        contact: contact.trim() || undefined,
        notes: notes.trim() || undefined,
      };

      const issuedToken = await onCreate(payload);

      // send WS after API success
      createTokenWS();

      setToken(issuedToken);
      setPatient("");
      setReason("");
      setContact("");
      setNotes("");
      setPriority("STANDARD");
    } catch (err) {
      console.error(err);
      setError("Unable to issue token. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <label>
          <span>Patient</span>
          <input
            type="text"
            value={patient}
            onChange={(e) => setPatient(e.target.value)}
            placeholder="Full name"
            required
          />
        </label>

        <label>
          <span>Reason</span>
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Reason for visit"
            required
          />
        </label>

        <label>
          <span>Priority</span>
          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value as "STANDARD" | "URGENT")
            }
          >
            <option value="STANDARD">Standard</option>
            <option value="URGENT">Urgent</option>
          </select>
        </label>

        <label>
          <span>Contact</span>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Phone or email (optional)"
          />
        </label>
      </div>

      <label>
        <span>Notes</span>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          placeholder="Optional notes for clinician"
        />
      </label>

      {error && <p className="form-error">{error}</p>}
      {token && !error && (
        <p className="form-success">
          Token <strong>{token}</strong> issued.
        </p>
      )}

      <button type="submit" className="button button--primary" disabled={loading}>
        {loading ? "Issuing..." : "Issue walk-in token"}
      </button>
    </form>
  );
}

export default WalkInForm;
