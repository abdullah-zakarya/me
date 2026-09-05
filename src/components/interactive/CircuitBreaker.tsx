import React, { useState } from 'react';
import { RotateCcw, Activity } from 'lucide-react';
import { playClickSound, playTripHum, playCommitSound } from '../../lib/audioSystem';

type CircuitState = 'CLOSED' | 'OPEN' | 'HALF_OPEN';

export default function CircuitBreaker() {
  const [status, setStatus] = useState<CircuitState>('CLOSED');
  const [failureCount, setFailureCount] = useState(0);
  const [dlqCount, setDlqCount] = useState(0);
  const [successfulProbes, setSuccessfulProbes] = useState(0);
  const [lastAction, setLastAction] = useState<string>('Circuit initialized in CLOSED (healthy) state.');

  const threshold = 5;

  const simulateFailure = () => {
    playClickSound();
    if (status === 'CLOSED') {
      const nextFailures = failureCount + 1;
      setFailureCount(nextFailures);
      if (nextFailures >= threshold) {
        setStatus('OPEN');
        playTripHum();
        setLastAction(`Threshold reached (${nextFailures}/${threshold} errors). Circuit TRIPPED to OPEN! Fault isolated.`);
      } else {
        setLastAction(`Upstream 504 Gateway Timeout (${nextFailures}/${threshold} errors).`);
      }
    } else if (status === 'OPEN') {
      setDlqCount((prev) => prev + 1);
      setLastAction('Request blocked by open circuit -> Diverted to catalog.dlq without thread starvation.');
    } else if (status === 'HALF_OPEN') {
      // Canary failed! Re-trip immediately
      setStatus('OPEN');
      playTripHum();
      setFailureCount(threshold);
      setSuccessfulProbes(0);
      setDlqCount((prev) => prev + 1);
      setLastAction('Canary probe failed! Circuit immediately re-tripped to OPEN state.');
    }
  };

  const simulateSuccess = () => {
    playClickSound();
    if (status === 'CLOSED') {
      setFailureCount(0);
      setLastAction('Upstream HTTP 200 OK: Processed in 42ms.');
    } else if (status === 'OPEN') {
      setDlqCount((prev) => prev + 1);
      setLastAction('Circuit is OPEN: Request immediately fast-failed to catalog.dlq.');
    } else if (status === 'HALF_OPEN') {
      const nextSuccess = successfulProbes + 1;
      setSuccessfulProbes(nextSuccess);
      if (nextSuccess >= 2) {
        setStatus('CLOSED');
        setFailureCount(0);
        setSuccessfulProbes(0);
        playCommitSound();
        setLastAction('Canary verified (2/2 probes passed). Circuit RESET to CLOSED (healthy).');
      } else {
        setLastAction(`Canary probe 1/2 passed. Waiting for second verification...`);
      }
    }
  };

  const triggerCanary = () => {
    playClickSound();
    if (status === 'OPEN') {
      setStatus('HALF_OPEN');
      setSuccessfulProbes(0);
      setLastAction('Cooldown expired / Canary testing activated: Switched to HALF_OPEN.');
    }
  };

  const handleReset = () => {
    playClickSound();
    setStatus('CLOSED');
    setFailureCount(0);
    setDlqCount(0);
    setSuccessfulProbes(0);
    setLastAction('Circuit manually reset to CLOSED state.');
  };

  return (
    <div className="rounded-lg border border-slate-800 bg-chassis-900/90 shadow-2xl overflow-hidden font-mono text-xs">
      {/* Hardware Header */}
      <div className="px-4 py-3 bg-chassis-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${
              status === 'CLOSED'
                ? 'bg-emerald-400'
                : status === 'HALF_OPEN'
                  ? 'bg-amber-400 animate-pulse'
                  : 'bg-rose-500 animate-pulse'
            }`}
          ></div>
          <span className="font-bold text-slate-100 tracking-wide">3_STATE_CIRCUIT_BREAKER</span>
          <span className="text-slate-500 text-[10px]">[FAULT_TOLERANCE]</span>
        </div>

        <div className="flex items-center gap-2">
          {/* State Indicator Pill */}
          <div
            className={`px-2.5 py-1 rounded font-bold text-[11px] border ${
              status === 'CLOSED'
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40'
                : status === 'HALF_OPEN'
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/40'
                  : 'bg-rose-500/10 text-rose-400 border-rose-500/40'
            }`}
          >
            STATE: {status}
          </div>

          <button
            onClick={handleReset}
            aria-label="Reset circuit breaker"
            className="p-1 text-slate-400 hover:text-slate-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Visual Workspace */}
      <div className="p-4 sm:p-6 space-y-6">
        {/* Mechanical State Switchboard Diagram */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div
            className={`p-3 rounded border transition-all ${
              status === 'CLOSED'
                ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                : 'bg-chassis-950/40 border-slate-800 text-slate-600'
            }`}
          >
            <div className="text-[10px] text-slate-500 mb-1">NORMAL</div>
            <div className="font-bold">1. CLOSED</div>
            <div className="text-[9px] mt-1">Direct to Service</div>
          </div>

          <div
            className={`p-3 rounded border transition-all ${
              status === 'OPEN'
                ? 'bg-rose-950/40 border-rose-500/60 text-rose-400 shadow-[0_0_12px_rgba(239,68,68,0.2)]'
                : 'bg-chassis-950/40 border-slate-800 text-slate-600'
            }`}
          >
            <div className="text-[10px] text-slate-500 mb-1">FAULT DETECTED</div>
            <div className="font-bold">2. OPEN</div>
            <div className="text-[9px] mt-1">Diverted to DLQ</div>
          </div>

          <div
            className={`p-3 rounded border transition-all ${
              status === 'HALF_OPEN'
                ? 'bg-amber-950/40 border-amber-500/60 text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                : 'bg-chassis-950/40 border-slate-800 text-slate-600'
            }`}
          >
            <div className="text-[10px] text-slate-500 mb-1">RECOVERY PROBE</div>
            <div className="font-bold">3. HALF_OPEN</div>
            <div className="text-[9px] mt-1">Canary Verification</div>
          </div>
        </div>

        {/* Vector SVG Circuit Switch Visualization */}
        <div className="relative w-full h-20 bg-[#06090e] rounded border border-slate-800/80 overflow-hidden">
          <svg viewBox="0 0 500 80" className="w-full h-full" preserveAspectRatio="none">
            {/* Input Bus */}
            <line x1="20" y1="36" x2="160" y2="36" stroke="#00f2fe" strokeWidth="2.5" />
            <circle cx="160" cy="36" r="5" fill="#0b101b" stroke="#00f2fe" strokeWidth="2" />

            {/* Physical Breaker Switch Arm */}
            {status === 'CLOSED' && (
              <line x1="160" y1="36" x2="320" y2="36" stroke="#22c55e" strokeWidth="3" className="bus-trace-active" />
            )}
            {status === 'OPEN' && (
              <>
                <line x1="160" y1="36" x2="280" y2="10" stroke="#f43f5e" strokeWidth="3" />
                {/* Fallback Conduit to DLQ */}
                <path d="M 160 36 L 160 62 L 440 62" fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 4" className="bus-trace-active" />
                <text x="300" y="58" fill="#f43f5e" fontSize="9" fontFamily="monospace" fontWeight="bold">FALLBACK TO DLQ</text>
              </>
            )}
            {status === 'HALF_OPEN' && (
              <line x1="160" y1="36" x2="320" y2="36" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6 3" className="bus-trace-active" />
            )}

            {/* Downstream Service Terminal */}
            <circle cx="320" cy="36" r="5" fill="#0b101b" stroke={status === 'CLOSED' ? '#22c55e' : status === 'HALF_OPEN' ? '#f59e0b' : '#64748b'} strokeWidth="2" />
            <line x1="320" y1="36" x2="480" y2="36" stroke={status === 'CLOSED' ? '#22c55e' : '#1e293b'} strokeWidth="2.5" />

            {/* Labels */}
            <text x="30" y="24" fill="#94a3b8" fontSize="8" fontFamily="monospace">INGRESS_TRAFFIC</text>
            <text x="380" y="24" fill={status === 'CLOSED' ? '#22c55e' : '#64748b'} fontSize="8" fontFamily="monospace">UPSTREAM_SERVICE</text>
          </svg>
        </div>

        {/* Telemetry Meters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Failure Gauge */}
          <div className="p-4 rounded border border-slate-800 bg-chassis-950 space-y-2">
            <div className="flex items-center justify-between text-slate-400">
              <span>CONSECUTIVE_FAILURES:</span>
              <span className="text-cyan-400 font-bold">
                {failureCount} / {threshold}
              </span>
            </div>
            {/* Meter Bar */}
            <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
              <div
                className={`h-full transition-all duration-300 ${
                  failureCount >= threshold ? 'bg-rose-500' : failureCount > 2 ? 'bg-amber-500' : 'bg-cyan-400'
                }`}
                style={{ width: `${Math.min(100, (failureCount / threshold) * 100)}%` }}
              ></div>
            </div>
          </div>

          {/* DLQ Gauge */}
          <div className="p-4 rounded border border-slate-800 bg-chassis-950 flex items-center justify-between">
            <div>
              <div className="text-slate-400">DEAD_LETTER_QUEUE (DLQ):</div>
              <div className="text-[10px] text-slate-500">Diverted RabbitMQ AMQP msgs</div>
            </div>
            <div className="px-3 py-1 rounded bg-rose-500/10 border border-rose-500/30 text-rose-400 font-bold text-base">
              {dlqCount} MSGS
            </div>
          </div>
        </div>

        {/* Interactive Control Panel */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={simulateFailure}
            className="px-3.5 py-2 bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/50 font-bold rounded transition-colors cursor-pointer"
          >
            SIMULATE UPSTREAM OUTAGE (FAIL CALL)
          </button>

          <button
            onClick={simulateSuccess}
            className="px-3.5 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/50 font-bold rounded transition-colors cursor-pointer"
          >
            SIMULATE HEALTHY CALL (SUCCESS)
          </button>

          {status === 'OPEN' && (
            <button
              onClick={triggerCanary}
              className="px-3.5 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border border-amber-500/50 font-bold rounded transition-colors cursor-pointer"
            >
              TRIGGER CANARY PROBE (HALF_OPEN)
            </button>
          )}
        </div>

        {/* Real-Time Telemetry Feed */}
        <div className="p-3 rounded border border-slate-800 bg-chassis-950 text-slate-300 flex items-start gap-2">
          <Activity className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <div className="leading-snug">
            <span className="text-slate-500 font-mono text-[10px] mr-2">[TELEMETRY_LOG]</span>
            <span className="font-mono text-[11px]">{lastAction}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
