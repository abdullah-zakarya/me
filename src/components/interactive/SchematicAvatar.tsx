import React, { useState, useRef, useEffect } from 'react';
import { Cpu, ShieldCheck } from 'lucide-react';
import { OscilloscopeWave } from '../ui/CircuitSymbols';

export default function SchematicAvatar() {
  const [mousePos, setMousePos] = useState({ x: 190, y: 190 });
  const [isHovered, setIsHovered] = useState(false);
  const [busPulsing, setBusPulsing] = useState(false);
  const [pulseOrigin, setPulseOrigin] = useState<string>('SYS');
  const containerRef = useRef<HTMLDivElement>(null);

  // Listen to global bus pulse events from skills, architecture nodes, or simulators
  useEffect(() => {
    const handleBusPulse = (e: Event) => {
      const customEvent = e as CustomEvent<{ skillId?: string; source?: string }>;
      setPulseOrigin(customEvent.detail?.skillId || customEvent.detail?.source || 'BUS');
      setBusPulsing(true);
      const timer = setTimeout(() => setBusPulsing(false), 1400);
      return () => clearTimeout(timer);
    };

    window.addEventListener('bus:pulse', handleBusPulse);
    return () => window.removeEventListener('bus:pulse', handleBusPulse);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  const toHex = (num: number) => num.toString(16).toUpperCase().padStart(3, '0');
  const regHex = `0x${((mousePos.x * 31 + mousePos.y * 17) % 0xffff).toString(16).toUpperCase().padStart(4, '0')}`;

  return (
    <div className="relative flex flex-col items-center select-none group/avatar">
      {/* Outer Extended Motherboard Bus Lines: Leaving avatar into terminal & edge conduits */}
      <svg
        className="hidden lg:block absolute -inset-16 w-[calc(100%+128px)] h-[calc(100%+128px)] pointer-events-none z-0 overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="avatar-bus-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f2fe" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Conduit from Left Glasses towards Terminal Probe */}
        <path
          d="M 120 180 L 10 180 L -40 260 L -40 460"
          fill="none"
          stroke={busPulsing ? '#00f2fe' : 'rgba(0, 242, 254, 0.35)'}
          strokeWidth={busPulsing ? '2.5' : '1.5'}
          className={busPulsing ? 'bus-trace-active' : ''}
          strokeDasharray="6 8"
        />

        {/* Conduit from Collar downward into Main Grid Bus */}
        <path
          d="M 220 380 L 220 460 L 120 520 L -60 520"
          fill="none"
          stroke={busPulsing ? '#38bdf8' : 'rgba(56, 189, 248, 0.35)'}
          strokeWidth={busPulsing ? '2.5' : '1.5'}
          className={busPulsing ? 'bus-trace-active' : ''}
          strokeDasharray="6 8"
        />

        {/* Conduit from Right Shoulder to Viewport Edge */}
        <path
          d="M 380 240 L 460 240 L 520 300 L 520 480"
          fill="none"
          stroke={busPulsing ? '#22c55e' : 'rgba(34, 197, 94, 0.3)'}
          strokeWidth={busPulsing ? '2' : '1.2'}
          className={busPulsing ? 'bus-trace-active' : ''}
          strokeDasharray="4 6"
        />

        {/* Terminal Ingress Pins */}
        <circle cx="10" cy="180" r="3" fill="#00f2fe" />
        <circle cx="460" cy="240" r="3" fill="#22c55e" />
        <circle cx="220" cy="460" r="3" fill="#38bdf8" />
      </svg>

      {/* Outer Ambient Glow Effect */}
      <div
        className={`absolute -inset-2 bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-cyan-400/20 rounded-xl blur-xl transition-opacity duration-500 ${
          busPulsing ? 'opacity-100 scale-105' : 'opacity-75 group-hover/avatar:opacity-100'
        }`}
      ></div>

      {/* Primary Cyber Chassis Frame */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative w-80 h-96 sm:w-96 sm:h-[430px] rounded-xl overflow-hidden bg-[#06090e] cursor-crosshair transition-all duration-300 ${
          busPulsing
            ? 'border-2 border-cyan-300 shadow-[0_0_50px_rgba(0,242,254,0.45)]'
            : 'border border-cyan-500/40 shadow-[0_0_35px_rgba(0,242,254,0.18)] group-hover/avatar:border-cyan-400'
        }`}
      >
        {/* Background Cyber Grid */}
        <div className="absolute inset-0 bg-cyber-grid-dense opacity-40 pointer-events-none z-10"></div>

        {/* Top Status Header */}
        <div className="absolute top-2.5 left-2.5 right-2.5 z-30 flex items-center justify-between font-mono text-[9px] pointer-events-none">
          <div className="text-cyan-300 bg-chassis-950/90 px-2 py-0.5 border border-cyan-500/40 rounded flex items-center gap-1.5 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
            <span>NODE://0_ROOT_COMPUTE</span>
          </div>

          <div className="flex items-center gap-1 font-mono text-[9px] text-emerald-400 bg-chassis-950/90 px-2 py-0.5 border border-emerald-500/40 rounded shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>{busPulsing ? `SIGNAL: ${pulseOrigin}` : 'LINK: OPTIMAL'}</span>
          </div>
        </div>

        {/* Left Telemetry HUD Sidebar */}
        <div className="absolute left-2 top-14 z-30 flex flex-col gap-2 font-mono text-[8px] text-slate-400 pointer-events-none max-w-[90px]">
          <div className="space-y-0.5 bg-chassis-950/80 p-1.5 rounded border border-slate-800/80">
            <div className="text-[7.5px] text-slate-500">TELEMETRY</div>
            <div className="flex items-center gap-1 text-emerald-400 font-bold">
              <span className="w-1 h-1 rounded-full bg-emerald-400"></span>
              <span>99.8%</span>
            </div>
            <div className="text-[7px] text-slate-500">INTEGRITY</div>
          </div>

          <div className="space-y-0.5 bg-chassis-950/80 p-1.5 rounded border border-slate-800/80">
            <div className="text-[7.5px] text-slate-500">DATA FLOW</div>
            <div className="text-cyan-400 font-bold">1.2 GBPS</div>
            <OscilloscopeWave className="w-16 h-3 text-cyan-400/70" mode="dense" />
          </div>

          <div className="space-y-0.5 bg-chassis-950/80 p-1.5 rounded border border-slate-800/80">
            <div className="text-[7.5px] text-slate-500">DATA BUS</div>
            <div className="text-slate-300 font-semibold">AMQP_0_9_1</div>
          </div>
        </div>

        {/* Base Layer: High-Resolution Cyber Schematic Avatar Image */}
        <img
          src="/me-cyber-schematic.jpg"
          alt="Abdullah Ahmed Ali - Cybernetic Systems Engineer"
          className={`absolute inset-0 w-full h-full object-cover object-center contrast-110 brightness-100 transition-all duration-500 ${
            busPulsing ? 'scale-105 filter drop-shadow-[0_0_15px_rgba(0,242,254,0.6)]' : 'group-hover/avatar:scale-105'
          }`}
        />

        {/* Neon Circuit SVG Overlay Highlights */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" xmlns="http://www.w3.org/2000/svg">
          {/* Pulsing Circuit Bus Traces */}
          <path
            d="M 120 180 L 40 180 L 20 220 L 20 340"
            fill="none"
            stroke="#00f2fe"
            strokeWidth="1.5"
            className="bus-trace-active opacity-80"
          />
          <path
            d="M 280 180 L 340 180 L 360 240 L 360 360"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.5"
            className="bus-trace-active opacity-80"
          />
          {/* Collar circuit routing */}
          <path
            d="M 195 280 L 195 350 L 240 380"
            fill="none"
            stroke="#22c55e"
            strokeWidth="1.5"
            className={busPulsing ? 'bus-trace-active' : 'opacity-60'}
          />
          <circle cx="120" cy="180" r="3" fill="#00f2fe" className="animate-ping" />
          <circle cx="280" cy="180" r="3" fill="#38bdf8" />
          <circle cx="195" cy="280" r="3" fill="#22c55e" />
        </svg>

        {/* Dynamic Interactive Cursor HUD Reticle in Hex / Register Format */}
        {isHovered && (
          <div
            className="absolute pointer-events-none border border-cyan-400 rounded-full z-40 transition-transform duration-75 ease-out shadow-[0_0_15px_rgba(0,242,254,0.6)]"
            style={{
              width: '64px',
              height: '64px',
              left: `${mousePos.x - 32}px`,
              top: `${mousePos.y - 32}px`,
            }}
          >
            {/* Center Target Dot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
            {/* Hex / Register Coordinate Labels */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 font-mono text-[8px] text-cyan-200 tracking-tighter bg-chassis-950/95 px-1.5 py-0.5 rounded border border-cyan-500/40 whitespace-nowrap shadow flex items-center gap-1">
              <span>LOC: [0x{toHex(mousePos.x)}, 0x{toHex(mousePos.y)}]</span>
              <span className="text-emerald-400">REG: {regHex}</span>
            </div>
            {/* Crosshair Notches */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-1.5 bg-cyan-400"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-1.5 bg-cyan-400"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-px bg-cyan-400"></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-px bg-cyan-400"></div>
          </div>
        )}

        {/* Bottom Hardware Diagnostics Overlay */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-chassis-950 via-chassis-950/90 to-transparent p-3 z-30 flex items-center justify-between font-mono text-[9px] text-slate-300 border-t border-cyan-500/30">
          <div className="flex items-center gap-2">
            <span className="text-cyan-400 font-bold">DATA BUS</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">NODE CONNECTORS: 64/64</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>0.12ms LATENCY</span>
          </div>
        </div>
      </div>

      {/* Auxiliary Node Badges */}
      <div className="mt-3.5 flex flex-wrap items-center justify-center gap-3 font-mono text-xs text-slate-400">
        <span className="flex items-center gap-1.5 bg-chassis-950/80 px-2.5 py-1 rounded border border-slate-800">
          <Cpu className="w-3.5 h-3.5 text-cyan-400" />
          <span>CAS_VERIFIED</span>
        </span>
        <span className="text-slate-700 hidden sm:inline">|</span>
        <span className="flex items-center gap-1.5 bg-chassis-950/80 px-2.5 py-1 rounded border border-slate-800">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>OUTBOX_RELIABLE</span>
        </span>
      </div>
    </div>
  );
}
