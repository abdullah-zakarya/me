import React, { useState, useEffect, useRef } from 'react';
import {
  Users,
  Globe,
  Layers,
  Database,
  Cpu,
  ShieldCheck,
  Radio,
  Bot,
  Activity,
  Zap,
  Shield,
  Workflow,
  RefreshCw,
  Share2,
  Play,
  Square,
  ChevronRight,
  ChevronLeft,
  Server,
} from 'lucide-react';
import { projectBlueprints, type ProjectArchitectureBlueprint } from '../../data/projectBlueprints';
import { playClickSound, playPacketSound } from '../../lib/audioSystem';

interface Props {
  projectId: string;
}

const iconRegistry: Record<string, React.ElementType> = {
  Users,
  Globe,
  Layers,
  Database,
  Cpu,
  ShieldCheck,
  Radio,
  Bot,
  Activity,
  Zap,
  Shield,
  Workflow,
  RefreshCw,
  Share2,
  Server,
};

// Node latency hops mapped to sequential stages for realistic packet tracing
const stageLatencies: Record<number, Record<string, string>> = {
  0: { client: '0.0ms', gateway: '+2.1ms' },
  1: { gateway: '+2.1ms', outbox: '+4.8ms', tenantDb: '+5.2ms' },
  2: { outbox: '+4.8ms', worker: '+8.4ms' },
  3: { worker: '+8.4ms', vault: '+12.6ms' },
};

