# Data Model & State Machine Specification: Personal Engineering Portfolio Platform

**Feature**: `specs/001-engineering-portfolio`  
**Date**: 2026-09-04  
**Status**: Completed  

---

## 1. Domain Entities & Schemas

### 1.1 `EngineerProfile`
Represents the core professional identity, telemetry, and contact channels for Abdullah Ahmed Ali.

| Field | Type | Required | Description / Constraints |
| :--- | :--- | :---: | :--- |
| `name` | `string` | Yes | `"Abdullah Ahmed Ali"` |
| `title` | `string` | Yes | `"Backend Software Engineer \| Distributed Systems & High-Concurrency Architectures"` |
| `location` | `string` | Yes | `"Giza, Egypt (Remote Ready)"` |
| `uptime` | `string` | Yes | Telemetry metric (e.g., `"99.98%"`) |
| `status` | `'OPERATIONAL' \| 'DEGRADED'` | Yes | Primary system status indicator (defaults to `'OPERATIONAL'`) |
| `primaryStack` | `string[]` | Yes | Core technologies: `["NestJS", "Node.js", "PostgreSQL", "RabbitMQ", "Redis"]` |
| `architectureFocus` | `string` | Yes | Key domains: `"ACID Transactions, Event-Driven Topologies, Concurrency Safety"` |
| `contactChannels` | `ContactChannel[]` | Yes | Array of validated contact and profile endpoints |

#### Sub-Type: `ContactChannel`
```typescript
interface ContactChannel {
  id: 'phone' | 'email' | 'github' | 'linkedin' | 'leetcode';
  label: string;
  value: string;
  url: string;
  isExternal: boolean;
  action: 'dial' | 'email' | 'navigate';
}
```

---

### 1.2 `CaseStudy` (Content Collection Schema)
Represents a production engineering deep-dive formatted as a hardware module blueprint.

| Field | Type | Required | Description / Constraints |
| :--- | :--- | :---: | :--- |
| `slug` | `string` | Yes | Unique identifier (e.g., `edtech-platform`, `ai-pipeline`, `temporal-store`) |
| `moduleId` | `string` | Yes | Monospace chassis tag (e.g., `MODULE_ID: OUTBOX-01`, `MODULE_ID: AMQP-02`) |
| `title` | `string` | Yes | Full case study title |
| `service` | `string` | Yes | Service domain identifier (e.g., `TELEGRAM_INGESTION`, `MULTI_TENANT_LMS`) |
| `badge` | `string` | Yes | Status tag (e.g., `"Private Client Delivery / Beta"`, `"In Production"`) |
| `summary` | `string` | Yes | Concise high-level problem and architecture summary |
| `coreTech` | `string[]` | Yes | Frameworks, databases, and message brokers utilized |
| `keyArchitecturePoints` | `ArchitecturePoint[]` | Yes | Array of structured design patterns implemented |
| `metrics` | `MetricItem[]` | Yes | Array of quantified business and operational telemetry numbers |
| `diagram` | `DiagramConfig` | Optional | Sequence flow or queue topology specification |

#### Sub-Types:
```typescript
interface ArchitecturePoint {
  title: string;
  description: string;
}

interface MetricItem {
  label: string;
  value: string;
  description?: string;
}

interface DiagramConfig {
  type: 'sequence' | 'queue-topology' | 'state-machine';
  data: string; // Mermaid markdown or SVG specification
}
```

---

### 1.3 `SkillCategory`
Categorized taxonomy of technical capabilities.

| Field | Type | Required | Description / Constraints |
| :--- | :--- | :---: | :--- |
| `id` | `string` | Yes | Slug identifier (e.g., `languages`, `architecture`, `databases`, `queues`) |
| `name` | `string` | Yes | Display title (e.g., `"Queues & Asynchronous Processing"`) |
| `icon` | `string` | Yes | Lucide icon identifier |
| `skills` | `string[]` | Yes | List of verified competencies and tools |

---

## 2. Interactive Simulator State Machines

### 2.1 Atomic Compare-and-Swap (CAS) Token Rotation (`CasSimulator`)

#### State Model:
```typescript
interface CasSimulatorState {
  dbVersion: number;              // Current database token version (initial: 1)
  gracePeriodEnabled: boolean;    // Whether 5-second grace window is active
  executionStep: 'IDLE' | 'SENDING_CONCURRENT' | 'EVALUATING_CAS' | 'RESOLVED';
  tab1: {
    expectedVersion: number;
    assignedVersion: number | null;
    status: 'IDLE' | 'QUERYING' | 'COMMITTED';
    statusCode: number | null;     // 200
  };
  tab2: {
    expectedVersion: number;
    assignedVersion: number | null;
    status: 'IDLE' | 'QUERYING' | 'CAS_MISMATCH' | 'GRACE_RECOVERED' | 'REVOKED';
    statusCode: number | null;     // 200 (if grace recovered) or 401 (if revoked)
  };
  logStream: Array<{ timestamp: number; message: string; type: 'info' | 'success' | 'warn' | 'error' }>;
}
```

