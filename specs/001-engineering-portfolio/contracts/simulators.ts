/**
 * Contract: Interactive Simulators (React Islands)
 * Target: src/components/interactive/
 */

export interface SimulatorHeaderProps {
  moduleId: string;
  title: string;
  problemSummary: string;
  solutionSummary: string;
}

// 1. CAS Token Rotation
export interface CasSimulatorProps {
  initialDbVersion?: number;
  gracePeriodDefault?: boolean;
}

export interface CasExecutionLog {
  timestamp: number;
  actor: 'TAB_1' | 'TAB_2' | 'DB_LOCK' | 'GRACE_WINDOW';
  message: string;
  type: 'info' | 'success' | 'warn' | 'error';
}

// 2. Concurrency Inventory Race
export interface InventoryRaceProps {
  initialStock?: number;
}

export interface ThreadExecutionState {
  threadId: 'THREAD_A' | 'THREAD_B';
  readStock: number | null;
  writeStock: number | null;
  status: 'IDLE' | 'READING' | 'EXECUTING' | 'SUCCESS' | 'REJECTED';
  executionTimeMs: number;
}

// 3. Circuit Breaker
export type CircuitBreakerStatus = 'CLOSED' | 'OPEN' | 'HALF_OPEN';

export interface CircuitBreakerProps {
  failureThreshold?: number;
  cooldownMs?: number;
}

export interface CircuitCallTelemetry {
  id: string;
  timestamp: number;
  status: 'SUCCESS' | 'FAILED' | 'SHORT_CIRCUITED_TO_DLQ';
  destinationQueue: 'INGESTION_WORKER' | 'CATALOG_DLQ';
}
