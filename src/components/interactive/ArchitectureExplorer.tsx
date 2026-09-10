import React, { useState, useEffect, useRef } from 'react';
import {
  HandPlay,
  HandSquare,
  HandChevronRight,
  HandChevronLeft,
  HandShieldCheck,
  HandCheckCircle,
  HandLock,
  HandSend,
  HandSparkles,
  HandFilter,
  HandCpu,
} from '../ui/WhiteboardIcons';
import { projectBlueprints, type ProjectArchitectureBlueprint } from '../../data/projectBlueprints';
import { playClickSound, playPacketSound } from '../../lib/audioSystem';
import { getTechLogo } from '../ui/TechLogos';
import { Whiteboard3DArrow } from '../ui/Whiteboard3DArrow';

interface Props {
  projectId: string;
}

// Visual action iconography
const visualActionIcons: Record<string, React.ElementType> = {
  AUTH: HandShieldCheck,
  COMMIT: HandCheckCircle,
  DISPATCH: HandSend,
  ENCRYPT: HandLock,
  DEDUP: HandFilter,
  INFERENCE: HandSparkles,
  LOCK: HandLock,
  VALIDATE: HandCpu,
};

// Node latency hops mapped to sequential stages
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
      <div className="p-4 rounded-xl border-2 border-slate-300 bg-white font-sans text-sm text-slate-500">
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
    <div className="relative rounded-2xl border-2 border-slate-800 bg-white overflow-hidden font-sans shadow-sketch select-none group/explorer">
      {/* Top Header & Whiteboard Stepper Control Ribbon */}
      <div className="px-5 py-3 bg-slate-100 border-b-2 border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-marker-blue animate-pulse"></span>
          <span className="text-marker-blue font-display font-bold text-sm tracking-wide">
            WHITEBOARD SCHEMATIC
          </span>
          <span className="text-slate-400 hidden sm:inline">//</span>
          <span className="text-slate-700 hidden sm:inline text-xs font-hand text-sm font-bold">
            {blueprint.title}
          </span>
        </div>

        {/* Stage Step Tabs & Simulation Action */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center bg-white rounded-xl border-2 border-slate-700 p-0.5 shadow-sm">
            {blueprint.stages.map((stage, idx) => (
              <button
                key={stage.stepNumber}
                onClick={() => handleStepClick(idx)}
                className={`px-3 py-1 text-xs font-display font-bold rounded-lg transition-all duration-200 cursor-pointer ${
                  activeStep === idx
                    ? 'bg-marker-blue text-white shadow-sm'
                    : 'text-slate-600 hover:text-marker-black hover:bg-slate-100'
                }`}
              >
                0{stage.stepNumber}
              </button>
            ))}
          </div>

          <button
            onClick={toggleSimulation}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-display font-bold transition-all duration-200 border-2 cursor-pointer shadow-sm ${
              isSimulating
                ? 'bg-amber-100 text-amber-900 border-amber-500'
                : 'bg-blue-50 hover:bg-blue-100 text-marker-blue border-marker-blue'
            }`}
          >
            {isSimulating ? (
              <>
                <HandSquare className="w-3.5 h-3.5 text-amber-700" />
                <span>PAUSE FLOW</span>
              </>
            ) : (
              <>
                <HandPlay className="w-3.5 h-3.5 text-marker-blue" />
                <span>SIMULATE FLOW</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Interactive Hand-Drawn Whiteboard Vector Canvas */}
      <div className="relative w-full overflow-x-auto bg-[#fafbfc]">
        <svg
          viewBox="0 0 920 400"
          className="w-full min-w-[760px] h-auto block select-none pointer-events-auto"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Subtle Drop Shadows for Whiteboard Nodes */}
            <filter id={`sketch-shadow-${projectId}`} x="-20%" y="-20%" width="150%" height="150%">
              <feDropShadow dx="2" dy="3" stdDeviation="1" floodColor="#0f172a" floodOpacity="0.2" />
            </filter>

            {/* Linear Gradient for Active Marker Buses */}
            <linearGradient id={`marker-bus-grad-${projectId}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>

            {/* Radial Gradient for Traveling Luminescent Marker Ink Pulse */}
            <radialGradient id={`packet-glow-${projectId}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="40%" stopColor="#2563eb" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Faint Whiteboard Dot Grid Lines */}
          <g stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 6">
            <line x1="160" y1="20" x2="160" y2="380" />
            <line x1="460" y1="20" x2="460" y2="380" />
            <line x1="760" y1="20" x2="760" y2="380" />
            <line x1="20" y1="200" x2="900" y2="200" />
          </g>

          {/* Render Human-Drawn 3D Hatched Whiteboard Arrows */}
          {blueprint.buses.map((bus) => {
            const from = getNodeCoords(bus.fromNodeId);
            const to = getNodeCoords(bus.toNodeId);
            const isActive = currentStage.activeBusIds.includes(bus.id);

            return (
              <Whiteboard3DArrow
                key={bus.id}
                id={bus.id}
                from={from}
                to={to}
                isActive={isActive}
                protocol={bus.protocol}
                projectId={projectId}
              />
            );
          })}

          {/* Render Architecture Items as Large Hand-Drawn Whiteboard Elements (Without Frame) */}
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
                {/* 1. Active Status Marker Stamp (NO Enclosing Frame or Stroke Boundary) */}
                {(isActive || isHovered) && (
                  <g className="animate-pulse-subtle">
                    {/* Active Status Ping Marker Stamp */}
                    <circle
                      cx="26"
                      cy="-26"
                      r="5"
                      fill="#16a34a"
                      stroke="#ffffff"
                      strokeWidth="2"
                      className="animate-pulse"
                    />
                  </g>
                )}

                {/* 2. Large Architectural Tech Item - Drawn as Big as the Previous Frame (70px!), No Circular Shell! */}
                <foreignObject x="-35" y="-35" width="70" height="70" className="pointer-events-none overflow-visible">
                  <div className="w-full h-full flex items-center justify-center filter drop-shadow-md transition-transform duration-200 group-hover/node:scale-110">
                    <LogoComponent className="w-16 h-16" />
                  </div>
                </foreignObject>

                {/* 3. Clean Hand-Drawn Technology Label Underneath */}
                <g transform="translate(0, 46)">
                  <rect
                    x="-54"
                    y="-11"
                    width="108"
                    height="22"
                    rx="11"
                    fill="#ffffff"
                    stroke={isActive ? (node.brandColor || '#2563eb') : '#64748b'}
                    strokeWidth={isActive ? '2' : '1.5'}
                    filter={`url(#sketch-shadow-${projectId})`}
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fill={isActive ? '#0f172a' : '#334155'}
                    fontSize="10"
                    fontWeight="bold"
                    fontFamily="sans-serif"
                  >
                    {node.label}
                  </text>
                </g>

                {/* 4. Active Latency Indicator Floating Above */}
                {isActive && nodeLatency && (
                  <g transform="translate(0, -46)">
                    <rect
                      x="-28"
                      y="-9"
                      width="56"
                      height="18"
                      rx="9"
                      fill="#dcfce7"
                      stroke="#16a34a"
                      strokeWidth="1.5"
                    />
                    <text
                      x="0"
                      y="3.5"
                      textAnchor="middle"
                      fill="#15803d"
                      fontSize="9"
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

      {/* Bottom Stage Explanation Banner */}
      <div className="p-4 bg-slate-100 border-t-2 border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Stage Status with Visual Action Badge */}
        <div className="flex items-center gap-3.5 max-w-xl">
          <div className="w-10 h-10 rounded-xl bg-blue-100 border-2 border-marker-blue flex items-center justify-center shrink-0 shadow-sm">
            <ActionIcon className="w-5 h-5 text-marker-blue" />
          </div>

          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-blue-50 text-marker-blue border border-blue-300 text-xs font-display font-bold">
                STAGE 0{currentStage.stepNumber}
              </span>
              <span className="text-marker-black text-sm font-display font-bold tracking-tight">{currentStage.title}</span>
            </div>
            <p className="text-slate-700 font-sans text-xs leading-relaxed">{currentStage.description}</p>
          </div>
        </div>

        {/* Live Metric & Stepper Navigation Controls */}
        <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
          {/* Telemetry Indicator */}
          <div className="px-3.5 py-1.5 rounded-xl bg-white border-2 border-slate-700 text-right shadow-sm">
            <div className="text-[10px] text-slate-500 uppercase tracking-wider font-display font-bold">
              {currentStage.telemetryCallout.metric}
            </div>
            <div className="text-sm font-display font-bold text-marker-blue">
              {currentStage.telemetryCallout.value}
            </div>
          </div>

          {/* Stepper Navigation Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                const nextStep = activeStep > 0 ? activeStep - 1 : blueprint.stages.length - 1;
                handleStepClick(nextStep);
              }}
              className="p-2 rounded-xl bg-white hover:bg-slate-50 border-2 border-slate-700 text-slate-700 hover:text-marker-black transition-colors cursor-pointer shadow-sm"
              aria-label="Previous Stage"
            >
              <HandChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                const nextStep = activeStep < blueprint.stages.length - 1 ? activeStep + 1 : 0;
                handleStepClick(nextStep);
              }}
              className="p-2 rounded-xl bg-white hover:bg-slate-50 border-2 border-slate-700 text-slate-700 hover:text-marker-black transition-colors cursor-pointer shadow-sm"
              aria-label="Next Stage"
            >
              <HandChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
