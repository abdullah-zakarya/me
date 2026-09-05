import React, { useState } from 'react';
import {
  Terminal,
  Cpu,
  Code2,
  Database,
  Zap,
  ShieldCheck,
  Layers,
  FileCode2,
  GitFork,
  AlertTriangle,
  Radio,
  Workflow,
  Box,
  Bot,
  Shield,
  ArrowUpRight,
  Activity,
  CheckCircle2,
} from 'lucide-react';
import { skillsTopologyNodes, skillTiers } from '../../data/skillsTopology';
import { playClickSound } from '../../lib/audioSystem';

const iconMap: Record<string, React.ElementType> = {
  Terminal,
  Cpu,
  Code2,
  Database,
  Zap,
  ShieldCheck,
  Layers,
  FileCode2,
  GitFork,
  AlertTriangle,
  Radio,
  Workflow,
  Box,
  Bot,
  Shield,
};

const caseStudyNames: Record<string, string> = {
  'edtech-platform': 'Real-Time EdTech Outbox',
  'ai-pipeline': 'AI Deduplication Pipeline',
  'temporal-store': 'Temporal Concurrency Store',
};

const simulatorNames: Record<string, string> = {
  'cas-simulator': 'CAS Token Simulator',
  'inventory-race': 'Inventory Race Simulator',
  'circuit-breaker': 'Circuit Breaker Sandbox',
};

