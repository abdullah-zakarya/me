import React from 'react';

/**
 * Server Rack Schematic Symbol matching reference photo
 */
export function ServerRackSymbol({ className = 'w-5 h-5 text-cyan-400' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="5" rx="1" />
      <rect x="3" y="10" width="18" height="5" rx="1" />
      <rect x="3" y="17" width="18" height="5" rx="1" />
      <circle cx="6" cy="5.5" r="0.75" fill="currentColor" />
      <circle cx="6" cy="12.5" r="0.75" fill="currentColor" />
      <circle cx="6" cy="19.5" r="0.75" fill="currentColor" />
      <line x1="16" y1="5.5" x2="19" y2="5.5" />
      <line x1="16" y1="12.5" x2="19" y2="12.5" />
      <line x1="16" y1="19.5" x2="19" y2="19.5" />
    </svg>
  );
}

/**
 * Circuit Microchip Schematic Symbol
 */
export function CircuitChipSymbol({ className = 'w-5 h-5 text-cyan-400' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="5" y="5" width="14" height="14" rx="2" />
      <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" fillOpacity="0.2" />
      <line x1="2" y1="8" x2="5" y2="8" />
      <line x1="2" y1="12" x2="5" y2="12" />
      <line x1="2" y1="16" x2="5" y2="16" />
      <line x1="19" y1="8" x2="22" y2="8" />
      <line x1="19" y1="12" x2="22" y2="12" />
      <line x1="19" y1="16" x2="22" y2="16" />
      <line x1="8" y1="2" x2="8" y2="5" />
      <line x1="12" y1="2" x2="12" y2="5" />
      <line x1="16" y1="2" x2="16" y2="5" />
      <line x1="8" y1="19" x2="8" y2="22" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="16" y1="19" x2="16" y2="22" />
    </svg>
  );
}

/**
 * Oscilloscope Waveform Graphic
 */
export function OscilloscopeWave({
  className = 'w-24 h-6 text-cyan-400',
  mode = 'pulse',
}: {
  className?: string;
  mode?: 'sine' | 'pulse' | 'dense';
}) {
  const d =
    mode === 'pulse'
      ? 'M 0 12 L 6 12 L 9 3 L 13 21 L 16 12 L 24 12 L 27 6 L 30 18 L 33 12 L 48 12 L 52 2 L 56 22 L 60 12 L 80 12'
      : 'M 0 12 Q 10 2 20 12 T 40 12 T 60 12 T 80 12';

  return (
    <svg className={className} viewBox="0 0 80 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Animated Status LED Ping
 */
export function StatusLedPing({
  status = 'optimal',
  label,
}: {
  status?: 'optimal' | 'warning' | 'standby';
  label?: string;
}) {
  const colorMap = {
    optimal: 'bg-emerald-400 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-400 text-amber-400 border-amber-500/30',
    standby: 'bg-cyan-400 text-cyan-400 border-cyan-500/30',
  };

  const dotColor = {
    optimal: 'bg-emerald-400',
    warning: 'bg-amber-400',
    standby: 'bg-cyan-400',
  }[status];

  return (
    <div className={`inline-flex items-center gap-1.5 font-mono text-[10px] px-2 py-0.5 rounded border bg-chassis-950/80 ${colorMap[status]}`}>
      <span className="relative flex h-2 w-2">
        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotColor}`}></span>
        <span className={`relative inline-flex rounded-full h-2 w-2 ${dotColor}`}></span>
      </span>
      {label && <span className="uppercase tracking-wider font-semibold">{label}</span>}
    </div>
  );
}

/**
 * Mechanical Chassis Corner Accents
 */
export function ChassisCorners() {
  return (
    <>
      <span className="absolute top-1.5 left-1.5 text-[9px] font-mono text-slate-600 select-none pointer-events-none">[+]</span>
      <span className="absolute top-1.5 right-1.5 text-[9px] font-mono text-slate-600 select-none pointer-events-none">[+]</span>
      <span className="absolute bottom-1.5 left-1.5 text-[9px] font-mono text-slate-600 select-none pointer-events-none">[+]</span>
      <span className="absolute bottom-1.5 right-1.5 text-[9px] font-mono text-slate-600 select-none pointer-events-none">[+]</span>
    </>
  );
}
