import React from 'react';

/**
 * Server Rack Whiteboard Doodle Symbol
 */
export function ServerRackSymbol({ className = 'w-5 h-5 text-marker-blue' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="5" rx="2" />
      <rect x="3" y="10" width="18" height="5" rx="2" />
      <rect x="3" y="17" width="18" height="5" rx="2" />
      <circle cx="6" cy="5.5" r="1" fill="currentColor" />
      <circle cx="6" cy="12.5" r="1" fill="currentColor" />
      <circle cx="6" cy="19.5" r="1" fill="currentColor" />
      <line x1="14" y1="5.5" x2="19" y2="5.5" />
      <line x1="14" y1="12.5" x2="19" y2="12.5" />
      <line x1="14" y1="19.5" x2="19" y2="19.5" />
    </svg>
  );
}

/**
 * Whiteboard Microchip Doodle Symbol
 */
export function CircuitChipSymbol({ className = 'w-5 h-5 text-marker-blue' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="5" width="14" height="14" rx="2" fill="#eff6ff" />
      <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" fillOpacity="0.3" />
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
 * Whiteboard Marker Waveform Graphic
 */
export function OscilloscopeWave({
  className = 'w-24 h-6 text-marker-blue',
  mode = 'pulse',
}: {
  className?: string;
  mode?: 'sine' | 'pulse' | 'dense';
}) {
  const d =
    mode === 'pulse'
      ? 'M 0 12 Q 6 12 8 4 Q 11 20 14 12 Q 22 12 25 5 Q 28 19 32 12 Q 48 12 51 3 Q 55 21 58 12 L 80 12'
      : 'M 0 12 Q 10 3 20 12 T 40 12 T 60 12 T 80 12';

  return (
    <svg className={className} viewBox="0 0 80 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

/**
 * Animated Status LED / Marker Ping
 */
export function StatusLedPing({
  status = 'optimal',
  label,
}: {
  status?: 'optimal' | 'warning' | 'standby';
  label?: string;
}) {
  const colorMap = {
    optimal: 'bg-emerald-50 text-emerald-700 border-emerald-400',
    warning: 'bg-amber-50 text-amber-700 border-amber-400',
    standby: 'bg-blue-50 text-blue-700 border-blue-400',
  };

  const dotColor = {
    optimal: 'bg-emerald-600',
    warning: 'bg-amber-600',
    standby: 'bg-blue-600',
  }[status];

  return (
    <div className={`inline-flex items-center gap-1.5 font-mono text-[11px] px-2 py-0.5 rounded-full border shadow-sm ${colorMap[status]}`}>
      <span className="relative flex h-2 w-2">
        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotColor}`}></span>
        <span className={`relative inline-flex rounded-full h-2 w-2 ${dotColor}`}></span>
      </span>
      {label && <span className="uppercase tracking-wider font-bold">{label}</span>}
    </div>
  );
}

/**
 * Sketched Corner Accents
 */
export function ChassisCorners() {
  return (
    <>
      <span className="absolute top-1.5 left-1.5 text-[11px] font-hand font-bold text-slate-400 select-none pointer-events-none">⌜</span>
      <span className="absolute top-1.5 right-1.5 text-[11px] font-hand font-bold text-slate-400 select-none pointer-events-none">⌝</span>
      <span className="absolute bottom-1.5 left-1.5 text-[11px] font-hand font-bold text-slate-400 select-none pointer-events-none">⌞</span>
      <span className="absolute bottom-1.5 right-1.5 text-[11px] font-hand font-bold text-slate-400 select-none pointer-events-none">⌟</span>
    </>
  );
}
