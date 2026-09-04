# Phase 0 Research: Cybernetic Visual Overhaul & Interactive Blueprint Architecture

**Feature**: Cybernetic Visual Overhaul & Interactive Blueprint Experience  
**Branch**: `002-visual-cyber-schematic`  
**Date**: 2026-09-04  

---

## 1. Project Architecture Diagram Visualization Engine

### Context
User requirement FR-004 and FR-006 specify interactive, visual architecture diagrams for each featured case study (Educational Platform, AI Ingestion Pipeline, Temporal E-Commerce Platform) with an **Interactive Step-by-Step Flow Explorer** (Option A).

### Options Evaluated
1. **Third-party Graph Libraries (React Flow, Cytoscape, D3.js)**:
   - *Pros*: Out-of-the-box graph rendering and node positioning.
   - *Cons*: High bundle footprint (150KB+ minified), sluggish mobile touch handling, difficult to style with custom cyber neon glow shaders without extensive CSS overrides, hydration latency on static Astro sites.
2. **Mermaid.js Client Rendering**:
   - *Pros*: Text-based diagram declaration.
   - *Cons*: Static layout, clunky theme customization, impossible to achieve the glowing cyan neon circuit aesthetic of the reference photo, no interactive step-by-step packet flow animation.
3. **Custom Responsive Vector SVG + React Interactive State Machine (`ArchitectureExplorer.tsx`)**:
   - *Pros*: Zero external bundle bloat, GPU-accelerated CSS animations (`stroke-dashoffset`, `filter: drop-shadow`), exact pixel-perfect control matching the cybernetic reference photo, fully responsive SVG coordinate systems (`viewBox`), 100% accessible with ARIA live regions and keyboard step triggers.
   - *Cons*: Requires deliberate SVG layout authoring per case study.

### Decision
**Option 3: Custom Responsive Vector SVG + React Interactive State Machine (`ArchitectureExplorer.tsx`)**.  
Each case study will feature a custom, purpose-built SVG blueprint showing nodes (Gateways, Queues, Workers, DBs, Caches) and circuit bus conduits. An interactive control ribbon allows users to click through stages (e.g., Step 1: Ingress → Step 2: Queue Buffer → Step 3: Worker Sweep → Step 4: Storage Vault) or trigger an auto-play simulated request trace where glowing cyan packet vectors travel between nodes with live state callouts.

---

## 2. Skills Visualization & Relational Network

### Context
User requirement FR-007 and FR-009 specify transforming the static skills list into a **Visual System Architecture Topology & Relational Circuit Board** (Option A), linking skills across 4 architectural layers and showing their usage in projects and simulators.

### Options Evaluated
1. **Canvas Force-Directed Network Graph**:
   - *Pros*: Physics-based organic layout.
   - *Cons*: Nodes drift randomly, unreadable text on mobile screens, inaccessible to screen readers, inconsistent initial layouts.
2. **Structured 4-Tier Blueprint Matrix with SVG Bus Routing (`SkillsCircuitBoard.tsx`)**:
   - *Pros*: Predictable, clean industrial layout grouped by architectural layers (L1 Runtimes, L2 Storage Engines & Concurrency, L3 Messaging Fabrics, L4 Infrastructure & Reliability).
   - Interactive hover/click state illuminates glowing SVG bus lines connecting related competencies (e.g., selecting `PostgreSQL` highlights `Transactional Outbox` and `CAS Concurrency`, while badging the Educational Platform case study).
   - Fully accessible with semantic DOM buttons, keyboard navigation, and responsive CSS grid.

### Decision
**Option 2: Structured 4-Tier Blueprint Matrix with SVG Bus Routing (`SkillsCircuitBoard.tsx`)**.  
Skills are rendered as circuit microchip nodes. When an evaluator activates a node, SVG bus lines pulse cyan/blue, highlighting complementary architectural patterns and surfacing direct links to the relevant case studies and simulators.

---

## 3. Cybernetic Visual Style & Photo Reference Translation

### Context
The user requested that the entire portfolio adopt the visual aesthetic of the attached photo (`public/me-cyber-schematic.jpg`):
- Deep carbon/slate chassis (`#06090e`, `#0b101b`, `#0d1322`).
- Glowing cyan (`#00f2fe`) and electric blue (`#38bdf8`) neon line-art circuit traces with 45-degree angle PCB elbows and terminal pads.
- Server rack schematic vector icons (`[ ][ ][ ]` chassis stacks).
- HUD telemetry readouts: `LINK STATUS: OPTIMAL`, `NETWORK INTEGRITY: 99.8%`, `DATA BUS: 1.2 GBPS`, `NODE CONNECTORS: 64/64 ACTIVE`, `FIBER OPTIC CHANNELS`.
- Pulsing green LED status indicators (`#22c55e`), oscilloscope waveform graphics, and monospace technical annotations.

### Implementation Strategy
1. **Avatar Hero Island (`SchematicAvatar.tsx`)**: Directly integrate the user's uploaded portrait (`public/me-cyber-schematic.jpg`), framed within an illuminated PCB chassis, glowing cyan fiber traces, interactive cursor tracking reticle, and live HUD hardware diagnostics.
2. **Global Blueprint Borders & HUD Decorators**: Implement reusable cyber accents:
   - Hairline borders with corner brackets (`[+]`, `[-]`).
   - SVG oscilloscope waveform visualizer widgets in header/footer ribbons.
   - Circuit bus lines with animated dash flow on interactive cards.
3. **Iconography**: Leverage standard `lucide-react` engineering icons complemented by bespoke SVG circuit symbols (server chassis, message queues, bus terminators, cryptographic locks).

---

## 4. Visual Concurrency Simulators Enhancements

### Context
User requirement FR-010 specifies enhancing the existing simulators (`CasSimulator.tsx`, `InventoryRace.tsx`, `CircuitBreaker.tsx`) with visual circuit bus conduits and animated request packets.

### Design
- **CAS Token Simulator**: Add dual glowing SVG bus tracks representing Tab 1 and Tab 2 concurrent requests converging on the atomic version lock node.
- **Inventory Race Simulator**: Add visual database row lock indicators and glowing packet collisions in Naive vs. Atomic modes.
- **Circuit Breaker Simulator**: Add physical SVG circuit switch that visually trips open with an electrical arc warning, diverting packet flows into a secondary dead-letter bus.

---

## 5. Accessibility, Performance & Reduced Motion

### Standards
- **Frame Rate**: All CSS animations utilize hardware-accelerated properties (`transform`, `opacity`, `stroke-dashoffset`) ensuring constant 60 FPS.
- **Accessibility**: All text colors maintain WCAG AA contrast (4.5:1+) against background cards. Neon glows are applied as outer drop-shadows and border strokes, never reducing font legibility.
- **`prefers-reduced-motion`**: When enabled, all looping `busFlow` keyframes, moving packet dots, and reticle tracking are disabled, preserving static vector blueprints.