#### State Transition Flow:
```
[IDLE] (dbVersion: 1)
   │
   ▼ User triggers "Simulate 2 Concurrent Multi-Tab Refreshes"
[SENDING_CONCURRENT]
   ├─► Tab 1: CAS query UPDATE session SET version = 2 WHERE version = 1
   └─► Tab 2: CAS query UPDATE session SET version = 2 WHERE version = 1
   │
   ▼ Database evaluates serial lock
[EVALUATING_CAS]
   ├─► Tab 1 matches version 1 ──► [COMMITTED] (dbVersion -> 2, HTTP 200)
   └─► Tab 2 matches version 2 != 1 ──► CAS fails (count = 0)
         │
         ├── If gracePeriodEnabled === true ──► [GRACE_RECOVERED] (Adopts v2, HTTP 200)
         └── If gracePeriodEnabled === false ─► [REVOKED] (Session invalidated, HTTP 401)
   │
   ▼
[RESOLVED] ──► User resets to [IDLE]
```

---

### 2.2 Concurrency Inventory Allocation Battle (`InventoryRace`)

#### State Model:
```typescript
interface InventoryRaceState {
  mode: 'NAIVE' | 'ATOMIC';
  initialStock: number;           // Fixed at 1 for deterministic race demonstration
  stock: number;                  // Current inventory value in state
  executionStep: 'IDLE' | 'RACING' | 'COMPLETED';
  userA: {
    status: 'IDLE' | 'READING' | 'WRITING' | 'FULFILLED' | 'REJECTED';
    readStock: number | null;
  };
  userB: {
    status: 'IDLE' | 'READING' | 'WRITING' | 'FULFILLED' | 'REJECTED';
    readStock: number | null;
  };
  resultSummary: string;
}
```

#### State Transition Flow:
```
MODE: NAIVE (Read-Modify-Write)
--------------------------------
[IDLE: Stock = 1]
   │
   ▼ User triggers "Run Concurrent Orders"
[RACING]
   ├── User A reads Stock: 1
   └── User B reads Stock: 1 (Concurrent read before write commit)
   │
   ▼
   ├── User A writes: Stock = 1 - 1 = 0 ──► [FULFILLED]
   └── User B writes: Stock = 1 - 1 = 0 ──► [FULFILLED]
   │
   ▼
[COMPLETED: Stock = -1] (Overselling Defect Detected: 2 orders fulfilled for 1 stock item)

MODE: ATOMIC (SQL Conditional Decrement)
---------------------------------------
[IDLE: Stock = 1]
   │
   ▼ User triggers "Run Concurrent Orders"
[RACING]
   ├── User A: UPDATE product SET stock = stock - 1 WHERE id = 1 AND stock >= 1
   └── User B: UPDATE product SET stock = stock - 1 WHERE id = 1 AND stock >= 1
   │
   ▼
   ├── User A executes first (Affected Rows: 1) ──► [FULFILLED: HTTP 200]
   └── User B executes next  (Affected Rows: 0) ──► [REJECTED: HTTP 400 Out of Stock]
   │
   ▼
[COMPLETED: Stock = 0] (Data Integrity Preserved: 1 order fulfilled, zero oversell)
```

---

### 2.3 3-State Circuit Breaker & Dead-Letter Queue (`CircuitBreaker`)

#### State Model:
```typescript
type CircuitStatus = 'CLOSED' | 'OPEN' | 'HALF_OPEN';

interface CircuitBreakerState {
  status: CircuitStatus;
  consecutiveFailures: number;
  failureThreshold: number;       // 5
  cooldownRemainingSeconds: number; // 60s cooldown in OPEN state
  successfulProbeCount: number;   // Required successes to close in HALF_OPEN (e.g., 2)
  deadLetterQueueCount: number;   // Incremented whenever messages route to *.dlq
  recentCalls: Array<{
    id: string;
    timestamp: number;
    outcome: 'SUCCESS' | 'FAILED' | 'SHORT_CIRCUITED_TO_DLQ';
    latencyMs: number;
  }>;
}
```

#### State Transition Flow:
```
[CLOSED (Normal Operation)] ◄────────────────────────────────────────┐
   │                                                                 │
   │ Consecutive failures increment (1 -> 5)                         │ Successful canaries
   ▼                                                                 │ (2/2 probes pass)
[Threshold Reached (5 failures)]                                     │
   │                                                                 │
   ▼                                                                 │
[OPEN (Fault Isolation)]                                             │
   ├─► Incoming requests bypass upstream and route to *.dlq          │
   ├─► Thread pool starvation eliminated                             │
   │                                                                 │
   │ Cooldown timer expires (or user clicks "Restore Upstream")      │
   ▼                                                                 │
[HALF_OPEN (Canary Probing)] ────────────────────────────────────────┘
   │
   └── If canary request fails ──► Re-trip to [OPEN] immediately
```
