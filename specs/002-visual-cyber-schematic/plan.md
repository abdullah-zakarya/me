# Implementation Plan: Cybernetic Visual Overhaul & Interactive Blueprint Experience

**Branch**: `002-visual-cyber-schematic` | **Date**: 2026-09-04 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/002-visual-cyber-schematic/spec.md`

## Summary

Transform the portfolio from a text-centric card layout into an immersive, highly visual Cybernetic Engineering Console inspired by the reference blueprint photo (`me-cyber-schematic.jpg`). The implementation delivers:
1. **Interactive Architecture Flow Explorers** for each featured project, enabling visitors to step through data pipelines (e.g. Transactional Outbox, Ingestion Dedup, Concurrency Locks) with animated SVG packet conduits and live telemetry callouts.
2. **Interactive Skills Circuit Board & Relational Network**, categorizing competencies into 4 architectural layers with illuminated circuit bus traces connecting complementary patterns and case studies.
3. **Cybernetic Schematic Avatar & HUD Diagnostics**, embedding the uploaded portrait into a glowing circuit frame with reticle cursor tracking and telemetry annotations (`LINK STATUS: OPTIMAL`, `NETWORK INTEGRITY: 99.8%`, `DATA BUS`).
4. **Circuit Bus Conduits for Simulators**, visualizing packet races and breaker trip arcs.
5. **Universal Visual Iconography & HUD Decorators** across all sections, headers, and footers.

## Technical Context

**Language/Version**: TypeScript 5.x, Astro 5.x, React 19  
**Primary Dependencies**: `@astrojs/react`, `tailwindcss` (v4 with `@tailwindcss/vite`), `lucide-react`  
**Storage**: Static content collections (`astro:content`), client-side reactive state (React `useState`, `useRef`)  
**Testing**: Astro check (`yarn astro check`), TypeScript compilation (`yarn tsc --noEmit`), responsive browser validation  
**Target Platform**: Modern web browsers (Chromium, Firefox, Safari, WebKit Mobile)  
**Project Type**: High-performance static web application with interactive client-side React islands  
**Performance Goals**: 60 FPS animation rate during circuit packet pulses and reticle tracking; sub-100ms interaction latency; Lighthouse Performance & Accessibility 95+  
**Constraints**: Zero external heavy 3D canvas libraries; pure vector SVG and GPU-accelerated CSS animations; strict `prefers-reduced-motion` compliance  
**Scale/Scope**: 3 project architecture blueprints, 1 4-tier skills circuit board, 3 enhanced simulators, 1 hero avatar module, global cyber HUD accents  

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Principle I (Library-First / Component Isolation)**: All interactive visual widgets (`ArchitectureExplorer`, `SkillsCircuitBoard`, `SchematicAvatar`) are isolated, self-contained React components with strictly typed props contracts. (PASS)
- **Principle II (Simplicity & Zero-Bloat)**: Implemented using native SVG, Tailwind CSS, and React state rather than heavy 150KB+ graph libraries like Cytoscape or Three.js. (PASS)
- **Principle III (Accessibility & Motion)**: Full WCAG AA color contrast and comprehensive `prefers-reduced-motion` media query fallbacks. (PASS)

## Project Structure

### Documentation (this feature)

```text
specs/002-visual-cyber-schematic/
├── plan.md              # This implementation plan
├── research.md          # Phase 0 technology choices and architecture decisions
├── data-model.md        # Phase 1 data models and entity relationships
├── quickstart.md        # Phase 1 verification and run guide
├── contracts/           # Phase 1 component interfaces and prop contracts
│   ├── architecture-explorer.ts
│   └── skills-circuit-board.ts
└── checklists/
    └── requirements.md  # Specification quality checklist
```

### Source Code Layout

```text
public/
├── me-cyber-schematic.jpg        # Stylized cyber blueprint portrait asset

src/
├── components/
│   ├── Header.astro              # Updated with HUD telemetry and oscilloscope wave
│   ├── Hero.astro                # Updated with cyber frame styling and layout
│   ├── CaseStudiesSection.astro  # Houses case study architecture blueprints
│   ├── CaseStudyCard.astro       # Embeds ArchitectureExplorer
│   ├── SkillsMatrix.astro        # Houses SkillsCircuitBoard
│   ├── ContactFooter.astro       # Updated with cyber terminal footer accents
│   └── interactive/
│       ├── SchematicAvatar.tsx   # Updated with reference photo, reticle HUD, and telemetry
│       ├── ArchitectureExplorer.tsx # [NEW] Interactive step-by-step SVG architecture explorer
│       ├── SkillsCircuitBoard.tsx   # [NEW] 4-tier interactive skills circuit topology
│       ├── CasSimulator.tsx      # Enhanced with SVG circuit traces and packet pulses
│       ├── CircuitBreaker.tsx    # Enhanced with physical circuit trip visual arc
│       └── InventoryRace.tsx     # Enhanced with row lock collision visualization
│
├── data/
│   ├── projectBlueprints.ts      # [NEW] Nodes, circuit buses, and flow stages for case studies
│   ├── skillsTopology.ts         # [NEW] 4-tier skills with relations, icons, and case study links
│   ├── profile.ts                # Profile and telemetry configuration
│   └── skills.ts                 # Legacy data fallback
│
└── styles/
    └── global.css                # Added cyber circuit bus animations, glow filters, and scanlines
```

**Structure Decision**: Pure Astro + React Island architecture. Astro generates static, blazing-fast HTML for layout and text, while client-hydrated React islands (`client:visible`) power the interactive SVG blueprints and circuit boards without page bloat.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Custom SVG Circuit Architecture | Standard markdown text cannot convey distributed data flows (Outbox pattern, Deduplication rings, Mutex locks) clearly to hiring managers. | Static images would lack interactive stage stepping and responsive scaling; external graph libraries (React Flow) bloat bundle size by 150KB+. |
| Interactive Relational Skills Board | A flat pill list does not show architectural tiering or how tools connect across real production systems. | Static lists fail the user's explicit directive to "make the website more visual everywhere... also for the skills". |
