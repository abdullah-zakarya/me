import React, { useState } from 'react';
import {
  TypeScriptLogo,
  NodeJsLogo,
  RabbitMQLogo,
  RedisLogo,
  PostgreSQLLogo,
  DockerLogo,
} from '../ui/TechLogos';
import { playClickSound, playPacketSound } from '../../lib/audioSystem';

interface StackNode {
  id: string;
  name: string;
  role: string;
  color: string;
  Logo: React.FC<{ className?: string }>;
}

const primaryStack: StackNode[] = [
  { id: 'typescript', name: 'TypeScript', role: 'Domain Logic', color: '#3178C6', Logo: TypeScriptLogo },
  { id: 'nodejs', name: 'Node.js', role: 'Event Loop', color: '#5FA04E', Logo: NodeJsLogo },
  { id: 'rabbitmq', name: 'RabbitMQ', role: 'AMQP Broker', color: '#FF6600', Logo: RabbitMQLogo },
  { id: 'redis', name: 'Redis', role: 'Mutex & Cache', color: '#DC382D', Logo: RedisLogo },
  { id: 'postgres', name: 'PostgreSQL', role: 'ACID Relational', color: '#336791', Logo: PostgreSQLLogo },
  { id: 'docker', name: 'Docker', role: 'Containers', color: '#2496ED', Logo: DockerLogo },
];

export default function TechHighway() {
  const [activeId, setActiveId] = useState<string>('rabbitmq');

  const handleNodeClick = (id: string) => {
    setActiveId(id);
    playClickSound();
    playPacketSound();
    window.dispatchEvent(
      new CustomEvent('bus:pulse', {
        detail: { skillId: id, source: 'TECH_HIGHWAY' },
      })
    );
  };

  return (
    <div className="w-full relative py-3 select-none">
      {/* Visual Header Ribbon */}
      <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
        <div className="flex items-center gap-2 font-display font-bold text-marker-blue text-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-marker-blue animate-pulse"></span>
          <span>WHITEBOARD PIPELINE // CORE RUNTIME FABRIC</span>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 font-hand font-bold text-xs text-slate-500">
          <span>FLOW VELOCITY:</span>
          <span className="text-emerald-600">60 FPS ACTIVE</span>
        </div>
      </div>

      {/* Main Interactive Whiteboard Conduit Bar */}
      <div className="relative rounded-2xl border-2 border-slate-800 bg-white p-4 shadow-sketch overflow-x-auto">
        {/* Animated Hand-Drawn Background Flow Line */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center">
          <svg className="w-full h-12" preserveAspectRatio="none" viewBox="0 0 600 40">
            <line x1="40" y1="20" x2="560" y2="20" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="6 6" />
            <line
              x1="40"
              y1="20"
              x2="560"
              y2="20"
              stroke="#2563eb"
              strokeWidth="2.5"
              className="marker-flow-active opacity-70"
            />
          </svg>
        </div>

        {/* Nodes Row: Hand-Drawn Whiteboard Large Frameless Tech Items */}
        <div className="relative z-10 flex items-center justify-between min-w-[520px] gap-2">
          {primaryStack.map((node, index) => {
            const isActive = activeId === node.id;
            const Logo = node.Logo;

            return (
              <React.Fragment key={node.id}>
                {/* Individual Tech Item */}
                <div
                  onClick={() => handleNodeClick(node.id)}
                  className="flex flex-col items-center group cursor-pointer transition-all duration-200"
                >
                  {/* Frameless Large Tech Item - Drawn as Big as the Frame, Without Any Box */}
                  <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
                    <Logo
                      className={`w-12 h-12 sm:w-14 sm:h-14 transition-all duration-200 filter drop-shadow-md group-hover:scale-115 ${
                        isActive
                          ? 'scale-110 -translate-y-1 drop-shadow-lg'
                          : 'opacity-90 group-hover:opacity-100'
                      }`}
                    />

                    {/* Active Ping Stamp */}
                    {isActive && (
                      <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 pointer-events-none">
                        <span
                          className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                          style={{ backgroundColor: node.color }}
                        ></span>
                        <span
                          className="relative inline-flex rounded-full h-3.5 w-3.5 border-2 border-white"
                          style={{ backgroundColor: node.color }}
                        ></span>
                      </span>
                    )}
                  </div>

                  {/* Clean Handwritten Label Underneath */}
                  <div className="mt-2 text-center">
                    <div
                      className={`text-xs font-display font-bold transition-colors ${
                        isActive ? 'text-marker-blue' : 'text-slate-800 group-hover:text-marker-blue'
                      }`}
                    >
                      {node.name}
                    </div>
                    <div className="text-[11px] text-slate-500 font-sans tracking-tight hidden sm:block">
                      {node.role}
                    </div>
                  </div>
                </div>

                {/* Hand-Drawn Wavy Arrow Connector between nodes */}
                {index < primaryStack.length - 1 && (
                  <div className="flex items-center text-slate-400 font-bold text-lg select-none px-1 animate-pulse">
                    ➔
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
