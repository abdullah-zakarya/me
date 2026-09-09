import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import { skillsTopologyNodes, skillTiers } from '../../data/skillsTopology';
import { playClickSound } from '../../lib/audioSystem';
import { getTechLogo } from '../ui/TechLogos';

const caseStudyNames: Record<string, string> = {
  'edtech-platform': 'EdTech Transactional Outbox',
  'ai-pipeline': 'AI Deduplication Pipeline',
  'temporal-store': 'Temporal Concurrency Engine',
};

export default function SkillsCircuitBoard() {
  const [selectedTier, setSelectedTier] = useState<number | 'all'>('all');
  const [activeSkillId, setActiveSkillId] = useState<string>('rabbitmq');
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);

  const activeSkill =
    skillsTopologyNodes.find((s) => s.id === (hoveredSkillId || activeSkillId)) || skillsTopologyNodes[0];

  const filteredSkills =
    selectedTier === 'all'
      ? skillsTopologyNodes
      : skillsTopologyNodes.filter((s) => s.tier === selectedTier);

  // Relational dependency check
  const isConnected = (skillId: string) => {
    return activeSkill.connectedSkillIds.includes(skillId);
  };

  const handleCardHover = (skillId: string) => {
    setHoveredSkillId(skillId);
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

  const ActiveLogo = getTechLogo(activeSkill.techKey);

  return (
    <div className="space-y-8 font-mono select-none">
      {/* Tier Filter Ribbon & Live Bus Telemetry Status */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setSelectedTier('all');
              playClickSound();
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 border cursor-pointer ${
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
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 border cursor-pointer ${
                selectedTier === t.tier
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-[0_0_12px_rgba(0,242,254,0.3)]'
                  : 'bg-chassis-950 text-slate-400 hover:text-slate-200 border-slate-800'
              }`}
            >
              L0{t.tier}
            </button>
          ))}
        </div>

        <div className="text-xs text-slate-400 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(0,242,254,0.8)] animate-pulse"></span>
          <span className="text-slate-500">CIRCUIT_BUS:</span>
          <span className="text-cyan-400 font-bold">RELATIONAL TOPOLOGY LINKED</span>
        </div>
      </div>

      {/* Visual Tech Grid: Non-square circular/hex cyber-nodes with BIG official brand symbols */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredSkills.map((skill) => {
          const LogoComponent = getTechLogo(skill.techKey);
          const isSelected = activeSkill.id === skill.id;
          const isRelated = isConnected(skill.id);
          const isDimmed = !isSelected && !isRelated;

          return (
            <div
              key={skill.id}
              onClick={() => handleCardClick(skill.id)}
              onMouseEnter={() => handleCardHover(skill.id)}
              onMouseLeave={() => setHoveredSkillId(null)}
              className={`group relative p-4 rounded-xl flex flex-col items-center justify-between text-center transition-all duration-300 cursor-pointer overflow-hidden border ${
                isSelected
                  ? 'bg-chassis-900 border-cyan-400 shadow-[0_0_30px_rgba(0,242,254,0.35)] scale-105 ring-2 ring-cyan-400/50 z-20'
                  : isRelated
                  ? 'bg-chassis-900/90 border-cyan-500/60 shadow-[0_0_16px_rgba(0,242,254,0.2)] ring-1 ring-cyan-500/40 z-10'
                  : isDimmed
                  ? 'bg-chassis-950/70 border-slate-800/80 opacity-50 hover:opacity-100 hover:border-slate-700 hover:scale-102'
                  : 'bg-chassis-950/90 border-slate-800'
              }`}
            >
              {/* Corner Pin Electrical Accents */}
              <div className="absolute top-2 left-2 flex gap-1 pointer-events-none">
                <span className={`w-1 h-1 rounded-full ${isSelected ? 'bg-cyan-400' : 'bg-slate-700'}`}></span>
                <span className={`w-1 h-1 rounded-full ${isSelected ? 'bg-cyan-400' : 'bg-slate-700'}`}></span>
              </div>
              <div className="absolute top-2 right-2 flex gap-1 pointer-events-none">
                <span className={`w-1 h-1 rounded-full ${isSelected ? 'bg-cyan-400' : isRelated ? 'bg-cyan-400' : 'bg-slate-700'}`}></span>
                <span className={`w-1 h-1 rounded-full ${isSelected ? 'bg-cyan-400' : isRelated ? 'bg-cyan-400' : 'bg-slate-700'}`}></span>
              </div>

              {/* Related Linkage Badge */}
              {isRelated && !isSelected && (
                <div className="absolute top-1.5 inset-x-2 font-mono text-[8px] text-cyan-300 bg-cyan-950/80 border border-cyan-500/40 rounded px-1 py-0.5 animate-pulse text-center">
                  LINKED
                </div>
              )}

              {/* Centerpiece: Prominent, Big Authentic Tech Brand Logo inside glowing circle */}
              <div className="relative mt-3 mb-2 flex items-center justify-center">
                {/* Concentric Halo Arc */}
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isSelected
                      ? 'bg-slate-900/90 shadow-[0_0_20px_rgba(0,242,254,0.4)] ring-2'
                      : isRelated
                      ? 'bg-slate-900/80 shadow-[0_0_12px_rgba(0,242,254,0.25)] ring-1'
                      : 'bg-slate-900/50'
                  }`}
                  style={{
                    borderColor: isSelected || isRelated ? skill.brandColor : '#1e293b',
                    // @ts-ignore
                    ringColor: isSelected ? skill.brandColor : undefined,
                  }}
                >
                  <LogoComponent className="w-10 h-10 transition-transform duration-300 group-hover:scale-110 filter drop-shadow-md" />
                </div>

                {/* Status Dot */}
                <span
                  className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-chassis-950 ${
                    isSelected ? 'bg-cyan-400 animate-ping' : isRelated ? 'bg-cyan-400' : 'bg-emerald-400'
                  }`}
                ></span>
              </div>

              {/* Skill Tech Label */}
              <div className="w-full mt-1">
                <h4 className={`text-xs font-bold truncate ${isSelected ? 'text-cyan-300' : 'text-slate-100'}`}>
                  {skill.name}
                </h4>
                <div className="text-[9px] text-slate-500 uppercase tracking-tight mt-0.5">
                  {skill.tierLabel.split(':')[0]}
                </div>
              </div>

              {/* Key Metric / Verification Pill */}
              <div className="w-full mt-2 pt-2 border-t border-slate-800/80">
                <span className="inline-block px-1.5 py-0.5 rounded bg-slate-900/80 border border-slate-800 text-cyan-400 font-mono text-[9px] truncate max-w-full font-bold">
                  {skill.throughput || (skill.testsPassing ? `${skill.testsPassing} TESTS` : 'VERIFIED')}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Relational Inspection Console: Visual Architecture HUD with Connected Tech Badges */}
      <div className="p-6 rounded-xl border border-cyan-500/30 bg-chassis-900/90 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-full bg-cyber-grid opacity-25 pointer-events-none"></div>

        <div className="relative z-10 space-y-6">
          {/* Header Bar with Big Active Symbol & Telemetry */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-slate-950 border border-cyan-500/40 flex items-center justify-center shadow-[0_0_16px_rgba(0,242,254,0.2)]">
                <ActiveLogo className="w-9 h-9" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">INSPECTING_PRIMITIVE:</span>
                  <span className="text-lg text-cyan-300 font-bold">{activeSkill.name}</span>
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {activeSkill.tierLabel} // {activeSkill.tagline}
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-400 font-mono flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>HOVER OR CLICK ANY TECH TO RE-ROUTE SIGNAL BUS</span>
            </div>
          </div>

          {/* Connected Tech Badges and Verified Implementations */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Left: Connected Architectural Technologies with Official Logos */}
            <div className="md:col-span-6 space-y-3">
              <div className="text-xs text-slate-400 uppercase tracking-wider font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                <span>INTERCONNECTED TECHNOLOGIES & DEPENDENCY NODES:</span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {activeSkill.connectedSkillIds.map((cid) => {
                  const connNode = skillsTopologyNodes.find((s) => s.id === cid);
                  if (!connNode) return null;
                  const ConnLogo = getTechLogo(connNode.techKey);

                  return (
                    <button
                      key={cid}
                      onClick={() => handleCardClick(cid)}
                      className="px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-900 border border-cyan-500/30 hover:border-cyan-400 text-slate-200 hover:text-cyan-300 text-xs flex items-center gap-2 transition-all cursor-pointer shadow-sm hover:scale-105"
                    >
                      <ConnLogo className="w-4 h-4" />
                      <span className="font-bold">{connNode.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Where Proven in Production */}
            <div className="md:col-span-6 space-y-3">
              <div className="text-xs text-slate-400 uppercase tracking-wider font-bold flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>VERIFIED IN PRODUCTION RUNBOOKS:</span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {activeSkill.linkedCaseStudyIds.map((csId) => (
                  <a
                    key={csId}
                    href="#case-studies"
                    className="px-3.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-200 hover:text-cyan-300 text-xs flex items-center gap-2 transition-all shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="font-bold">{caseStudyNames[csId] || csId}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
