import React from 'react';

/**
 * Server Rack Whiteboard Doodle Symbol
 */
export function ServerRackSymbol({ className = 'w-5 h-5 text-marker-blue' }: { className?: string }) {
  return (
    <svg className={`icon-sketch ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {/* 3 Sketched Server Trays */}
      <path d="M 3.5 4 C 8.5 3.5 15.5 3.8 20.5 4.2 C 20.8 6 20.5 7.8 20.2 9 C 15.2 9.5 8.2 9.2 3.8 8.8 C 3.4 7.2 3.3 5.5 3.5 4 Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M 3.5 10.5 C 8.5 10 15.5 10.3 20.5 10.7 C 20.8 12.5 20.5 14.3 20.2 15.5 C 15.2 16 8.2 15.7 3.8 15.3 C 3.4 13.7 3.3 12 3.5 10.5 Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M 3.5 17 C 8.5 16.5 15.5 16.8 20.5 17.2 C 20.8 19 20.5 20.8 20.2 22 C 15.2 22.5 8.2 22.2 3.8 21.8 C 3.4 20.2 3.3 18.5 3.5 17 Z" fill="currentColor" fillOpacity="0.12" />
      {/* Status LEDs */}
      <circle cx="6.5" cy="6.5" r="1" fill="currentColor" />
      <circle cx="6.5" cy="13" r="1" fill="currentColor" />
      <circle cx="6.5" cy="19.5" r="1" fill="currentColor" />
      {/* Drive slots */}
      <path d="M 13 6.5 L 18.5 6.5 M 13 13 L 18.5 13 M 13 19.5 L 18.5 19.5" strokeWidth="1.6" />
    </svg>
  );
}

/**
 * Whiteboard Microchip Doodle Symbol
 */
export function CircuitChipSymbol({ className = 'w-5 h-5 text-marker-blue' }: { className?: string }) {
  return (
    <svg className={`icon-sketch ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {/* Outer Chip Body with marker fill */}
      <path d="M 5.5 4.8 C 10 4.2 14.5 4.5 19 5 C 19.4 9.5 19.2 14.2 18.8 19 C 14.2 19.4 9.8 19.2 5 18.6 C 4.6 14 4.8 9.5 5.5 4.8 Z" fill="#EFF6FF" />
      {/* Silicon Core */}
      <path d="M 9.5 8.8 C 11.5 8.5 13.5 8.8 15 9 C 15.2 11 15 13 14.8 15 C 12.8 15.3 11 15 9.2 14.8 C 9 13 9.2 11 9.5 8.8 Z" fill="currentColor" fillOpacity="0.25" />
      {/* Left Pin Leads */}
      <path d="M 1.8 8.2 L 5.2 8.2 M 1.8 12 L 5 12 M 1.8 15.8 L 5.2 15.8" />
      {/* Right Pin Leads */}
      <path d="M 19 8.2 L 22.4 8.2 M 19 12 L 22.2 12 M 18.8 15.8 L 22.2 15.8" />
      {/* Top Pin Leads */}
      <path d="M 8.2 1.8 L 8.2 4.8 M 12 1.8 L 12 4.8 M 15.8 1.8 L 15.8 5" />
      {/* Bottom Pin Leads */}
      <path d="M 8.2 19 L 8.2 22.2 M 12 19 L 12 22.2 M 15.8 19 L 15.8 22.2" />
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
