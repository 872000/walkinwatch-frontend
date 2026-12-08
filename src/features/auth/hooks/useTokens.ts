// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import axios from "axios";

// const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

// export function useTokens() {
//   const qc = useQueryClient();

//   const tokensQuery = useQuery({
//     queryKey: ["tokens"],
//     queryFn: async () => {
//       try {
//         const res = await axios.get(`${API}/tokens`);
//         return res.data;
//       } catch (err) {
//         console.warn("Backend unavailable – using demo data");
//         return [
//           {
//             id: "1",
//             tokenNumber: "QMP-001",
//             patientName: "Demo Patient",
//             status: "WAITING",
//             createdAt: new Date().toISOString(),
//           },
//         ];
//       }
//     },
//   });

//   const issueToken = useMutation({
//     mutationFn: async (payload: { patientName: string }) => {
//       try {
//         const res = await axios.post(`${API}/tokens`, payload);
//         return res.data;
//       } catch {
//         console.warn("Simulated token issue");
//         return {
//           id: "demo-2",
//           tokenNumber: "QMP-002",
//           patientName: payload.patientName,
//           status: "WAITING",
//         };
//       }
//     },
//     onSuccess: () => qc.invalidateQueries({ queryKey: ["tokens"] }), // ✅ fixed for v5
//   });

//   return { tokensQuery, issueToken };
// }
