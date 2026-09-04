# Quickstart Validation Guide: Cybernetic Visual Overhaul

**Feature**: Cybernetic Visual Overhaul & Interactive Blueprint Experience  
**Branch**: `002-visual-cyber-schematic`  
**Date**: 2026-09-04  

---

## 1. Prerequisites & Environment Setup

Ensure Node.js (v18+) and Yarn are installed:
```bash
node -v
yarn -v
```

Install any pending dependencies:
```bash
yarn install
```

Launch the development server:
```bash
yarn dev
```
Open [http://localhost:4321](http://localhost:4321) in your browser.

---

## 2. Visual & Interactive Verification Scenarios

### Scenario 1: Cyber Schematic Avatar & HUD Telemetry Verification
1. Navigate to the Hero section on the homepage (`/`).
2. Verify the avatar displays the stylized cybernetic schematic portrait (`/me-cyber-schematic.jpg`).
3. Check the surrounding HUD frames for telemetry labels:
   - `LINK STATUS: OPTIMAL`
   - `NETWORK INTEGRITY: 99.8%`
   - `DATA BUS: 1.2 GBPS`
   - `NODE CONNECTORS`
4. Hover the cursor over the avatar chassis on desktop:
   - Confirm the glowing HUD reticle smoothly tracks cursor movements.
   - Confirm hardware diagnostic annotations (`L1_PROBE`, `AMQP_0_9_1`) update cleanly.

### Scenario 2: Project Architecture Flow Explorer
1. Scroll down to the **Case Studies** section.
2. For each of the three featured projects:
   - Educational Platform
   - Multi-Modal AI Ingestion Pipeline
   - Temporal E-Commerce Platform
3. Verify the embedded **Interactive Architecture Blueprint** renders:
   - Component nodes with icons (Gateways, Queues, Workers, Relational DBs, Object Storage).
   - Glowing cyan circuit bus conduits with protocol annotations.
4. Interact with the Flow Explorer:
   - Click the step numbers (e.g., Step 1, Step 2, Step 3, Step 4) or click **[TRACE REQUEST]**.
   - Verify glowing packet animations illuminate the corresponding path and update the live telemetry readout.

### Scenario 3: Skills Topology & Relational Circuit Board
1. Scroll to the **Technical Skills** section.
2. Verify the 4-tier architectural layout:
   - L1: Core Languages & Runtimes
   - L2: Storage Engines & Concurrency Control
   - L3: Distributed Messaging & Event Fabrics
   - L4: Infrastructure, Reliability & AI Orchestration
3. Hover/Click on any skill node (e.g., `PostgreSQL`, `Go`, `RabbitMQ`):
   - Confirm circuit traces illuminate connecting it to related competencies.
   - Confirm case study badges highlight where this technology was implemented in production.

### Scenario 4: Visual Simulator Enhancements
1. Scroll to the **Interactive Simulators** section.
2. Test the **CAS Token Rotation** simulator:
   - Click "Simulate 2 Concurrent Multi-Tab Refreshes".
   - Confirm visual circuit traces show concurrent packets converging on the version check node.
3. Test the **Inventory Concurrency** simulator:
   - Switch between Naive and Atomic modes; verify collision indicators and row lock graphics.
4. Test the **Circuit Breaker** simulator:
   - Trigger failures until trip threshold; verify visual circuit physically breaks open and diverts traffic to the fallback bus.

### Scenario 5: Responsive & Accessibility Validation
1. Open DevTools and toggle mobile responsive view (e.g., iPhone 14 at 390px width).
   - Confirm all SVG schematics scale cleanly without horizontal scrollbars or overlapping text.
2. Emulate `prefers-reduced-motion: reduce`:
   - Confirm all continuous packet pulses and cursor reticle tracking pause gracefully while maintaining visual legibility.
3. Verify Lighthouse Accessibility score:
   ```bash
   yarn build
   # Run Lighthouse audit: Target 95+ score
   ```