export default function SkillsCircuitBoard() {
  const [selectedTier, setSelectedTier] = useState<number | 'all'>('all');
  const [activeSkillId, setActiveSkillId] = useState<string>('outbox-pattern');
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);

  const activeSkill =
    skillsTopologyNodes.find((s) => s.id === (hoveredSkillId || activeSkillId)) || skillsTopologyNodes[0];

  const filteredSkills =
    selectedTier === 'all'
      ? skillsTopologyNodes
      : skillsTopologyNodes.filter((s) => s.tier === selectedTier);

  // Relational dependency check: Is a skill directly connected to the active inspected skill?
  const isConnected = (skillId: string) => {
    return activeSkill.connectedSkillIds.includes(skillId);
  };

  const handleCardHover = (skillId: string) => {
    setHoveredSkillId(skillId);
    // Dispatch signal pulse to interconnected data bus
    window.dispatchEvent(
      new CustomEvent('bus:pulse', {
        detail: { skillId, source: 'SKILLS_MATRIX' },
      })
    );
  };

  const handleCardClick = (skillId: string) => {
    setActiveSkillId(skillId);
    playClickSound();
    window.dispatchEvent(
      new CustomEvent('bus:pulse', {
        detail: { skillId, source: 'SKILLS_BUS_CLICK' },
      })
    );
  };

  return (
    <div className="space-y-8 font-mono select-none">
      {/* Tier Filter Ribbon & Bus Telemetry Status */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setSelectedTier('all');
              playClickSound();
            }}
            className={`px-3 py-1.5 rounded text-xs font-bold transition-all duration-200 border ${
              selectedTier === 'all'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-[0_0_12px_rgba(0,242,254,0.3)]'
                : 'bg-chassis-950 text-slate-400 hover:text-slate-200 border-slate-800'
            }`}
          >
            [ALL ARCHITECTURAL TIERS]
          </button>

          {skillTiers.map((t) => (
            <button
              key={t.tier}
              onClick={() => {
                setSelectedTier(t.tier);
                playClickSound();
              }}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-all duration-200 border ${
                selectedTier === t.tier
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-[0_0_12px_rgba(0,242,254,0.3)]'
                  : 'bg-chassis-950 text-slate-400 hover:text-slate-200 border-slate-800'
              }`}
            >
              L0{t.tier}
            </button>
          ))}
        </div>

        <div className="text-[11px] text-slate-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          <span className="text-slate-500">CIRCUIT_BUS:</span>
          <span className="text-cyan-400 font-bold">RELATIONAL LINKAGE ENGAGED</span>
        </div>
      </div>

      {/* Grid of Skill Microchip Cards with Interconnected Dimming / Illumination */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredSkills.map((skill) => {
          const IconComponent = iconMap[skill.icon] || Cpu;
          const isSelected = activeSkill.id === skill.id;
          const isRelated = isConnected(skill.id);
          const isDimmed = !isSelected && !isRelated;

          return (
            <div
              key={skill.id}
              onClick={() => handleCardClick(skill.id)}
              onMouseEnter={() => handleCardHover(skill.id)}
              onMouseLeave={() => setHoveredSkillId(null)}
              className={`relative p-4 rounded-lg transition-all duration-300 cursor-pointer overflow-hidden border ${
                isSelected
                  ? 'bg-chassis-900 border-cyan-400 shadow-[0_0_25px_rgba(0,242,254,0.3)] scale-[1.02] ring-1 ring-cyan-400/50 z-20'
                  : isRelated
                  ? 'bg-chassis-900/90 border-cyan-500/60 shadow-[0_0_14px_rgba(0,242,254,0.2)] ring-1 ring-cyan-500/40 z-10'
                  : isDimmed
                  ? 'bg-chassis-950/70 border-slate-850 opacity-40 hover:opacity-100 hover:border-slate-700'
                  : 'bg-chassis-950/90 border-slate-800/90'
              }`}
            >
              {/* Corner Electrical Pin Accents */}
              <div className="absolute top-1.5 left-2 flex gap-1 pointer-events-none">
                <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                <span className="w-1 h-1 rounded-full bg-slate-700"></span>
              </div>
              <div className="absolute top-1.5 right-2 flex gap-1 pointer-events-none">
                <span className={`w-1 h-1 rounded-full ${isSelected ? 'bg-cyan-400' : isRelated ? 'bg-cyan-500/80' : 'bg-slate-700'}`}></span>
                <span className={`w-1 h-1 rounded-full ${isSelected ? 'bg-cyan-400' : isRelated ? 'bg-cyan-500/80' : 'bg-slate-700'}`}></span>
              </div>

              {/* Related Connected Pulse Badge */}
              {isRelated && !isSelected && (
                <div className="absolute top-2 right-4 font-mono text-[9px] px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/50 animate-pulse">
                  DEPENDENCY_NODE
                </div>
              )}

              {/* Header: Icon & Tier */}
              <div className="flex items-center justify-between mt-1 mb-2">
                <div
                  className={`w-8 h-8 rounded flex items-center justify-center border transition-colors ${
                    isSelected
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_8px_rgba(0,242,254,0.4)]'
                      : isRelated
                      ? 'bg-cyan-950/50 border-cyan-500/40 text-cyan-400'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                </div>

                <span className="text-[10px] text-slate-500 font-mono">
                  {skill.tierLabel.split(':')[0]}
                </span>
              </div>

              {/* Title & Tagline */}
              <div>
                <h4 className={`text-sm font-bold truncate ${isSelected ? 'text-cyan-300' : 'text-slate-100'}`}>
                  {skill.name}
                </h4>
                <p className="mt-1 text-[11px] text-slate-400 font-sans line-clamp-2 leading-relaxed">
                  {skill.tagline}
                </p>
              </div>

              {/* Verified Architectural Capabilities Ribbon (Replaces Arbitrary %) */}
              <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-2">
                <div className="flex flex-wrap gap-1 text-[9px]">
                  {skill.capabilities.map((cap, idx) => (
                    <span
                      key={cap}
                      className={`px-1.5 py-0.5 rounded border font-mono ${
                        isSelected
                          ? 'bg-cyan-950/70 border-cyan-500/40 text-cyan-300'
                          : 'bg-slate-950/80 border-slate-800 text-slate-400'
                      }`}
                    >
                      {cap}
                      {idx < skill.capabilities.length - 1 ? '' : ''}
                    </span>
                  ))}
                </div>

                {/* Production Verification / Metrics Indicator */}
                <div className="flex items-center justify-between text-[10px] pt-1 text-slate-500">
                  {skill.testsPassing ? (
                    <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      TESTS: {skill.testsPassing} PASSING
                    </span>
                  ) : (
                    <span className="text-slate-400">{skill.verifiedIn}</span>
                  )}
                  {skill.throughput && (
                    <span className="text-cyan-400 font-mono font-medium text-[9px] truncate max-w-[110px]">
                      {skill.throughput}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Relational Inspection Console: Shows Connected Nodes & Verified Real-World Implementations */}
      <div className="p-6 rounded-lg border border-cyan-500/30 bg-chassis-900/90 shadow-2xl relative overflow-hidden">
        {/* Background Circuit Grid Accent */}
        <div className="absolute top-0 right-0 w-64 h-full bg-cyber-grid opacity-20 pointer-events-none"></div>

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(0,242,254,0.8)]"></span>
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">INSPECTING_NODE:</span>
              <span className="text-base text-cyan-300 font-bold">{activeSkill.name}</span>
              <span className="text-slate-600">//</span>
              <span className="text-xs text-slate-400">{activeSkill.tierLabel}</span>
            </div>

            <div className="text-xs text-slate-500">
              CLICK OR HOVER ANY CHIP TO RE-ROUTE BUS
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Left: Summary & Connected Architectural Concepts */}
            <div className="md:col-span-6 space-y-3">
              <div className="text-[11px] text-slate-500 uppercase tracking-wider font-bold">
                CONNECTED ARCHITECTURAL PATTERNS & DEPENDENCY NODES:
              </div>
              <div className="flex flex-wrap gap-2">
                {activeSkill.connectedSkillIds.map((cid) => {
                  const connNode = skillsTopologyNodes.find((s) => s.id === cid);
                  return (
                    <button
                      key={cid}
                      onClick={() => handleCardClick(cid)}
                      className="px-2.5 py-1 rounded bg-slate-950 hover:bg-slate-900 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 text-xs flex items-center gap-1.5 transition-all"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                      <span>{connNode?.name || cid}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Where it is Proven (Case Studies & Interactive Simulators) */}
            <div className="md:col-span-6 space-y-3">
              <div className="text-[11px] text-slate-500 uppercase tracking-wider font-bold">
                VERIFIED IN PRODUCTION BLUEPRINTS & SIMULATORS:
              </div>
              <div className="flex flex-wrap gap-2">
                {activeSkill.linkedCaseStudyIds.map((csId) => (
                  <a
                    key={csId}
                    href="#case-studies"
                    className="px-3 py-1 rounded bg-slate-950 hover:bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-200 hover:text-cyan-300 text-xs flex items-center gap-1.5 transition-all"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{caseStudyNames[csId] || csId}</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-500" />
                  </a>
                ))}

                {activeSkill.linkedSimulatorId && (
                  <a
                    href="#simulators"
                    className="px-3 py-1 rounded bg-cyan-950/40 hover:bg-cyan-900/50 border border-cyan-500/40 text-cyan-300 text-xs flex items-center gap-1.5 transition-all"
                  >
                    <Activity className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{simulatorNames[activeSkill.linkedSimulatorId] || activeSkill.linkedSimulatorId}</span>
                    <ArrowUpRight className="w-3 h-3 text-cyan-400" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
