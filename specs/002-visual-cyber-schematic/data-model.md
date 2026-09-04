# Phase 1 Data Model: Cybernetic Visual Architecture & Schematics

**Feature**: Cybernetic Visual Overhaul & Interactive Blueprint Experience  
**Branch**: `002-visual-cyber-schematic`  
**Date**: 2026-09-04  

---

## 1. Architecture Flow Explorer Data Models

### `ArchitectureDiagram`
Represents an interactive visual system architecture blueprint for a case study project.

```typescript
export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  iconName: string; // Key mapped to Lucide or custom SVG icon
  type: 'gateway' | 'queue' | 'worker' | 'database' | 'cache' | 'storage' | 'external';
  x: number;        // Grid or SVG percentage coordinate (0-100)
  y: number;        // Grid or SVG percentage coordinate (0-100)
  status: 'nominal' | 'active' | 'warning' | 'standby';
}

export interface CircuitBus {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  protocol: 'AMQP 0-9-1' | 'HTTP/2' | 'gRPC' | 'TCP/Socket' | 'Signed URL' | 'Redis Mutex';
  label?: string;
  dataFlowDirection: 'forward' | 'bidirectional';
}

export interface FlowStage {
  stepNumber: number;
  title: string;
  description: string;
  activeNodeIds: string[];
  activeBusIds: string[];
  telemetryCallout: {
    metric: string;
    value: string;
    status: 'optimal' | 'info' | 'warning';
  };
}

export interface ProjectArchitectureBlueprint {
  projectId: string;
  title: string;
  overview: string;
  nodes: ArchitectureNode[];
  buses: CircuitBus[];
  stages: FlowStage[];
}
```

---

## 2. Skills Relational Circuit Topology Data Model

### `SkillCircuitNode`
Represents an engineering competency rendered as an illuminated microchip node on the circuit board matrix.

```typescript
export type ArchitecturalTier = 1 | 2 | 3 | 4;

export interface SkillCircuitNode {
  id: string;
  name: string;
  tier: ArchitecturalTier;
  tierLabel: 'L1: Core Runtimes' | 'L2: Storage & Concurrency' | 'L3: Messaging & Event Fabrics' | 'L4: Infrastructure & AI';
  icon: string;
  proficiencyScore: number; // 0 to 100 for telemetry meter
  experienceYears: number;
  highlightSummary: string;
  relatedSkillIds: string[]; // Competency IDs linked by circuit bus traces
  linkedCaseStudyIds: string[]; // References to 'case-studies' slugs
  linkedSimulatorId?: 'cas-simulator' | 'inventory-race' | 'circuit-breaker';
}
```

---

## 3. HUD Telemetry & Environmental Status Data Model

### `HUDSystemTelemetry`
Encapsulates real-time and simulated hardware telemetry readouts matching the reference photo HUD elements.

```typescript
export interface HUDSystemTelemetry {
  linkStatus: 'OPTIMAL' | 'STANDBY' | 'ENGAGED';
  networkIntegrity: number;    // e.g., 99.8
  dataBusThroughput: string;   // e.g., "1.2 GBPS"
  activeNodeConnectors: string; // e.g., "64/64 ACTIVE"
  fiberOpticChannels: string;  // e.g., "4x 10Gbps DWDM"
  oscilloscopeMode: 'sine' | 'pulse' | 'carrier';
}
```

---

## 4. Entity Relationships Diagram

```mermaid
erDiagram
    CASE_STUDY ||--|| PROJECT_BLUEPRINT : "contains visual blueprint"
    PROJECT_BLUEPRINT ||--|{ ARCHITECTURE_NODE : "contains"
    PROJECT_BLUEPRINT ||--|{ CIRCUIT_BUS : "connects"
    PROJECT_BLUEPRINT ||--|{ FLOW_STAGE : "steps through"
    
    SKILL_CIRCUIT_NODE ||--o{ SKILL_CIRCUIT_NODE : "connected by bus trace"
    SKILL_CIRCUIT_NODE }o--o{ CASE_STUDY : "demonstrated in"
    SKILL_CIRCUIT_NODE }o--o{ SIMULATOR : "verified in"
```
