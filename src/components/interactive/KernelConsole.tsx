import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X, CornerDownLeft } from 'lucide-react';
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
    { id: '1', type: 'info', text: 'CORE::ABDULLAH.SYS KERNEL DIAGNOSTICS SUBSYSTEM [TTY_01]' },
    { id: '2', type: 'info', text: 'Type "help" to display available diagnostic commands.' },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Global Keyboard listener for `~` and `Escape`
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        // Prevent typing the backtick into active input if toggling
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

  // Focus input when drawer opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Auto-scroll output to bottom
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
    addLines([{ type: 'cmd', text: `root@node0:~$ ${raw}` }]);
    playClickSound();

    const parts = raw.split(' ');
    const cmd = parts[0].toLowerCase();

    switch (cmd) {
      case 'help':
        addLines([
          { type: 'info', text: 'AVAILABLE KERNEL COMMANDS:' },
          { type: 'code', text: '  whoami       - Systems engineer identity & architectural focus' },
          { type: 'code', text: '  skills       - Query architectural capabilities & runtime taxonomy' },
          { type: 'code', text: '  test-cas     - Execute multi-threaded CAS concurrency benchmark' },
          { type: 'code', text: '  download-cv  - Trigger direct download of Abdullah_Ahmed_Ali_CV.pdf' },
          { type: 'code', text: '  clear        - Clear console stdout buffer' },
          { type: 'code', text: '  exit         - Close diagnostic console drawer' },
        ]);
        break;

      case 'whoami':
        addLines([
          { type: 'success', text: `NAME: ${engineerProfile.fullName}` },
          { type: 'info', text: `TITLE: ${engineerProfile.roleTitle}` },
          { type: 'info', text: `LOCATION: ${engineerProfile.location}` },
          { type: 'info', text: `CORE MISSION: ${engineerProfile.bioSummary}` },
          { type: 'code', text: `STATUS: ${engineerProfile.telemetry.status} | UPTIME: ${engineerProfile.telemetry.uptime} | BUS: AMQP_0_9_1` },
        ]);
        break;

      case 'skills':
        addLines([
          { type: 'info', text: 'ACTIVE ARCHITECTURAL TOPOLOGY NODES & CAPABILITIES:' },
          { type: 'code', text: '  [L1 CORE]       Node.js (EVENT_LOOP, CLUSTER_FORK), TypeScript (Strict AST)' },
          { type: 'code', text: '  [L2 STORAGE]    PostgreSQL (ACID, MVCC, Row Locks), Redis (REDLOCK, Pub/Sub)' },
          { type: 'code', text: '  [L2 CONCURRENCY]Atomic CAS (OCC, Conditional SQL, Grace Windows)' },
          { type: 'code', text: '  [L3 MESSAGING]  RabbitMQ (AMQP 0-9-1, Topic Exchanges, DLQ Quarantine)' },
          { type: 'code', text: '  [L4 ARCH]       Transactional Outbox, Clean Architecture, Polymorphic FSM' },
        ]);
        break;

      case 'download-cv':
        addLines([
          { type: 'info', text: 'Resolving ATS CV asset: /Abdullah_Ahmed_Ali_CV.pdf ...' },
          { type: 'success', text: 'HTTP 200 OK: Content-Type application/pdf [284 KB]' },
          { type: 'success', text: 'Dispatching download stream to client browser...' },
        ]);
        playCommitSound();
        // Trigger download
        const a = document.createElement('a');
        a.href = engineerProfile.cvDownloadUrl;
        a.download = engineerProfile.cvFilename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        break;

      case 'test-cas':
        addLines([
          { type: 'info', text: '[SIMULATION_ENGAGED] Spawning 10 concurrent worker threads asserting expectedVersion = 1...' },
          { type: 'warn', text: '[00:00.012] Thread 01 -> Acquires row lock -> CAS EVAL MATCH -> COMMITTED v2 (commit 0.8ms)' },
          { type: 'error', text: '[00:00.014] Thread 02 -> CAS EVAL MISMATCH (curr: 2, exp: 1) -> 400 Conflict' },
          { type: 'warn', text: '[00:00.019] Thread 02 -> Exponential backoff jitter (5ms) -> Re-reads v2 -> COMMITTED v3' },
          { type: 'error', text: '[00:00.021] Threads 03-10 -> CAS contention queued in Redis mutex ring buffer' },
          { type: 'info', text: '[00:00.048] Threads 03-10 sequentially drained & committed (v4..v11) via OCC pipelining' },
          { type: 'success', text: '[VERIFICATION] 10/10 threads converged. 0 race condition oversells. 100% ACID consistency.' },
        ]);
        playCommitSound();
        break;

      case 'clear':
        setOutput([]);
        break;

      case 'exit':
      case 'quit':
        setIsOpen(false);
        break;

      default:
        addLines([
          { type: 'error', text: `bash: command not found: "${cmd}". Type "help" for valid diagnostic commands.` },
        ]);
        break;
    }
  };

  const handleKeyDownInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
      setInputVal('');
    } else if (e.key === 'ArrowUp') {
      if (history.length > 0) {
        const nextIdx = historyIdx + 1 < history.length ? historyIdx + 1 : historyIdx;
        setHistoryIdx(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx] || '');
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx] || '');
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInputVal('');
      }
    }
  };

  return (
    <>
      {/* Floating Bottom Cue / Dock Indicator */}
      <div className="fixed bottom-4 right-4 z-40">
        <button
          onClick={() => {
            setIsOpen((prev) => !prev);
            playClickSound();
          }}
          className="group flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/90 hover:bg-slate-900 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 font-mono text-xs shadow-[0_0_20px_rgba(0,242,254,0.2)] hover:shadow-[0_0_25px_rgba(0,242,254,0.4)] transition-all cursor-pointer backdrop-blur-md"
          title="Toggle Kernel Diagnostic Console (Press ~)"
        >
          <div className="relative flex items-center justify-center w-2.5 h-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-400"></span>
          </div>
          <span className="font-bold tracking-tight">PRESS [ ~ ] OR CLICK TO INITIALIZE KERNEL CONSOLE</span>
          <Terminal className="w-3.5 h-3.5 text-cyan-400 group-hover:rotate-12 transition-transform" />
        </button>
      </div>

      {/* Slide-Up Diagnostic Console Drawer */}
      {isOpen && (
        <div className="fixed inset-x-0 bottom-0 z-50 flex flex-col h-80 sm:h-96 bg-[#06090e]/95 backdrop-blur-xl border-t-2 border-cyan-500/50 shadow-[0_-10px_35px_rgba(0,242,254,0.25)] font-mono text-xs animate-in slide-in-from-bottom duration-200">
          {/* Top Chassis Control Ribbon */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950 border-b border-slate-800 text-[11px] text-slate-400">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
              </div>
              <span className="text-cyan-300 font-bold tracking-wide">
                KERNEL_DIAGNOSTICS_SUBSYSTEM // v2.6.4 [TTY_SESSION_01]
              </span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold">
                ROOT ACCESS GRANTED
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-slate-500 hidden sm:inline text-[10px]">PRESS [ESC] OR [~] TO CLOSE</span>
              <button
                onClick={() => {
                  setIsOpen(false);
                  playClickSound();
                }}
                className="p-1 text-slate-400 hover:text-rose-400 hover:bg-slate-900 rounded transition-colors"
                aria-label="Close terminal console"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Terminal Log Output Buffer */}
          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-1 text-[12px] leading-relaxed select-text">
            {output.map((item) => (
              <div
                key={item.id}
                className={`font-mono ${
                  item.type === 'cmd'
                    ? 'text-cyan-300 font-bold'
                    : item.type === 'success'
                    ? 'text-emerald-400'
                    : item.type === 'error'
                    ? 'text-rose-400'
                    : item.type === 'warn'
                    ? 'text-amber-400'
                    : item.type === 'code'
                    ? 'text-slate-300'
                    : 'text-slate-400'
                }`}
              >
                {item.text}
              </div>
            ))}
          </div>

          {/* Terminal Active Input Line */}
          <div className="px-4 py-2.5 bg-slate-950/80 border-t border-slate-800/80 flex items-center gap-2">
            <span className="text-cyan-400 font-bold shrink-0">root@node0:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDownInput}
              placeholder="type 'help', 'whoami', 'skills', 'test-cas', 'download-cv'..."
              className="w-full bg-transparent border-none outline-none text-slate-100 placeholder:text-slate-600 font-mono text-xs focus:ring-0"
              autoFocus
            />
            <button
              onClick={() => {
                handleCommand(inputVal);
                setInputVal('');
              }}
              className="p-1 rounded bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 transition-colors shrink-0"
              aria-label="Execute command"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
