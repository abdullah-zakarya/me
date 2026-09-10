import React, { useState, useEffect, useRef } from 'react';
import { HandClose, HandReturn, HandEdit } from '../ui/WhiteboardIcons';
import { engineerProfile } from '../../data/profile';
import { playClickSound, playCommitSound } from '../../lib/audioSystem';

interface OutputLine {
  id: string;
  type: 'cmd' | 'info' | 'success' | 'warn' | 'error' | 'code';
  text: string;
}

export default function KernelConsole() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [output, setOutput] = useState<OutputLine[]>([
    { id: '1', type: 'info', text: 'WHITEBOARD DIAGNOSTIC SCRATCHPAD // [SESSION_01]' },
    { id: '2', type: 'info', text: 'Type "help" to display available architectural commands.' },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Global Keyboard listener for `~` and `Escape`
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        if (document.activeElement?.tagName !== 'INPUT' || document.activeElement === inputRef.current) {
          e.preventDefault();
          setIsOpen((prev) => !prev);
          playClickSound();
        }
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        playClickSound();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [output, isOpen]);

  const addLines = (lines: { type: OutputLine['type']; text: string }[]) => {
    setOutput((prev) => [
      ...prev,
      ...lines.map((l) => ({ id: Math.random().toString(), ...l })),
    ]);
  };

  const handleCommand = (cmdStr: string) => {
    const raw = cmdStr.trim();
    if (!raw) return;

    setHistory((prev) => [...prev, raw]);
    setHistoryIdx(-1);
    addLines([{ type: 'cmd', text: `engineer@whiteboard:~$ ${raw}` }]);
    playClickSound();

    const parts = raw.split(' ');
    const cmd = parts[0].toLowerCase();

    switch (cmd) {
      case 'help':
        addLines([
          { type: 'info', text: 'AVAILABLE WHITEBOARD COMMANDS:' },
          { type: 'code', text: '  whoami       - Systems engineer identity & architectural focus' },
          { type: 'code', text: '  skills       - Query architectural capabilities & runtime taxonomy' },
          { type: 'code', text: '  test-cas     - Execute multi-threaded CAS concurrency benchmark' },
          { type: 'code', text: '  download-cv  - Trigger direct download of Abdullah_Ahmed_Ali_CV.pdf' },
          { type: 'code', text: '  clear        - Clear console stdout buffer' },
          { type: 'code', text: '  exit         - Close diagnostic scratchpad' },
        ]);
        break;

      case 'whoami':
        addLines([
          { type: 'success', text: `NAME: ${engineerProfile.fullName}` },
          { type: 'info', text: `TITLE: ${engineerProfile.roleTitle}` },
          { type: 'info', text: `LOCATION: ${engineerProfile.location}` },
          { type: 'info', text: `CORE MISSION: ${engineerProfile.bioSummary}` },
          { type: 'code', text: `STATUS: ${engineerProfile.telemetry.status} | UPTIME: ${engineerProfile.telemetry.uptime}` },
        ]);
        break;

      case 'skills':
        addLines([
          { type: 'info', text: 'CORE ARCHITECTURAL STACK:' },
          { type: 'code', text: '  Language & Core: TypeScript (Strict AST), Node.js (Async Event Loop), Python' },
          { type: 'code', text: '  Data & State:    PostgreSQL (ACID, CAS), Redis (Distributed Locks)' },
          { type: 'code', text: '  Messaging:       RabbitMQ (AMQP 0-9-1 Topic Exchanges)' },
          { type: 'code', text: '  Infrastructure:  Docker, AWS S3, Cloudflare Edge' },
        ]);
        break;

      case 'test-cas':
        addLines([
          { type: 'warn', text: 'SPAWNING CONCURRENT ACTORS...' },
          { type: 'code', text: '  Worker #1 acquiring lock on record: TX_8901...' },
          { type: 'code', text: '  Worker #2 CAS race detected -> Retrying with exponential backoff...' },
          { type: 'success', text: '  CAS Version Incremented: 0x04 -> 0x05 | 0 Race Defects Verified ✓' },
        ]);
        playCommitSound();
        break;

      case 'download-cv':
        addLines([
          { type: 'success', text: `Downloading ${engineerProfile.cvFilename}...` },
        ]);
        window.open(engineerProfile.cvDownloadUrl, '_blank');
        break;

      case 'clear':
        setOutput([]);
        break;

      case 'exit':
        setIsOpen(false);
        break;

      default:
        addLines([
          { type: 'error', text: `Command not recognized: "${raw}". Type "help" for a list of commands.` },
        ]);
        break;
    }
  };

  const handleKeyDownInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
      setInputVal('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIdx + 1 < history.length ? historyIdx + 1 : historyIdx;
        setHistoryIdx(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx]);
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInputVal('');
      }
    }
  };

  return (
    <>
      {/* Floating Bottom Whiteboard Launcher Badge */}
      <div className="fixed bottom-4 right-4 z-40">
        <button
          onClick={() => {
            setIsOpen((prev) => !prev);
            playClickSound();
          }}
          className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border-2 border-slate-800 text-slate-900 text-xs font-display font-bold shadow-sketch hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all select-none cursor-pointer"
          title="Toggle Whiteboard Diagnostic Scratchpad (Press ~)"
        >
          <div className="relative flex items-center justify-center w-2.5 h-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-marker-blue opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-marker-blue"></span>
          </div>
          <span>PRESS [ ~ ] FOR SCRATCHPAD</span>
          <HandEdit className="w-3.5 h-3.5 text-marker-blue group-hover:rotate-12 transition-transform" />
        </button>
      </div>

      {/* Slide-Up Whiteboard Diagnostic Scratchpad Drawer */}
      {isOpen && (
        <div className="fixed inset-x-0 bottom-0 z-50 flex flex-col h-80 sm:h-96 bg-white border-t-2 border-slate-800 shadow-sketch-lg font-mono text-xs animate-in slide-in-from-bottom duration-200">
          {/* Top Scratchpad Control Ribbon */}
          <div className="flex items-center justify-between px-5 py-2.5 bg-slate-100 border-b-2 border-slate-800 text-xs text-slate-700">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400 border border-red-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 border border-yellow-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 border border-green-500"></span>
              </div>
              <span className="text-marker-blue font-display font-bold text-sm tracking-wide">
                WHITEBOARD_DIAGNOSTICS // SESSION_01
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-[10px] font-bold">
                ROOT ACTIVE
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-slate-500 hidden sm:inline text-xs font-hand text-sm">PRESS [ESC] OR [~] TO CLOSE</span>
              <button
                onClick={() => {
                  setIsOpen(false);
                  playClickSound();
                }}
                className="p-1 text-slate-500 hover:text-marker-red hover:bg-slate-200 rounded transition-colors"
                aria-label="Close scratchpad"
              >
                <HandClose className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Log Output Buffer */}
          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-1 text-xs leading-relaxed select-text bg-[#fafbfc]">
            {output.map((item) => (
              <div
                key={item.id}
                className={`font-mono ${
                  item.type === 'cmd'
                    ? 'text-marker-blue font-bold'
                    : item.type === 'success'
                    ? 'text-emerald-700 font-semibold'
                    : item.type === 'error'
                    ? 'text-red-700 font-semibold'
                    : item.type === 'warn'
                    ? 'text-amber-700 font-semibold'
                    : item.type === 'code'
                    ? 'text-slate-800'
                    : 'text-slate-600'
                }`}
              >
                {item.text}
              </div>
            ))}
          </div>

          {/* Active Input Line */}
          <div className="px-5 py-3 bg-white border-t-2 border-slate-200 flex items-center gap-2">
            <span className="text-marker-blue font-bold shrink-0">engineer@whiteboard:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDownInput}
              placeholder="type 'help', 'whoami', 'skills', 'test-cas', 'download-cv'..."
              className="w-full bg-transparent border-none outline-none text-slate-900 placeholder:text-slate-400 font-mono text-xs focus:ring-0"
              autoFocus
            />
            <button
              onClick={() => {
                handleCommand(inputVal);
                setInputVal('');
              }}
              className="p-1.5 rounded-lg bg-blue-100 text-marker-blue hover:bg-blue-200 transition-colors shrink-0"
              aria-label="Execute command"
            >
              <HandReturn className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
