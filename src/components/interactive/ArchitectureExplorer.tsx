import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Square,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Send,
  Sparkles,
  Filter,
  Cpu,
} from 'lucide-react';
import { projectBlueprints, type ProjectArchitectureBlueprint } from '../../data/projectBlueprints';
import { playClickSound, playPacketSound } from '../../lib/audioSystem';
import { getTechLogo } from '../ui/TechLogos';

interface Props {
  projectId: string;
}

// Visual action iconography
const visualActionIcons: Record<string, React.ElementType> = {
  AUTH: ShieldCheck,
  COMMIT: CheckCircle2,
  DISPATCH: Send,
  ENCRYPT: Lock,
  DEDUP: Filter,
  INFERENCE: Sparkles,
  LOCK: Lock,
  VALIDATE: Cpu,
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
  const ActionIcon = visualActionIcons[currentStage.visualAction] || CheckCircle2;

  // Auto-play simulation logic with sound feedback
  useEffect(() => {
    if (isSimulating) {
      timerRef.current = setInterval(() => {
        setActiveStep((prev) => {
          const next = prev >= blueprint.stages.length - 1 ? 0 : prev + 1;
          playPacketSound();
          return next;
        });
      }, 2600);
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

  // Node position helpers for SVG coordinate system (viewBox: 0 0 920 400)
  const getNodeCoords = (nodeId: string) => {
    const node = blueprint.nodes.find((n) => n.id === nodeId);
    if (!node) return { x: 0, y: 0 };
    return {
      x: (node.x / 100) * 860 + 30,
      y: (node.y / 100) * 340 + 30,
    };
  };

  return (
    <div className="relative rounded-xl border border-slate-800 bg-chassis-950/95 overflow-hidden font-mono shadow-2xl select-none group/explorer">
      {/* Top Header & Telemetry Control Ribbon */}
      <div className="px-4 py-3 bg-chassis-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(0,242,254,0.8)] animate-pulse"></span>
          <span className="text-cyan-400 font-bold tracking-wider">TOPOLOGY::VISUAL_BLUEPRINT</span>
          <span className="text-slate-600 hidden sm:inline">//</span>
          <span className="text-slate-300 hidden sm:inline text-xs font-semibold">{blueprint.title}</span>
        </div>

        {/* Stage Step Tabs & Trace Simulation Action */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center bg-chassis-950 rounded border border-slate-800 p-0.5">
            {blueprint.stages.map((stage, idx) => (
              <button
                key={stage.stepNumber}
                onClick={() => handleStepClick(idx)}
                className={`px-3 py-1 text-xs font-bold rounded transition-all duration-200 ${
                  activeStep === idx
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-[0_0_10px_rgba(0,242,254,0.3)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                0{stage.stepNumber}
              </button>
            ))}
          </div>

          <button
            onClick={toggleSimulation}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-bold transition-all duration-200 border cursor-pointer ${
              isSimulating
                ? 'bg-amber-500/10 text-amber-300 border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                : 'bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-[0_0_10px_rgba(0,242,254,0.15)]'
            }`}
          >
            {isSimulating ? (
              <>
                <Square className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span>PAUSE FLOW</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
                <span>SIMULATE FLOW</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Interactive Vector SVG Schematic Canvas with Prominent Tech Symbols */}
      <div className="relative w-full overflow-x-auto bg-cyber-grid bg-[#05080e]">
        <svg
          viewBox="0 0 920 400"
          className="w-full min-w-[760px] h-auto block select-none pointer-events-auto"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Dynamic Glow Filters for active state */}
            <filter id={`glow-${projectId}`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Linear Gradient for Active Buses */}
            <linearGradient id={`bus-grad-${projectId}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00f2fe" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>

            {/* Radial Gradient for Traveling Luminescent Packets */}
            <radialGradient id={`packet-glow-${projectId}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="35%" stopColor="#00f2fe" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#00f2fe" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Grid Background Coordinates and Hairlines */}
          <g stroke="#141c2b" strokeWidth="0.75" opacity="0.7">
            <line x1="160" y1="20" x2="160" y2="380" strokeDasharray="3 6" />
            <line x1="460" y1="20" x2="460" y2="380" strokeDasharray="3 6" />
            <line x1="760" y1="20" x2="760" y2="380" strokeDasharray="3 6" />
            <line x1="20" y1="200" x2="900" y2="200" strokeDasharray="3 6" />
          </g>

          {/* Render Circuit Buses & Active Animated Packet Bursts */}
          {blueprint.buses.map((bus) => {
            const from = getNodeCoords(bus.fromNodeId);
            const to = getNodeCoords(bus.toNodeId);
            const isActive = currentStage.activeBusIds.includes(bus.id);

            // Smooth 45-degree angle PCB routing calculation
            const midX = (from.x + to.x) / 2;
            const pathD = `M ${from.x} ${from.y} L ${midX} ${from.y} L ${midX} ${to.y} L ${to.x} ${to.y}`;

            return (
              <g key={bus.id} className="transition-all duration-300">
                {/* Background Inactive Bus Conduit */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isActive ? 'rgba(0, 242, 254, 0.25)' : '#1e293b'}
                  strokeWidth={isActive ? '4.5' : '2'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Active Bus Glowing Flow Vector */}
                {isActive && (
                  <path
                    d={pathD}
                    fill="none"
                    stroke={`url(#bus-grad-${projectId})`}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="bus-trace-active"
                    filter={`url(#glow-${projectId})`}
                  />
                )}

                {/* Animated Luminescent Packets Traveling Along the Active Bus */}
                {isActive && (
                  <g>
                    <circle r="7" fill={`url(#packet-glow-${projectId})`} filter={`url(#glow-${projectId})`}>
                      <animateMotion dur="1.3s" repeatCount="indefinite" path={pathD} />
                    </circle>
                    <circle r="3" fill="#ffffff">
                      <animateMotion dur="1.3s" repeatCount="indefinite" path={pathD} />
                    </circle>
                  </g>
                )}

                {/* Protocol Annotation Capsule Pill */}
                {bus.protocol && (
                  <g transform={`translate(${midX}, ${(from.y + to.y) / 2})`}>
                    <rect
                      x="-42"
                      y="-10"
                      width="84"
                      height="20"
                      rx="10"
                      fill="#070b13"
                      stroke={isActive ? '#00f2fe' : '#334155'}
                      strokeWidth={isActive ? '1.5' : '1'}
                      className="shadow-md"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill={isActive ? '#38bdf8' : '#94a3b8'}
                      fontSize="9"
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

          {/* Render Architecture Nodes as High-Impact Non-Square Cyber Pedestals */}
          {blueprint.nodes.map((node) => {
            const coords = getNodeCoords(node.id);
            const isActive = currentStage.activeNodeIds.includes(node.id);
            const isHovered = hoveredNodeId === node.id;
            const LogoComponent = getTechLogo(node.techKey);
            const nodeLatency = stageLatencies[activeStep]?.[node.id] || (isActive ? '+1.8ms' : null);

            return (
              <g
                key={node.id}
                transform={`translate(${coords.x}, ${coords.y})`}
                onMouseEnter={() => setHoveredNodeId(node.id)}
                onMouseLeave={() => setHoveredNodeId(null)}
                className="cursor-pointer transition-all duration-300 group/node"
              >
                {/* 1. Outer Neon Aura Halo when Active or Hovered */}
                {(isActive || isHovered) && (
                  <circle
                    r="46"
                    fill="none"
                    stroke={node.brandColor}
                    strokeWidth="1.5"
                    strokeDasharray="5 3"
                    className="animate-spin-slow opacity-80"
                    filter={`url(#glow-${projectId})`}
                  />
                )}

                {/* 2. Concentric Mechanical Ring */}
                <circle
                  r="38"
                  fill="#070b13"
                  stroke={isActive ? node.brandColor : isHovered ? '#38bdf8' : '#1e293b'}
                  strokeWidth={isActive ? '2.5' : '1.5'}
                  className="transition-all duration-300"
                />

                {/* 3. Concentric Inner Ring */}
                <circle
                  r="32"
                  fill="#0c1220"
                  stroke={isActive ? node.brandColor : '#172033'}
                  strokeWidth="1"
                  strokeDasharray={isActive ? '4 2' : 'none'}
                />

                {/* 4. Active Status Pulse Dot */}
                <circle
                  cx="24"
                  cy="-24"
                  r="4"
                  fill={isActive ? '#22c55e' : '#475569'}
                  className={isActive ? 'animate-pulse' : ''}
                  stroke="#070b13"
                  strokeWidth="1.5"
                />

                {/* 5. Prominent, Authentic Brand SVG Logo in Center (No Tiny Square Box!) */}
                <foreignObject x="-20" y="-20" width="40" height="40" className="pointer-events-none">
                  <div className="w-full h-full flex items-center justify-center filter drop-shadow-md">
                    <LogoComponent className="w-8 h-8" />
                  </div>
                </foreignObject>

                {/* 6. Clean Technology Identification Pill Underneath */}
                <g transform="translate(0, 48)">
                  <rect
                    x="-50"
                    y="-10"
                    width="100"
                    height="20"
                    rx="10"
                    fill="#06090e"
                    stroke={isActive ? node.brandColor : isHovered ? '#38bdf8' : '#1e293b'}
                    strokeWidth={isActive ? '1.5' : '1'}
                  />
                  <text
                    x="0"
                    y="3.5"
                    textAnchor="middle"
                    fill={isActive ? '#ffffff' : '#cbd5e1'}
                    fontSize="9.5"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {node.label}
                  </text>
                </g>

                {/* 7. Active Latency Indicator Badge */}
                {isActive && nodeLatency && (
                  <g transform="translate(0, -48)">
                    <rect
                      x="-28"
                      y="-8"
                      width="56"
                      height="16"
                      rx="8"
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
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Stage Telemetry & Visual Flow Banner */}
      <div className="p-4 bg-chassis-900 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Stage Status with Visual Action Badge */}
        <div className="flex items-center gap-3.5 max-w-xl">
          <div className="w-10 h-10 rounded-lg bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(0,242,254,0.2)]">
            <ActionIcon className="w-5 h-5 text-cyan-400" />
          </div>

          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold">
                STAGE_0{currentStage.stepNumber}
              </span>
              <span className="text-white text-xs font-bold tracking-tight">{currentStage.title}</span>
            </div>
            <p className="text-slate-300 font-sans text-xs leading-relaxed">{currentStage.description}</p>
          </div>
        </div>

        {/* Live Metric & Stepper Navigation Controls */}
        <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
          {/* Telemetry Indicator */}
          <div className="px-3.5 py-1.5 rounded-lg bg-chassis-950 border border-slate-800 text-right">
            <div className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold">
              {currentStage.telemetryCallout.metric}
            </div>
            <div className="text-xs font-bold text-cyan-400 font-mono">
              {currentStage.telemetryCallout.value}
            </div>
          </div>

          {/* Stepper Navigation Buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                const nextStep = activeStep > 0 ? activeStep - 1 : blueprint.stages.length - 1;
                handleStepClick(nextStep);
              }}
              className="p-2 rounded bg-chassis-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Previous Stage"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                const nextStep = activeStep < blueprint.stages.length - 1 ? activeStep + 1 : 0;
                handleStepClick(nextStep);
              }}
              className="p-2 rounded bg-chassis-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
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
