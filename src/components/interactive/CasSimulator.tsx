import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, CheckCircle, XCircle, RotateCcw, Lock, Terminal } from 'lucide-react';
import { playClickSound, playCommitSound } from '../../lib/audioSystem';

interface SqlLogItem {
  id: string;
  time: string;
  type: 'tx' | 'sql' | 'cas' | 'commit' | 'conflict' | 'info';
  content: string;
}

export default function CasSimulator() {
  const [dbVersion, setDbVersion] = useState(1);
  const [gracePeriod, setGracePeriod] = useState(true);
  const [isSimulating, setIsSimulating] = useState(false);
  const [tab1Status, setTab1Status] = useState<'IDLE' | 'SENDING' | 'SUCCESS'>('IDLE');
  const [tab2Status, setTab2Status] = useState<'IDLE' | 'SENDING' | 'MISMATCH' | 'GRACE_RECOVERED' | 'REVOKED'>('IDLE');
  const [jitterActive, setJitterActive] = useState(false);
  const [latencyMs, setLatencyMs] = useState(12);

  const [logs, setLogs] = useState<SqlLogItem[]>([
    {
      id: 'init-1',
      time: '00:00.000',
      type: 'info',
      content: 'SESSION_STORE: Initialized with Token Version = 1 (State: IDLE, isolation: READ COMMITTED)',
    },
  ]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number | null>(null);
  const phaseRef = useRef(0);
  const jitterFactorRef = useRef(0); // 0 = equilibrium sine, 1 = maximum erratic jitter

  // 60FPS Micro-Canvas Oscilloscope Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let targetJitter = jitterActive ? 1.0 : 0.0;

    const render = () => {
      targetJitter = jitterActive ? 1.0 : 0.0;
      // Smooth interpolation toward target jitter
      jitterFactorRef.current += (targetJitter - jitterFactorRef.current) * 0.12;
      phaseRef.current += 0.08 + jitterFactorRef.current * 0.25;

      const width = canvas.width;
      const height = canvas.height;
      const midY = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Background oscilloscope baseline
      ctx.strokeStyle = 'rgba(22, 31, 48, 0.6)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Dynamic waveform
      ctx.beginPath();
      ctx.lineWidth = 1.75;
      ctx.strokeStyle = jitterFactorRef.current > 0.4 ? '#f59e0b' : jitterFactorRef.current > 0.15 ? '#00f2fe' : '#22c55e';

      for (let x = 0; x < width; x++) {
        const normX = x / width;
        // Base equilibrium sine wave
        const baseSine = Math.sin(normX * Math.PI * 4 + phaseRef.current) * 6;
        // High frequency erratic jitter noise
        const noise = (Math.random() - 0.5) * 14 * jitterFactorRef.current;
        const spike = Math.sin(normX * 18 + phaseRef.current * 2) * 5 * jitterFactorRef.current;

        const y = midY + baseSine + noise + spike;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [jitterActive]);

  const addLog = (type: SqlLogItem['type'], content: string) => {
    const now = new Date();
    const timeStr = `${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(now.getMilliseconds()).padStart(3, '0')}`;
    setLogs((prev) => [{ id: Math.random().toString(), time: timeStr, type, content }, ...prev.slice(0, 14)]);
  };

  const runSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setJitterActive(true);
    setLatencyMs(138);
    playClickSound();

    setTab1Status('SENDING');
    setTab2Status('SENDING');

    addLog('tx', 'TX_START (isolation: READ COMMITTED) -- Spawning concurrent client threads');
    addLog('sql', '-- Thread A: UPDATE session_tokens SET version = 2 WHERE user_id = 1 AND version = 1;');
    addLog('sql', '-- Thread B: UPDATE session_tokens SET version = 2 WHERE user_id = 1 AND version = 1;');

    // Step 1: Thread A acquires row lock and evaluates CAS (t=350ms)
    setTimeout(() => {
      setTab1Status('SUCCESS');
      setDbVersion(2);
      addLog('cas', 'CAS EVAL: expectedVersion == 1 [MATCH] (Thread A acquired row lock)');
      addLog('commit', 'RETURNING: currentVersion = 2 (commit 1.2ms) -> Thread A: HTTP 200 OK');
      playCommitSound();

      // Step 2: Thread B reaches database after commit (t=750ms)
      setTimeout(() => {
        if (gracePeriod) {
          setTab2Status('GRACE_RECOVERED');
          setLatencyMs(24);
          addLog('cas', 'CAS EVAL: expectedVersion == 1 [MISMATCH: currentVersion is 2]');
          addLog('info', '-- Grace Window Active (<5000ms): Token v2 propagated without session revocation');
          addLog('commit', 'RETURNING: currentVersion = 2 (grace recovery) -> Thread B: HTTP 200 OK');
        } else {
          setTab2Status('REVOKED');
          setLatencyMs(140);
          addLog('conflict', '-- Thread B: UPDATE affected: 0 (ROWS: 0) -> 409 CONFLICT / 401 UNAUTHORIZED');
          addLog('conflict', 'SECURITY_DEFECT: Token replay anomaly detected -> Session invalidated for Thread B');
        }
        setJitterActive(false);
        setIsSimulating(false);
      }, 500);
    }, 400);
  };

  const handleReset = () => {
    setDbVersion(1);
    setTab1Status('IDLE');
    setTab2Status('IDLE');
    setIsSimulating(false);
    setJitterActive(false);
    setLatencyMs(12);
    playClickSound();
    setLogs([
      {
        id: 'reset',
        time: '00:00.000',
        type: 'info',
        content: 'SESSION_STORE: Session state reset to Token Version = 1 (State: IDLE)',
      },
    ]);
  };

  return (
    <div className="rounded-lg border border-slate-800 bg-chassis-900/90 shadow-2xl overflow-hidden font-mono text-xs select-none">
      {/* Hardware Header */}
      <div className="px-4 py-3 bg-chassis-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
          <span className="font-bold text-slate-100 tracking-wide">CAS_TOKEN_ROTATOR</span>
          <span className="text-slate-500 text-[10px]">[ATOMIC_REFRESH]</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Grace Period Toggle */}
          <label className="flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
            <input
              type="checkbox"
              checked={gracePeriod}
              onChange={(e) => {
                setGracePeriod(e.target.checked);
                playClickSound();
              }}
              disabled={isSimulating}
              className="accent-cyan-400 rounded cursor-pointer"
            />
            <span>Grace Window (5s)</span>
          </label>

          {/* Reset Button */}
          <button
            onClick={handleReset}
            disabled={isSimulating}
            aria-label="Reset simulation"
            className="p-1 text-slate-400 hover:text-slate-200 disabled:opacity-50 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Visual Workspace */}
      <div className="p-4 sm:p-6 space-y-6">
        {/* DB Version Core Indicator */}
        <div className="p-3 rounded bg-chassis-950 border border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-cyan-400" />
            <span className="text-slate-300 font-semibold">DATABASE TOKEN RECORD:</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-500">CURRENT_VERSION:</span>
            <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/40 text-cyan-400 font-bold text-sm">
              v{dbVersion}
            </span>
          </div>
        </div>

        {/* Visual Circuit Bus Conduits */}
        <div className="relative w-full h-16 bg-[#06090e] rounded border border-slate-800/80 overflow-hidden">
          <svg viewBox="0 0 500 64" className="w-full h-full" preserveAspectRatio="none">
            {/* Tab 1 Circuit Path */}
            <path
              d="M 125 10 L 125 32 L 250 32"
              fill="none"
              stroke={tab1Status === 'SUCCESS' ? '#22c55e' : tab1Status === 'SENDING' ? '#00f2fe' : '#1e293b'}
              strokeWidth="2.5"
              className={tab1Status === 'SENDING' ? 'bus-trace-active' : ''}
            />
            {/* Tab 2 Circuit Path */}
            <path
              d="M 375 10 L 375 32 L 250 32"
              fill="none"
              stroke={
                tab2Status === 'GRACE_RECOVERED'
                  ? '#38bdf8'
                  : tab2Status === 'REVOKED'
                  ? '#f43f5e'
                  : tab2Status === 'SENDING'
                  ? '#00f2fe'
                  : '#1e293b'
              }
              strokeWidth="2.5"
              className={tab2Status === 'SENDING' ? 'bus-trace-active' : ''}
            />

            {/* Central CAS Lock Node */}
            <circle cx="250" cy="32" r="8" fill="#0b101b" stroke={dbVersion === 2 ? '#22c55e' : '#00f2fe'} strokeWidth="2" />
            <circle cx="250" cy="32" r="3" fill={dbVersion === 2 ? '#22c55e' : '#00f2fe'} />

            {/* Terminal Points */}
            <circle cx="125" cy="10" r="4" fill="#3b82f6" />
            <circle cx="375" cy="10" r="4" fill="#a855f7" />
          </svg>
          <div className="absolute inset-x-0 bottom-1 flex justify-between px-6 text-[9px] text-slate-500 font-mono pointer-events-none">
            <span>CONDUIT_TAB_1</span>
            <span className="text-cyan-400 font-bold">CAS_ROW_MUTEX</span>
            <span>CONDUIT_TAB_2</span>
          </div>
        </div>

        {/* Concurrency Lanes: Tab 1 vs Tab 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Lane 1: Browser Tab 1 */}
          <div className="p-4 rounded border border-slate-800 bg-chassis-950/60 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                BROWSER_TAB_01
              </span>
              <span className="text-[10px] text-slate-500">Asserts: expectedVersion = 1</span>
            </div>

            <div className="h-14 rounded border border-slate-800/80 bg-chassis-900/60 flex items-center justify-center p-2 text-center">
              {tab1Status === 'IDLE' && <span className="text-slate-500">Awaiting trigger...</span>}
              {tab1Status === 'SENDING' && (
                <span className="text-cyan-400 flex items-center gap-1.5 animate-pulse">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Acquired row lock...
                </span>
              )}
              {tab1Status === 'SUCCESS' && (
                <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" /> CAS Committed: v2 (HTTP 200 OK)
                </span>
              )}
            </div>
          </div>

          {/* Lane 2: Browser Tab 2 */}
          <div className="p-4 rounded border border-slate-800 bg-chassis-950/60 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                BROWSER_TAB_02
              </span>
              <span className="text-[10px] text-slate-500">Asserts: expectedVersion = 1</span>
            </div>

            <div className="h-14 rounded border border-slate-800/80 bg-chassis-900/60 flex items-center justify-center p-2 text-center">
              {tab2Status === 'IDLE' && <span className="text-slate-500">Awaiting trigger...</span>}
              {tab2Status === 'SENDING' && (
                <span className="text-cyan-400 flex items-center gap-1.5 animate-pulse">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Evaluating row lock...
                </span>
              )}
              {tab2Status === 'GRACE_RECOVERED' && (
                <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" /> Grace Window Converged: v2 (HTTP 200)
                </span>
              )}
              {tab2Status === 'REVOKED' && (
                <span className="text-rose-400 font-semibold flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" /> Session Revoked (HTTP 401 Re-Auth)
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action Trigger with Integrated 60fps Micro-Canvas Oscilloscope */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 p-3.5 rounded bg-chassis-950 border border-slate-800">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* 60fps Real-Time Micro-Canvas Oscilloscope */}
            <div className="flex flex-col items-center gap-1">
              <div className="w-28 h-8 rounded bg-[#06090e] border border-slate-800 overflow-hidden relative shadow-inner">
                <canvas ref={canvasRef} width={112} height={32} className="w-full h-full block" />
              </div>
              <span className="text-[9px] text-slate-500 font-mono">
                {jitterActive ? (
                  <span className="text-amber-400 animate-pulse font-bold">JITTER: {latencyMs}ms</span>
                ) : (
                  <span className="text-emerald-400">EQUILIBRIUM: 12ms</span>
                )}
              </span>
            </div>

            <p className="text-slate-400 font-sans text-xs max-w-sm">
              {gracePeriod
                ? '✓ Grace Period active: Tab 2 safely converges on v2 without logging out the user.'
                : '⚠ Grace Period off: Tab 2 triggers an immediate session invalidation race.'}
            </p>
          </div>

          <button
            onClick={runSimulation}
            disabled={isSimulating}
            className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-cyan-400 hover:from-cyan-400 hover:to-cyan-300 text-slate-950 font-bold rounded shadow-[0_0_15px_rgba(0,242,254,0.3)] disabled:opacity-50 transition-all cursor-pointer whitespace-nowrap"
          >
            {isSimulating ? 'EVALUATING CAS LOCKS...' : 'SIMULATE CONCURRENT REFRESHES'}
          </button>
        </div>

        {/* Real-Time Syntax-Highlighted SQL & Execution Diagnostics Stream */}
        <div className="rounded border border-slate-800 bg-chassis-950 overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2 bg-slate-950/80 border-b border-slate-800 text-[10px] text-slate-400">
            <span className="flex items-center gap-1.5 font-bold text-slate-300">
              <Terminal className="w-3 h-3 text-cyan-400" />
              TERMINAL_DIAGNOSTICS_STREAM // RAW_SQL_EXECUTION
            </span>
            <span className="text-cyan-400 font-bold">{logs.length} EVENTS RECORDED</span>
          </div>

          <div className="p-3 space-y-1.5 max-h-40 overflow-y-auto font-mono text-[11px] leading-relaxed bg-[#06090e]">
            {logs.map((log) => (
              <div key={log.id} className="flex items-start gap-2">
                <span className="text-slate-600 text-[10px] shrink-0">[{log.time}]</span>
                <div className="flex-1">
                  {log.type === 'tx' && (
                    <span className="text-cyan-300 font-bold">{log.content}</span>
                  )}
                  {log.type === 'sql' && (
                    <span className="text-blue-300">
                      <span className="text-slate-500 mr-1">SQL&gt;</span>
                      {log.content}
                    </span>
                  )}
                  {log.type === 'cas' && (
                    <span className="text-amber-300 font-semibold">{log.content}</span>
                  )}
                  {log.type === 'commit' && (
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <span>✓</span> {log.content}
                    </span>
                  )}
                  {log.type === 'conflict' && (
                    <span className="text-rose-400 font-bold">{log.content}</span>
                  )}
                  {log.type === 'info' && (
                    <span className="text-slate-400">{log.content}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