export default function ArchitectureExplorer({ projectId }: Props) {
  const blueprint: ProjectArchitectureBlueprint | undefined = projectBlueprints[projectId];

  if (!blueprint) {
    return (
      <div className="p-4 rounded border border-slate-800 bg-slate-950 font-mono text-xs text-slate-500">
        NO_BLUEPRINT_LOADED // {projectId}
      </div>
    );
  }

  const [activeStep, setActiveStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentStage = blueprint.stages[activeStep] || blueprint.stages[0];

  // Auto-play simulation logic with sound feedback
  useEffect(() => {
    if (isSimulating) {
      timerRef.current = setInterval(() => {
        setActiveStep((prev) => {
          const next = prev >= blueprint.stages.length - 1 ? 0 : prev + 1;
          playPacketSound();
          return next;
        });
      }, 2400);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isSimulating, blueprint.stages.length]);

  const toggleSimulation = () => {
    playClickSound();
    setIsSimulating((prev) => !prev);
  };

  const handleStepClick = (idx: number) => {
    setActiveStep(idx);
    setIsSimulating(false);
    playClickSound();
    playPacketSound();
  };

  // Node position helpers for SVG coordinate system (viewBox: 0 0 900 380)
  const getNodeCoords = (nodeId: string) => {
    const node = blueprint.nodes.find((n) => n.id === nodeId);
    if (!node) return { x: 0, y: 0 };
    return {
      x: (node.x / 100) * 860 + 20,
      y: (node.y / 100) * 340 + 20,
    };
  };

  return (
    <div className="relative rounded-lg border border-slate-800 bg-chassis-950/95 overflow-hidden font-mono shadow-2xl select-none group/explorer">
      {/* Top Header & Telemetry Control Ribbon */}
      <div className="px-4 py-3 bg-chassis-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          <span className="text-cyan-400 font-bold tracking-tight">SYS_TOPOLOGY::BLUEPRINT</span>
          <span className="text-slate-600 hidden sm:inline">//</span>
          <span className="text-slate-400 hidden sm:inline text-[11px] truncate max-w-xs">{blueprint.title}</span>
        </div>

        {/* Stage Step Tabs & Trace Simulation Action */}
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center bg-chassis-950 rounded border border-slate-800 p-0.5">
            {blueprint.stages.map((stage, idx) => (
              <button
                key={stage.stepNumber}
                onClick={() => handleStepClick(idx)}
                className={`px-2.5 py-1 text-[10px] font-bold rounded transition-all duration-200 ${
                  activeStep === idx
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_8px_rgba(0,242,254,0.3)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                0{stage.stepNumber}
              </button>
            ))}
          </div>

          <button
            onClick={toggleSimulation}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-bold transition-all duration-200 border cursor-pointer ${
              isSimulating
                ? 'bg-amber-500/10 text-amber-300 border-amber-500/40 shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                : 'bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
            }`}
          >
            {isSimulating ? (
              <>
                <Square className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span>HALT TRACE</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-cyan-400 fill-cyan-400" />
                <span>TRACE REQUEST</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Interactive Vector SVG Schematic Canvas with Dynamic Packet Bursts */}
      <div className="relative w-full overflow-x-auto bg-cyber-grid bg-[#06090e]">
        <svg
          viewBox="0 0 900 380"
          className="w-full min-w-[700px] h-auto block select-none pointer-events-auto"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Cyan Glow Filter */}
            <filter id={`glow-${projectId}`} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Linear Gradient for Active Buses */}
            <linearGradient id={`grad-bus-${projectId}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00f2fe" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            {/* Radial Gradient for Luminescent Packet */}
            <radialGradient id={`packet-glow-${projectId}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="40%" stopColor="#00f2fe" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#00f2fe" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Grid Decorative Hairline Crosses */}
          <g stroke="#161f30" strokeWidth="0.75" opacity="0.6">
            <line x1="150" y1="20" x2="150" y2="360" strokeDasharray="3 6" />
            <line x1="450" y1="20" x2="450" y2="360" strokeDasharray="3 6" />
            <line x1="750" y1="20" x2="750" y2="360" strokeDasharray="3 6" />
            <line x1="20" y1="190" x2="880" y2="190" strokeDasharray="3 6" />
          </g>

          {/* Render Circuit Buses & Active Animated Packet Bursts */}
          {blueprint.buses.map((bus) => {
            const from = getNodeCoords(bus.fromNodeId);
            const to = getNodeCoords(bus.toNodeId);
            const isActive = currentStage.activeBusIds.includes(bus.id);

            // 45-degree angle PCB routing calculation
            const midX = (from.x + to.x) / 2;
            const pathD = `M ${from.x} ${from.y} L ${midX} ${from.y} L ${midX} ${to.y} L ${to.x} ${to.y}`;

            return (
              <g key={bus.id} className="transition-all duration-300">
                {/* Background Inactive Bus Conduit */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isActive ? 'rgba(0, 242, 254, 0.25)' : '#1e293b'}
                  strokeWidth={isActive ? '4' : '2'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Active Bus Glowing Flow Vector */}
                {isActive && (
                  <path
                    d={pathD}
                    fill="none"
                    stroke={`url(#grad-bus-${projectId})`}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="bus-trace-active"
                    filter={`url(#glow-${projectId})`}
                  />
                )}

                {/* Animated Luminescent Packet Burst Traveling Along the Active Bus */}
                {isActive && (
                  <g>
                    {/* Glowing Packet Burst Head */}
                    <circle r="6" fill={`url(#packet-glow-${projectId})`} filter={`url(#glow-${projectId})`}>
                      <animateMotion dur="1.4s" repeatCount="indefinite" path={pathD} />
                    </circle>
                    <circle r="2.5" fill="#ffffff">
                      <animateMotion dur="1.4s" repeatCount="indefinite" path={pathD} />
                    </circle>
                  </g>
                )}

                {/* Protocol Annotation Pill on Conduit Center */}
                {bus.protocol && (
                  <g transform={`translate(${midX}, ${(from.y + to.y) / 2})`}>
                    <rect
                      x="-38"
                      y="-9"
                      width="76"
                      height="18"
                      rx="3"
                      fill="#06090e"
                      stroke={isActive ? '#00f2fe' : '#334155'}
                      strokeWidth="1"
                      opacity={isActive ? 1 : 0.75}
                    />
                    <text
                      x="0"
                      y="3.5"
                      textAnchor="middle"
                      fill={isActive ? '#38bdf8' : '#94a3b8'}
                      fontSize="8.5"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {bus.protocol}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Render Architecture Nodes with Latency Badges */}
          {blueprint.nodes.map((node) => {
            const coords = getNodeCoords(node.id);
            const isActive = currentStage.activeNodeIds.includes(node.id);
            const isHovered = hoveredNodeId === node.id;
            const IconComponent = iconRegistry[node.iconName] || Cpu;
            const nodeLatency = stageLatencies[activeStep]?.[node.id] || (isActive ? '+1.8ms' : null);

            return (
              <g
                key={node.id}
                transform={`translate(${coords.x}, ${coords.y})`}
                onMouseEnter={() => setHoveredNodeId(node.id)}
                onMouseLeave={() => setHoveredNodeId(null)}
                className="cursor-pointer transition-all duration-200 group/node"
              >
                {/* Outer Glow Halo for Active Node */}
                {isActive && (
                  <rect
                    x="-75"
                    y="-38"
                    width="150"
                    height="76"
                    rx="8"
                    fill="rgba(0, 242, 254, 0.08)"
                    stroke="#00f2fe"
                    strokeWidth="1.5"
                    strokeDasharray="4 2"
                    filter={`url(#glow-${projectId})`}
                  />
                )}

                {/* Node Base Chassis Card */}
                <rect
                  x="-70"
                  y="-34"
                  width="140"
                  height="68"
                  rx="6"
                  fill="#0b101b"
                  stroke={isActive ? '#00f2fe' : isHovered ? '#38bdf8' : '#1e293b'}
                  strokeWidth={isActive ? '1.5' : '1'}
                  className="transition-all duration-200"
                />

                {/* Latency Badge on Packet Arrival */}
                {isActive && nodeLatency && (
                  <g transform="translate(0, -42)">
                    <rect
                      x="-26"
                      y="-8"
                      width="52"
                      height="16"
                      rx="3"
                      fill="#06090e"
                      stroke="#22c55e"
                      strokeWidth="1"
                    />
                    <text
                      x="0"
                      y="3.5"
                      textAnchor="middle"
                      fill="#4ade80"
                      fontSize="8"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {nodeLatency}
                    </text>
                  </g>
                )}

                {/* Node Corner Mechanical Marks */}
                <text x="-65" y="-24" fill="#334155" fontSize="8" fontFamily="monospace">
                  +
                </text>
                <text x="60" y="-24" fill="#334155" fontSize="8" fontFamily="monospace">
                  +
                </text>

                {/* Status Dot */}
                <circle
                  cx="56"
                  cy="-22"
                  r="3"
                  fill={isActive ? '#22c55e' : '#475569'}
                  className={isActive ? 'animate-pulse' : ''}
                />

                {/* Node Icon Container */}
                <foreignObject x="-58" y="-24" width="22" height="22">
                  <div className={`w-full h-full flex items-center justify-center ${isActive ? 'text-cyan-400' : 'text-slate-400'}`}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                </foreignObject>

                {/* Node Title & Subtitle */}
                <text
                  x="-30"
                  y="-10"
                  fill={isActive ? '#ffffff' : '#e2e8f0'}
                  fontSize="10"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {node.label.length > 15 ? `${node.label.slice(0, 14)}…` : node.label}
                </text>

                <text x="-30" y="6" fill="#64748b" fontSize="8" fontFamily="monospace">
                  {node.sublabel.length > 18 ? `${node.sublabel.slice(0, 17)}…` : node.sublabel}
                </text>

                {/* Type Badge */}
                <rect x="-60" y="16" width="120" height="12" rx="2" fill="#06090e" stroke="#1e293b" strokeWidth="0.5" />
                <text x="0" y="25" textAnchor="middle" fill={isActive ? '#38bdf8' : '#475569'} fontSize="7.5" fontFamily="monospace">
                  {node.type.toUpperCase()}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Interactive Step Telemetry Bar */}
      <div className="p-4 bg-chassis-900 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-[10px] font-bold">
              STAGE_0{currentStage.stepNumber}
            </span>
            <span className="text-white text-xs font-bold">{currentStage.title}</span>
          </div>
          <p className="text-slate-300 font-sans text-xs leading-relaxed">{currentStage.description}</p>
        </div>

        {/* Live Metric & Step Navigation Controls */}
        <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
          {/* Telemetry Indicator */}
          <div className="px-3 py-1.5 rounded bg-chassis-950 border border-slate-800 text-right">
            <div className="text-[9px] text-slate-500 uppercase tracking-wider">{currentStage.telemetryCallout.metric}</div>
            <div className="text-xs font-bold text-cyan-400">{currentStage.telemetryCallout.value}</div>
          </div>

          {/* Stepper Buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                const nextStep = activeStep > 0 ? activeStep - 1 : blueprint.stages.length - 1;
                handleStepClick(nextStep);
              }}
              className="p-1.5 rounded bg-chassis-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Previous Stage"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                const nextStep = activeStep < blueprint.stages.length - 1 ? activeStep + 1 : 0;
                handleStepClick(nextStep);
              }}
              className="p-1.5 rounded bg-chassis-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Next Stage"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
