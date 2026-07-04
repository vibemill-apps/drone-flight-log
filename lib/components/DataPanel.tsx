import React from 'react';

interface DataPanelProps {
  label: string;
  children: React.ReactNode;
}

export default function DataPanel({ label, children }: DataPanelProps) {
  return (
    <span className="inline-flex items-baseline gap-1.5 px-2.5 py-1 rounded bg-amber-50 border border-amber-200 text-sm font-mono text-amber-900 mx-1" title={label}>
      <span className="font-semibold text-amber-700">{label}:</span>
      {children}
    </span>
  );
}
