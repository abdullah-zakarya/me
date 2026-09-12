import React, { useState } from 'react';
import {
  HandArrowUpRight,
  HandCheckCircle,
  HandZap,
} from '../ui/WhiteboardIcons';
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
    <div className="space-y-8 font-sans select-none">
      {/* Tier Filter Ribbon & Live Whiteboard Status */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 border-slate-200">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setSelectedTier('all');
              playClickSound();
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-display font-bold transition-all duration-200 border-2 cursor-pointer shadow-sm ${
              selectedTier === 'all'
                ? 'bg-marker-blue text-white border-marker-blue shadow-sketch-blue'
                : 'bg-white text-slate-700 hover:text-marker-black border-slate-300'
            }`}
          >
            [ALL TIERS]
          </button>

          {skillTiers.map((t) => (
            <button
              key={t.tier}
              onClick={() => {
                setSelectedTier(t.tier);
                playClickSound();
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-display font-bold transition-all duration-200 border-2 cursor-pointer shadow-sm ${
                selectedTier === t.tier
                  ? 'bg-marker-blue text-white border-marker-blue shadow-sketch-blue'
                  : 'bg-white text-slate-700 hover:text-marker-black border-slate-300'
              }`}
            >
              L0{t.tier}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-display">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-marker-blue shadow-xs"></span>
            <span className="text-slate-800 font-bold">Active Focus</span>
          </div>
          <span className="text-slate-300">|</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-xs"></span>
            <span className="text-emerald-800 font-bold">Linked Bus Node</span>
          </div>
          <span className="text-slate-300">|</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-slate-400"></span>
            <span className="text-slate-500 font-bold">Topology Node</span>
          </div>
        </div>
      </div>

      {/* Visual Tech Grid: Hand-Drawn Whiteboard Sticky Notes */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredSkills.map((skill) => {
          const LogoComponent = getTechLogo(skill.techKey);
          const isSelected = activeSkill.id === skill.id;
          const isRelated = isConnected(skill.id);
          const isDimmed = !isSelected && !isRelated;
          const metricDisplay = skill.throughput || (skill.testsPassing ? `${skill.testsPassing} TESTS` : 'VERIFIED');

          return (
            <div
              key={skill.id}
              onClick={() => handleCardClick(skill.id)}
              onMouseEnter={() => handleCardHover(skill.id)}
              onMouseLeave={() => setHoveredSkillId(null)}
              className={`group relative p-4 rounded-2xl flex flex-col items-center justify-between text-center transition-all duration-200 cursor-pointer overflow-hidden border-2 hover-sketch ${
                isSelected
                  ? 'bg-blue-50/90 border-marker-blue shadow-sketch-blue scale-105 z-20'
                  : isRelated
                  ? 'bg-emerald-50/90 border-emerald-500 shadow-sketch-green z-10'
                  : isDimmed
                  ? 'bg-white/80 border-slate-200 opacity-60 hover:opacity-100 hover:border-slate-400 hover:scale-102'
                  : 'bg-white border-slate-700 shadow-sm'
              }`}
            >
              {/* Linked Badge if related */}
              {isRelated && !isSelected && (
                <div className="absolute top-1.5 inset-x-2 font-display text-[9px] text-emerald-800 bg-emerald-100 border border-emerald-300 rounded-full px-1 py-0.5 animate-pulse text-center font-bold">
                  ➔ LINKED NODE
                </div>
              )}

              {/* Centerpiece Brand Logo - Frameless Large Whiteboard Drawing */}
              <div className="relative mt-2 mb-2 flex items-center justify-center">
                <LogoComponent className="w-14 h-14 sm:w-16 sm:h-16 transition-all duration-200 group-hover:scale-115 filter drop-shadow-md" />

                {/* Status Dot */}
                <span
                  className={`absolute -bottom-1 right-2 w-3 h-3 rounded-full border-2 border-white ${
                    isSelected ? 'bg-marker-blue animate-ping' : isRelated ? 'bg-emerald-500' : 'bg-slate-400'
                  }`}
                ></span>
              </div>

              {/* Skill Tech Label */}
              <div className="w-full mt-1">
                <h4 className={`text-xs font-display font-bold truncate ${isSelected ? 'text-marker-blue' : 'text-slate-900'}`} title={skill.name}>
                  {skill.name}
                </h4>
                <div className="text-[10px] text-slate-500 font-sans uppercase tracking-tight mt-0.5">
                  {skill.tierLabel.split(':')[0]}
                </div>
              </div>

              {/* Key Metric / Verification Pill */}
              <div className="w-full mt-2 pt-2 border-t border-slate-200" title={`${skill.name}: ${skill.tagline}`}>
                <span
                  className="inline-block w-full px-1.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-700 font-mono text-[9px] truncate text-center font-bold"
                  title={metricDisplay}
                >
                  {metricDisplay}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Relational Inspection Console: Whiteboard Scratchpad */}
      <div className="p-6 rounded-2xl border-2 border-slate-800 bg-white shadow-sketch-lg relative overflow-hidden">
        <div className="relative z-10 space-y-6">
          {/* Header Bar with Active Tech Details */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 border-slate-200">
            <div className="flex items-center gap-4">
              {/* Large Frameless Active Tech Drawing */}
              <div className="flex items-center justify-center">
                <ActiveLogo className="w-14 h-14 sm:w-16 sm:h-16 filter drop-shadow-md transition-transform hover:scale-110" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-marker-blue animate-pulse"></span>
                  <span className="text-xs text-slate-500 font-display font-bold uppercase tracking-wider">INSPECTING:</span>
                  <span className="text-xl text-marker-blue font-display font-bold">{activeSkill.name}</span>
                </div>
                <div className="text-xs text-slate-600 font-sans mt-0.5">
                  {activeSkill.tierLabel} // {activeSkill.tagline}
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-600 font-hand text-sm flex items-center gap-1.5">
              <HandZap className="w-4 h-4 text-marker-blue" />
              <span>Hover or click any node to re-route whiteboard signal</span>
            </div>
          </div>

          {/* Connected Tech Badges and Verified Implementations */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Left: Connected Architectural Technologies */}
            <div className="md:col-span-6 space-y-3">
              <div className="text-xs text-slate-700 uppercase tracking-wider font-display font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-marker-blue"></span>
                <span>INTERCONNECTED TECHNOLOGIES:</span>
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
                      className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border-2 border-slate-700 hover:border-marker-blue text-slate-800 hover:text-marker-blue text-xs flex items-center gap-2 transition-all cursor-pointer shadow-sm hover:scale-105"
                    >
                      <ConnLogo className="w-5 h-5" />
                      <span className="font-display font-bold">{connNode.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Where Proven in Production */}
            <div className="md:col-span-6 space-y-3">
              <div className="text-xs text-slate-700 uppercase tracking-wider font-display font-bold flex items-center gap-2">
                <HandCheckCircle className="w-4 h-4 text-emerald-600" />
                <span>VERIFIED IN RUNBOOKS:</span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {activeSkill.linkedCaseStudyIds.map((csId) => (
                  <a
                    key={csId}
                    href="#case-studies"
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border-2 border-emerald-300 text-emerald-950 text-xs flex items-center gap-2 transition-all shadow-sm font-display font-bold"
                  >
                    <HandCheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>{caseStudyNames[csId] || csId}</span>
                    <HandArrowUpRight className="w-3.5 h-3.5 text-emerald-700" />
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
