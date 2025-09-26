import type { ReactNode } from 'react';
import clsx from 'clsx';

interface MetricTileProps {
  label: string;
  value: ReactNode;
  caption?: string;
  tone?: 'default' | 'success' | 'alert';
}

export function MetricTile({ label, value, caption, tone = 'default' }: MetricTileProps) {
  return (
    <div className={clsx('metric-tile', `metric-tile--${tone}`)}>
      <p className="metric-tile__label">{label}</p>
      <p className="metric-tile__value">{value}</p>
      {caption && <p className="metric-tile__caption">{caption}</p>}
    </div>
  );
}
