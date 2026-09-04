import React, { useState } from 'react';
import { RefreshCw, AlertTriangle, CheckCircle, XCircle, RotateCcw, Lock } from 'lucide-react';

interface LogItem {
  id: string;
  time: string;
  source: string;
  message: string;
  level: 'info' | 'success' | 'warn' | 'error';
}

export default function CasSimulator() {
  const [dbVersion, setDbVersion] = useState(1);
  const [gracePeriod, setGracePeriod] = useState(true);
  const [isSimulating, setIsSimulating] = useState(false);
  const [tab1Status, setTab1Status] = useState<'IDLE' | 'SENDING' | 'SUCCESS'>('IDLE');
  const [tab2Status, setTab2Status] = useState<'IDLE' | 'SENDING' | 'MISMATCH' | 'GRACE_RECOVERED' | 'REVOKED'>('IDLE');
  const [logs, setLogs] = useState<LogItem[]>([
    {
      id: 'init',
      time: '00:00.000',
      source: 'SESSION_STORE',
      message: 'Active session initialized with Token Version: 1',
      level: 'info',
    },
  ]);

  const addLog = (source: string, message: string, level: 'info' | 'success' | 'warn' | 'error') => {
    const now = new Date();
    const timeStr = `${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(now.getMilliseconds()).padStart(3, '0')}`;
    setLogs((prev) => [{ id: Math.random().toString(), time: timeStr, source, message, level }, ...prev.slice(0, 14)]);
  };

  const runSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setTab1Status('SENDING');
    setTab2Status('SENDING');
    addLog('CLIENT', 'Concurrent token refresh dispatched from Tab 1 and Tab 2 (both assert v1)', 'info');

    // Step 1: Tab 1 acquires row lock and evaluates CAS (t=300ms)
    setTimeout(() => {
      setTab1Status('SUCCESS');
      setDbVersion(2);
      addLog('DATABASE', 'Tab 1: UPDATE session SET version=2 WHERE version=1 -> affected: 1 (HTTP 200 OK)', 'success');

      // Step 2: Tab 2 reaches database (t=700ms)
      setTimeout(() => {
        if (gracePeriod) {
          setTab2Status('GRACE_RECOVERED');
          addLog('DATABASE', 'Tab 2: CAS failed (current version is 2). Evaluating 5s Grace Window...', 'warn');
          addLog('GRACE_GUARD', 'Grace period active (<5s): Tab 2 issued token version 2 without session revocation (HTTP 200 OK)', 'success');
        } else {
          setTab2Status('REVOKED');
          addLog('DATABASE', 'Tab 2: CAS failed (current version is 2). Grace period is OFF.', 'error');
          addLog('SECURITY', 'Potential token replay detected: Session invalidated for Tab 2 (HTTP 401 Unauthorized)', 'error');
        }
        setIsSimulating(false);
      }, 500);
    }, 400);
  };

  const handleReset = () => {
    setDbVersion(1);
    setTab1Status('IDLE');
    setTab2Status('IDLE');
    setIsSimulating(false);
    setLogs([
      {
        id: 'reset',
        time: '00:00.000',
        source: 'SESSION_STORE',
        message: 'Session state reset to Token Version: 1',
        level: 'info',
      },
    ]);
  };

  return (
    <div className="rounded-lg border border-slate-800 bg-chassis-900/90 shadow-2xl overflow-hidden font-mono text-xs">
      {/* Hardware Header */}
      <div className="px-4 py-3 bg-chassis-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
          <span className="font-bold text-slate-100 tracking-wide">CAS_TOKEN_ROTATOR</span>
          <span className="text-slate-500 text-[10px]">[ATOMIC_REFRESH]</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Grace Period Toggle */}
          <label className="flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer bg-slate-900 px-2 py-1 rounded border border-slate-800">
            <input
              type="checkbox"
              checked={gracePeriod}
              onChange={(e) => setGracePeriod(e.target.checked)}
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
            className="p-1 text-slate-400 hover:text-slate-200 disabled:opacity-50"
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
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/40 text-cyan-400 font-bold text-sm">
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

        {/* Action Trigger */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <p className="text-slate-400 font-sans text-xs">
            {gracePeriod
              ? '✓ Grace Period active: Tab 2 safely converges on v2 without logging out the user.'
              : '⚠ Grace Period off: Tab 2 triggers an immediate session invalidation race.'}
          </p>
          <button
            onClick={runSimulation}
            disabled={isSimulating}
            className="w-full sm:w-auto px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded shadow-[0_0_15px_rgba(0,242,254,0.3)] disabled:opacity-50 transition-all cursor-pointer whitespace-nowrap"
          >
            {isSimulating ? 'SIMULATING...' : 'SIMULATE 2 CONCURRENT REFRESHEs'}
          </button>
        </div>

        {/* Diagnostic Log Output */}
        <div className="rounded border border-slate-800 bg-chassis-950 p-3">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800/80 text-[10px] text-slate-400">
            <span>TERMINAL_DIAGNOSTICS_STREAM</span>
            <span className="text-cyan-400">{logs.length} EVENTS</span>
          </div>
          <div className="space-y-1 max-h-32 overflow-y-auto font-mono text-[11px]">
            {logs.map((log) => (
              <div key={log.id} className="flex items-start gap-2 leading-tight">
                <span className="text-slate-500 text-[10px] shrink-0">{log.time}</span>
                <span className="text-slate-400 font-bold text-[10px] shrink-0">[{log.source}]</span>
                <span
                  className={
                    log.level === 'success'
                      ? 'text-emerald-400'
                      : log.level === 'error'
                        ? 'text-rose-400'
                        : log.level === 'warn'
                          ? 'text-amber-400'
                          : 'text-slate-300'
                  }
                >
                  {log.message}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
