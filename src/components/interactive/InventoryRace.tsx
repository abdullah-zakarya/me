import React, { useState } from 'react';
import { ShoppingCart, AlertOctagon, CheckCircle2, XCircle, RotateCcw, Database, Terminal } from 'lucide-react';
import { playClickSound, playCommitSound, playTripHum } from '../../lib/audioSystem';

interface SqlLog {
  id: string;
  time: string;
  type: 'tx' | 'sql' | 'ok' | 'fail' | 'info';
  content: string;
}

export default function InventoryRace() {
  const [mode, setMode] = useState<'NAIVE' | 'ATOMIC'>('ATOMIC');
  const [stock, setStock] = useState(1);
  const [isRacing, setIsRacing] = useState(false);
  const [userAStatus, setUserAStatus] = useState<'IDLE' | 'READING' | 'FULFILLED' | 'REJECTED'>('IDLE');
  const [userBStatus, setUserBStatus] = useState<'IDLE' | 'READING' | 'FULFILLED' | 'REJECTED'>('IDLE');
  const [outcome, setOutcome] = useState<string | null>(null);
  const [logs, setLogs] = useState<SqlLog[]>([
    {
      id: 'init-inv',
      time: '00:00.000',
      type: 'info',
      content: 'INVENTORY_STORE: SKU RTX-4090 initialized with stock = 1 (Mode: ATOMIC_SQL)',
    },
  ]);

  const addLog = (type: SqlLog['type'], content: string) => {
    const now = new Date();
    const timeStr = `${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(now.getMilliseconds()).padStart(3, '0')}`;
    setLogs((prev) => [{ id: Math.random().toString(), time: timeStr, type, content }, ...prev.slice(0, 10)]);
  };

  const runRace = () => {
    if (isRacing) return;
    setIsRacing(true);
    setStock(1);
    setUserAStatus('READING');
    setUserBStatus('READING');
    setOutcome(null);
    playClickSound();

    addLog('tx', `TX_START (isolation: READ COMMITTED) -- Spawning concurrent checkout threads (mode: ${mode})`);

    if (mode === 'NAIVE') {
      addLog('sql', '-- Thread A: SELECT stock FROM products WHERE id = 1; -> Reads: 1');
      addLog('sql', '-- Thread B: SELECT stock FROM products WHERE id = 1; -> Reads: 1');

      // Both read stock = 1 concurrently
      setTimeout(() => {
        // Both write stock = 0 simultaneously, resulting in double fulfillment and -1 stock
        setUserAStatus('FULFILLED');
        setUserBStatus('FULFILLED');
        setStock(-1);
        playTripHum();
        addLog('sql', '-- Thread A: UPDATE products SET stock = stock - 1 WHERE id = 1; (ROWS: 1) -> OK');
        addLog('sql', '-- Thread B: UPDATE products SET stock = stock - 1 WHERE id = 1; (ROWS: 1) -> OK');
        addLog('fail', 'ANOMALY: Both transactions committed unconditionally. Final stock = -1 (OVERSELL DEFECT)');
        setOutcome('CRITICAL DEFECT: Race condition allowed 2 orders for 1 inventory item. Final stock is -1 (Oversold).');
        setIsRacing(false);
      }, 700);
    } else {
      // Atomic mode: SQL conditional decrement
      addLog('sql', '-- Thread A: UPDATE products SET stock = stock - 1 WHERE id = 1 AND stock >= 1;');
      addLog('sql', '-- Thread B: UPDATE products SET stock = stock - 1 WHERE id = 1 AND stock >= 1;');

      setTimeout(() => {
        // User A succeeds first
        setUserAStatus('FULFILLED');
        setStock(0);
        playCommitSound();
        addLog('ok', '-- Thread A: UPDATE products SET stock = stock - 1 WHERE id = 1 AND stock >= 1; (ROWS: 1) -> OK [COMMITTED]');

        setTimeout(() => {
          // User B affected_rows === 0, rejected cleanly
          setUserBStatus('REJECTED');
          addLog('fail', '-- Thread B: UPDATE products SET stock = stock - 1 WHERE id = 1 AND stock >= 1; (ROWS: 0) -> 400 CONFLICT [REJECTED]');
          addLog('info', 'DATA INTEGRITY PRESERVED: Condition "stock >= 1" failed on Thread B. Zero overselling.');
          setOutcome('DATA INTEGRITY PRESERVED: User A acquired stock via atomic decrement. User B rejected (stock >= 1 failed). Zero overselling.');
          setIsRacing(false);
        }, 400);
      }, 500);
    }
  };

  const handleReset = () => {
    setStock(1);
    setUserAStatus('IDLE');
    setUserBStatus('IDLE');
    setOutcome(null);
    setIsRacing(false);
    playClickSound();
    setLogs([
      {
        id: 'reset-inv',
        time: '00:00.000',
        type: 'info',
        content: `INVENTORY_STORE: SKU RTX-4090 reset to stock = 1 (Mode: ${mode})`,
      },
    ]);
  };

  return (
    <div className="rounded-lg border border-slate-800 bg-chassis-900/90 shadow-2xl overflow-hidden font-mono text-xs select-none">
      {/* Hardware Header */}
      <div className="px-4 py-3 bg-chassis-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-400"></div>
          <span className="font-bold text-slate-100 tracking-wide">INVENTORY_RACE_BATTLE</span>
          <span className="text-slate-500 text-[10px]">[CONCURRENCY_ALLOCATION]</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Mode Switcher */}
          <div className="flex items-center rounded bg-slate-900 p-0.5 border border-slate-800">
            <button
              onClick={() => {
                setMode('NAIVE');
                handleReset();
              }}
              disabled={isRacing}
              className={`px-2 py-1 rounded text-[10px] font-semibold transition-colors ${
                mode === 'NAIVE' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Naive Read-Modify-Write
            </button>
            <button
              onClick={() => {
                setMode('ATOMIC');
                handleReset();
              }}
              disabled={isRacing}
              className={`px-2 py-1 rounded text-[10px] font-semibold transition-colors ${
                mode === 'ATOMIC' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Atomic SQL Decrement
            </button>
          </div>

          {/* Reset */}
          <button
            onClick={handleReset}
            disabled={isRacing}
            aria-label="Reset simulation"
            className="p-1 text-slate-400 hover:text-slate-200 disabled:opacity-50 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Visual Workspace */}
      <div className="p-4 sm:p-6 space-y-6">
        {/* Stock Level Diagnostic Meter */}
        <div className="p-4 rounded bg-chassis-950 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Database className="w-5 h-5 text-cyan-400" />
            <div>
              <div className="text-slate-300 font-semibold">PRODUCT_INVENTORY (SKU: RTX-4090)</div>
              <div className="text-slate-500 text-[11px]">
                {mode === 'NAIVE' ? 'Unprotected SELECT -> UPDATE' : 'Conditional: UPDATE product SET stock = stock - 1 WHERE stock >= 1'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-slate-400">DATABASE_STOCK:</span>
            <span
              className={`px-3 py-1 rounded font-bold text-base ${
                stock < 0
                  ? 'bg-rose-500/20 text-rose-400 border border-rose-500/50 animate-pulse'
                  : stock === 0
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50'
                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
              }`}
            >
              {stock}
            </span>
          </div>
        </div>

        {/* Visual Circuit Bus & Mutex Lock Conduit */}
        <div className="relative w-full h-16 bg-[#06090e] rounded border border-slate-800/80 overflow-hidden">
          <svg viewBox="0 0 500 64" className="w-full h-full" preserveAspectRatio="none">
            {/* Thread A Path */}
            <path
              d="M 125 10 L 125 32 L 250 32"
              fill="none"
              stroke={userAStatus === 'FULFILLED' ? '#22c55e' : userAStatus === 'READING' ? '#00f2fe' : '#1e293b'}
              strokeWidth="2.5"
              className={userAStatus === 'READING' ? 'bus-trace-active' : ''}
            />
            {/* Thread B Path */}
            <path
              d="M 375 10 L 375 32 L 250 32"
              fill="none"
              stroke={
                userBStatus === 'FULFILLED'
                  ? mode === 'NAIVE'
                    ? '#f43f5e'
                    : '#22c55e'
                  : userBStatus === 'REJECTED'
                  ? '#94a3b8'
                  : userBStatus === 'READING'
                  ? '#00f2fe'
                  : '#1e293b'
              }
              strokeWidth="2.5"
              className={userBStatus === 'READING' ? 'bus-trace-active' : ''}
            />

            {/* Central Row Lock / Inode */}
            <circle cx="250" cy="32" r="9" fill="#0b101b" stroke={stock < 0 ? '#f43f5e' : stock === 0 ? '#22c55e' : '#00f2fe'} strokeWidth="2" />
            <circle cx="250" cy="32" r="3" fill={stock < 0 ? '#f43f5e' : stock === 0 ? '#22c55e' : '#00f2fe'} />

            {/* Ingress Terminals */}
            <circle cx="125" cy="10" r="4" fill="#00f2fe" />
            <circle cx="375" cy="10" r="4" fill="#38bdf8" />
          </svg>
          <div className="absolute inset-x-0 bottom-1 flex justify-between px-6 text-[9px] text-slate-500 font-mono pointer-events-none">
            <span>THREAD_A_INGRESS</span>
            <span className={stock < 0 ? 'text-rose-400 font-bold' : 'text-cyan-400 font-bold'}>
              {mode === 'NAIVE' ? 'LOCK_ABSENT::RACE_PERMITTED' : 'ATOMIC_CONDITIONAL_MUTEX'}
            </span>
            <span>THREAD_B_INGRESS</span>
          </div>
        </div>

        {/* Concurrency Lanes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* User A Thread */}
          <div className="p-4 rounded border border-slate-800 bg-chassis-950/60 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                THREAD_A (User A Checkout)
              </span>
              <span className="text-[10px] text-slate-500">t = 0.00ms</span>
            </div>

            <div className="h-16 rounded border border-slate-800/80 bg-chassis-900/60 flex items-center justify-center p-3 text-center">
              {userAStatus === 'IDLE' && <span className="text-slate-500">Awaiting concurrent trigger...</span>}
              {userAStatus === 'READING' && (
                <span className="text-cyan-400 animate-pulse flex items-center gap-1.5">
                  <ShoppingCart className="w-3.5 h-3.5" /> Executing transaction...
                </span>
              )}
              {userAStatus === 'FULFILLED' && (
                <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> ORDER #101 FULFILLED (HTTP 200)
                </span>
              )}
              {userAStatus === 'REJECTED' && (
                <span className="text-rose-400 font-semibold flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" /> ORDER REJECTED (HTTP 400 Out of Stock)
                </span>
              )}
            </div>
          </div>

          {/* User B Thread */}
          <div className="p-4 rounded border border-slate-800 bg-chassis-950/60 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                THREAD_B (User B Checkout)
              </span>
              <span className="text-[10px] text-slate-500">t = 0.00ms (Concurrent)</span>
            </div>

            <div className="h-16 rounded border border-slate-800/80 bg-chassis-900/60 flex items-center justify-center p-3 text-center">
              {userBStatus === 'IDLE' && <span className="text-slate-500">Awaiting concurrent trigger...</span>}
              {userBStatus === 'READING' && (
                <span className="text-amber-400 animate-pulse flex items-center gap-1.5">
                  <ShoppingCart className="w-3.5 h-3.5" /> Executing transaction...
                </span>
              )}
              {userBStatus === 'FULFILLED' && (
                <span className="text-rose-400 font-semibold flex items-center gap-1.5">
                  <AlertOctagon className="w-4 h-4" /> ORDER #102 FULFILLED (Double Fulfillment!)
                </span>
              )}
              {userBStatus === 'REJECTED' && (
                <span className="text-amber-400 font-semibold flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" /> REJECTED: HTTP 400 (stock &gt;= 1 failed)
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Trigger Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <p className="text-slate-400 font-sans text-xs">
            {mode === 'NAIVE'
              ? '⚠ Naive mode simulates read-modify-write without row locks or atomic constraints.'
              : '✓ Atomic mode executes SQL single-statement decrement with condition verification.'}
          </p>
          <button
            onClick={runRace}
            disabled={isRacing}
            className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-cyan-400 hover:from-cyan-400 hover:to-cyan-300 text-slate-950 font-bold rounded shadow-[0_0_15px_rgba(0,242,254,0.3)] disabled:opacity-50 transition-all cursor-pointer whitespace-nowrap"
          >
            {isRacing ? 'RACING...' : 'RUN CONCURRENT ORDERS'}
          </button>
        </div>

        {/* Real-Time Syntax-Highlighted SQL Diagnostics Stream */}
        <div className="rounded border border-slate-800 bg-chassis-950 overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2 bg-slate-950/80 border-b border-slate-800 text-[10px] text-slate-400">
            <span className="flex items-center gap-1.5 font-bold text-slate-300">
              <Terminal className="w-3 h-3 text-cyan-400" />
              TERMINAL_DIAGNOSTICS_STREAM // CONCURRENCY_RACE_LOGS
            </span>
            <span className="text-cyan-400 font-bold">{logs.length} EVENTS RECORDED</span>
          </div>

          <div className="p-3 space-y-1 max-h-36 overflow-y-auto font-mono text-[11px] leading-relaxed bg-[#06090e]">
            {logs.map((log) => (
              <div key={log.id} className="flex items-start gap-2">
                <span className="text-slate-600 text-[10px] shrink-0">[{log.time}]</span>
                <div className="flex-1">
                  {log.type === 'tx' && <span className="text-cyan-300 font-bold">{log.content}</span>}
                  {log.type === 'sql' && <span className="text-blue-300">{log.content}</span>}
                  {log.type === 'ok' && <span className="text-emerald-400 font-semibold">{log.content}</span>}
                  {log.type === 'fail' && <span className="text-rose-400 font-semibold">{log.content}</span>}
                  {log.type === 'info' && <span className="text-slate-400">{log.content}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Outcome Banner */}
        {outcome && (
          <div
            className={`p-3.5 rounded border text-xs leading-relaxed ${
              stock < 0
                ? 'bg-rose-950/40 border-rose-500/50 text-rose-300'
                : 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
            }`}
          >
            <div className="font-bold mb-1 flex items-center gap-1.5">
              {stock < 0 ? <AlertOctagon className="w-4 h-4 text-rose-400" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
              {stock < 0 ? 'CONCURRENCY ANOMALY DETECTED' : 'CONCURRENCY SAFETY VERIFIED'}
            </div>
            <div>{outcome}</div>
          </div>
        )}
      </div>
    </div>
  );
}
