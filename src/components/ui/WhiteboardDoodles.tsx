import React from 'react';

/**
 * Hand-drawn wavy arrow pointing in direction
 */
export function DoodleArrow({
  className = 'w-6 h-6 text-marker-blue',
  direction = 'right',
}: {
  className?: string;
  direction?: 'right' | 'left' | 'down' | 'curve-right' | 'curve-down';
}) {
  if (direction === 'curve-right') {
    return (
      <svg className={className} viewBox="0 0 60 40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 5 32 Q 25 35 40 22 T 52 10" />
        <path d="M 42 7 L 54 9 L 52 20" />
      </svg>
    );
  }

  if (direction === 'curve-down') {
    return (
      <svg className={className} viewBox="0 0 40 60" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 12 5 Q 30 20 28 42 T 22 52" />
        <path d="M 14 44 L 21 54 L 32 48" />
      </svg>
    );
  }

  if (direction === 'down') {
    return (
      <svg className={className} viewBox="0 0 30 45" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 15 4 Q 13 22 15 38" />
        <path d="M 7 30 L 15 40 L 23 31" />
      </svg>
    );
  }

  // default right
  return (
    <svg className={className} viewBox="0 0 45 25" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 4 13 Q 20 11 36 12" />
      <path d="M 28 5 L 38 12 L 29 20" />
    </svg>
  );
}

/**
 * Hand-drawn marker scribble underline
 */
export function DoodleUnderline({ className = 'w-full h-3 text-marker-blue' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 12" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M 3 8 Q 50 2 100 8 T 197 6" />
    </svg>
  );
}

/**
 * Double-stroke hand-drawn underline for extra impact
 */
export function DoodleDoubleUnderline({ className = 'w-full h-4 text-marker-red' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 16" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M 4 5 Q 55 10 105 4 T 196 6" />
      <path d="M 10 12 Q 60 7 115 13 T 190 10" />
    </svg>
  );
}

/**
 * Hand-drawn checkmark with marker ink texture
 */
export function DoodleCheck({ className = 'w-5 h-5 text-marker-green' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 4 13 Q 7 15 9 18 Q 14 10 20 5" />
    </svg>
  );
}

/**
 * Hand-drawn 5-point star doodle
 */
export function DoodleStar({ className = 'w-5 h-5 text-amber-500' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 15 2 L 18 10 L 27 11 L 20 17 L 23 26 L 15 21 L 7 26 L 10 17 L 3 11 L 12 10 Z" />
    </svg>
  );
}

/**
 * Adhesive Masking Tape Strip with translucent paper texture
 */
export function MaskingTape({
  className = '',
  rotate = '-2deg',
}: {
  className?: string;
  rotate?: string;
}) {
  return (
    <div
      className={`absolute w-16 h-5 bg-amber-100/85 border border-amber-300/60 shadow-sm backdrop-blur-[1px] pointer-events-none select-none z-20 ${className}`}
      style={{
        transform: `rotate(${rotate})`,
        clipPath: 'polygon(0% 15%, 3% 0%, 97% 5%, 100% 20%, 96% 85%, 100% 100%, 3% 95%, 0% 80%)',
      }}
    />
  );
}

/**
 * Pushpin doodle for pinning sticky notes
 */
export function PushpinDoodle({
  color = '#dc2626',
  className = 'w-5 h-5',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="7" rx="5" ry="3" fill={color} />
      <path d="M 12 10 L 12 21" stroke="#475569" strokeWidth="2" />
      <circle cx="12" cy="6" r="1.5" fill="#ffffff" />
    </svg>
  );
}

/**
 * Physical Dry-Erase Marker Pen (for the whiteboard accessory tray)
 */
export function DryEraseMarker({
  color = 'black',
  className = 'w-24 h-6',
}: {
  color?: 'black' | 'blue' | 'red' | 'green' | 'purple';
  className?: string;
}) {
  const colorMap = {
    black: { hex: '#18181b', label: 'BLACK' },
    blue: { hex: '#1d4ed8', label: 'BLUE' },
    red: { hex: '#dc2626', label: 'RED' },
    green: { hex: '#15803d', label: 'GREEN' },
    purple: { hex: '#7c3aed', label: 'PURPLE' },
  };

  const selected = colorMap[color];

  return (
    <div
      className={`relative inline-flex items-center group cursor-pointer transition-transform hover:-translate-y-1 ${className}`}
      title={`Dry-Erase Marker: ${selected.label}`}
    >
      <svg viewBox="0 0 140 28" className="w-full h-full filter drop-shadow-md">
        {/* Pen Body (White barrel) */}
        <rect x="25" y="4" width="85" height="20" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        
        {/* Brand label on barrel */}
        <rect x="35" y="8" width="45" height="12" rx="2" fill="#f1f5f9" />
        <text x="57" y="17" fontSize="7" fontWeight="bold" fontFamily="monospace" fill="#334155" textAnchor="middle">
          EXPO 2
        </text>

        {/* Color stripe on body */}
        <rect x="85" y="4" width="15" height="20" fill={selected.hex} />

        {/* Chisel Tip */}
        <polygon points="5,14 18,7 18,21" fill={selected.hex} stroke="#18181b" strokeWidth="0.8" />
        <rect x="18" y="6" width="7" height="16" rx="1" fill="#334155" />

        {/* Pen Cap (Snapped onto back) */}
        <rect x="108" y="3" width="26" height="22" rx="3" fill={selected.hex} stroke="#0f172a" strokeWidth="1" />
        {/* Pocket Clip */}
        <rect x="112" y="1" width="16" height="3" rx="1" fill="#334155" />
      </svg>
    </div>
  );
}

/**
 * Whiteboard Felt Eraser
 */
export function WhiteboardEraser({ className = 'w-24 h-10' }: { className?: string }) {
  return (
    <div
      className={`relative inline-flex items-center group cursor-pointer transition-transform hover:-translate-y-1 ${className}`}
      title="Felt Whiteboard Eraser"
    >
      <svg viewBox="0 0 120 40" className="w-full h-full filter drop-shadow-md">
        {/* Top Plastic Handle (Blue casing with ribbed grip) */}
        <path d="M 8 6 Q 60 2 112 6 L 114 24 L 6 24 Z" fill="#2563eb" stroke="#1d4ed8" strokeWidth="1.5" />
        {/* Grip indents */}
        <line x1="30" y1="10" x2="30" y2="20" stroke="#1d4ed8" strokeWidth="2" strokeLinecap="round" />
        <line x1="45" y1="9" x2="45" y2="21" stroke="#1d4ed8" strokeWidth="2" strokeLinecap="round" />
        <line x1="60" y1="8" x2="60" y2="22" stroke="#1d4ed8" strokeWidth="2" strokeLinecap="round" />
        <line x1="75" y1="9" x2="75" y2="21" stroke="#1d4ed8" strokeWidth="2" strokeLinecap="round" />
        <line x1="90" y1="10" x2="90" y2="20" stroke="#1d4ed8" strokeWidth="2" strokeLinecap="round" />

        {/* Middle foam layer */}
        <rect x="6" y="24" width="108" height="5" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />

        {/* Bottom Black Felt Layer */}
        <rect x="5" y="29" width="110" height="8" rx="2" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />
        {/* Faint white dry-erase dust marks */}
        <line x1="15" y1="33" x2="35" y2="33" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 2" opacity="0.6" />
        <line x1="55" y1="34" x2="85" y2="34" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 3" opacity="0.6" />
      </svg>
    </div>
  );
}
