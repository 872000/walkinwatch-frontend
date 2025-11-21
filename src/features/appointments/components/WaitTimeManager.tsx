// import { useEffect, useRef, useState } from 'react';
// import { formatDistanceToNow } from 'date-fns';

// import type { WaitTimeSnapshot } from '../../../lib/operationsStore';

// interface WaitTimeManagerProps {
//   waitTime: WaitTimeSnapshot | null;
//   onSave: (minutes: number) => Promise<void>;
//   onRecalc?: () => Promise<number>;    
// }

// export function WaitTimeManager({ waitTime, onSave }: WaitTimeManagerProps) {
//   const [minutes, setMinutes] = useState<number>(waitTime?.averageMinutes ?? 0);
//   const [saved, setSaved] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [saving, setSaving] = useState(false);
//   const timeoutRef = useRef<number | null>(null);

//   useEffect(() => {
//     if (typeof waitTime?.averageMinutes === 'number') {
//       setMinutes(waitTime.averageMinutes);
//     }
//   }, [waitTime?.averageMinutes]);

//   useEffect(() => () => {
//     if (timeoutRef.current) {
//       window.clearTimeout(timeoutRef.current);
//     }
//   }, []);

//   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
//       const handleRecalc = async () => {
//     if (!onRecalc) return;
//     setError(null);
//     setSaving(true);
//     try {
//       const avg = await onRecalc();
//       setMinutes(avg);
//       setSaved(true);
//       if (timeoutRef.current) {
//         window.clearTimeout(timeoutRef.current);
//       }
//       timeoutRef.current = window.setTimeout(() => {
//         setSaved(false);
//         timeoutRef.current = null;
//       }, 2000);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'Unable to recalculate wait time');
//     } finally {
//       setSaving(false);
//     }
//   };

//     event.preventDefault();
//     setError(null);
//     setSaving(true);
//     try {
//       await onSave(minutes);
//       setSaved(true);
//       if (timeoutRef.current) {
//         window.clearTimeout(timeoutRef.current);
//       }
//       timeoutRef.current = window.setTimeout(() => {
//         setSaved(false);
//         timeoutRef.current = null;
//       }, 2000);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'Unable to update wait time');
//     } finally {
//       setSaving(false);
//     }
//   };

//   const lastUpdatedLabel = waitTime?.updatedAt
//     ? formatDistanceToNow(new Date(waitTime.updatedAt), { addSuffix: true })
//     : 'never';

//   return (
//     <form className="form-inline" onSubmit={handleSubmit} aria-label="Update wait time estimate">
//       <label className="form-field form-field--inline">
//         <span>Average wait (minutes)</span>
//         <input
//           type="number"
//           min={0}
//           max={240}
//           value={minutes}
//           onChange={(event) => setMinutes(Number(event.target.value))}
//         />
//         <WaitTimeManager
//   waitTime={waitTime}
//   onSave={saveWaitTime}
//   onRecalc={recalcWaitTime}
// />

//       </label>
//       <button type="submit" className="button button--secondary" disabled={saving}>
//         {saving ? 'Saving…' : 'Save estimate'}
//       </button>
//       <div className="form-hint" role="status">
//               <button type="submit" className="button button--secondary" disabled={saving}>
//         {saving ? 'Saving…' : 'Save estimate'}
//       </button>

//       {onRecalc && (
//         <button
//           type="button"
//           className="button button--ghost"
//           disabled={saving}
//           onClick={handleRecalc}
//         >
//           {saving ? 'Working…' : 'Recalculate'}
//         </button>
//       )}

//         Updated {lastUpdatedLabel}
//         {saved ? ' • Saved' : ''}
//       </div>
//       {error && (
//         <p className="form-error" role="alert">
//           {error}
//         </p>
//       )}
//     </form>
//   );
// }


//Version #2:


// src/features/appointments/components/WaitTimeManager.tsx

import { useEffect, useRef, useState } from 'react';
import { formatDistanceToNow } from 'date-fns';

import type { WaitTimeSnapshot } from '../../../lib/operationsStore';

interface WaitTimeManagerProps {
  waitTime: WaitTimeSnapshot | null;
  onSave: (minutes: number) => Promise<void>;
  onRecalc?: () => Promise<number>;
}

export function WaitTimeManager({ waitTime, onSave, onRecalc }: WaitTimeManagerProps) {
  const [minutes, setMinutes] = useState<number>(waitTime?.averageMinutes ?? 0);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof waitTime?.averageMinutes === 'number') {
      setMinutes(waitTime.averageMinutes);
    }
  }, [waitTime?.averageMinutes]);

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    },
    [],
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await onSave(minutes);
      setSaved(true);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setSaved(false);
        timeoutRef.current = null;
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update wait time');
    } finally {
      setSaving(false);
    }
  };

  const handleRecalc = async () => {
    if (!onRecalc) return;
    setError(null);
    setSaving(true);
    try {
      const avg = await onRecalc();
      setMinutes(avg);
      setSaved(true);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setSaved(false);
        timeoutRef.current = null;
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to recalculate wait time');
    } finally {
      setSaving(false);
    }
  };

  const lastUpdatedLabel = waitTime?.updatedAt
    ? formatDistanceToNow(new Date(waitTime.updatedAt), { addSuffix: true })
    : 'never';

  return (
    <form className="form-inline" onSubmit={handleSubmit} aria-label="Update wait time estimate">
      <label className="form-field form-field--inline">
        <span>Average wait (minutes)</span>
        <input
          type="number"
          min={0}
          max={240}
          value={minutes}
          onChange={(event) => setMinutes(Number(event.target.value))}
        />
      </label>

      <button type="submit" className="button button--secondary" disabled={saving}>
        {saving ? 'Saving…' : 'Save estimate'}
      </button>

      {onRecalc && (
        <button
          type="button"
          className="button button--ghost"
          disabled={saving}
          onClick={handleRecalc}
        >
          {saving ? 'Working…' : 'Recalculate'}
        </button>
      )}

      <div className="form-hint" role="status">
        Updated {lastUpdatedLabel}
        {saved ? ' • Saved' : ''}
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
