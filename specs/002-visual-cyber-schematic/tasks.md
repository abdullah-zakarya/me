# Tasks: Cybernetic Visual Overhaul & Interactive Blueprint Experience

**Input**: Design documents from `specs/002-visual-cyber-schematic/` (`spec.md`, `plan.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`)  
**Feature Branch**: `002-visual-cyber-schematic`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`  

---

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., [US1], [US2], [US3], [US4], [US5])
- Every task includes an exact file path

---

## Phase 1: Setup (Shared Styling & Asset Infrastructure)

**Purpose**: Establish base cyber aesthetic tokens, CSS animation keyframes, and reference assets.

- [x] T001 Verify asset availability and verify public portrait path in public/me-cyber-schematic.jpg
- [x] T002 [P] Add cyber circuit utility classes, neon bus glow keyframes, and tabular number formatting in src/styles/global.css

---

## Phase 2: Foundational (Data Structures & Shared Circuit Components)

**Purpose**: Core data schemas and vector primitives that MUST be in place before user story components render.

**⚠️ CRITICAL**: Blocking prerequisite for all visual architecture explorers and skills boards.

- [x] T003 [P] Create data structures and project architecture blueprints for all 3 case studies in src/data/projectBlueprints.ts
- [x] T004 [P] Create 4-tier skills topology data with relational links, icons, and case study references in src/data/skillsTopology.ts
- [x] T005 [P] Create shared SVG circuit symbols and helper components (chips, buses, terminals) in src/components/ui/CircuitSymbols.tsx

**Checkpoint**: Foundational schemas and circuit components ready. User story implementation can now proceed.

---

## Phase 3: User Story 1 - Visual Project Architecture Blueprints & Flow Explorer (Priority: P1) 🎯 MVP

**Goal**: Deliver interactive vector SVG architecture blueprints for each featured case study with step-by-step flow exploration and simulated request tracing.

**Independent Test**: Navigate to Case Studies section; verify all 3 projects display dedicated visual diagrams with icons and conduits; click step controls or "[TRACE REQUEST]" and observe glowing packet transitions and live state telemetry.

### Implementation for User Story 1

- [x] T006 [US1] Implement reusable interactive vector SVG component ArchitectureExplorer.tsx with stage stepping and request tracing in src/components/interactive/ArchitectureExplorer.tsx
- [x] T007 [US1] Embed ArchitectureExplorer within case study cards and configure responsive viewport layout in src/components/CaseStudyCard.astro
- [x] T008 [US1] Update case studies section container with cyber schematic framing and section telemetry badges in src/components/CaseStudiesSection.astro

**Checkpoint**: User Story 1 complete. All case studies feature rich, interactive architecture flow diagrams.

---

## Phase 4: User Story 2 - Visual Skills Circuit Board & Connected Architectural Topology (Priority: P1)

**Goal**: Transform the skills matrix into an interactive 4-tier circuit board matrix with illuminated relational bus traces connecting related competencies and linking to project case studies.

**Independent Test**: Navigate to Skills section; verify 4 architectural tiers with technology icons; hover/click on any skill (e.g., PostgreSQL or Go) and observe glowing circuit paths highlighting related skills and badging corresponding case studies.

### Implementation for User Story 2

- [x] T009 [US2] Implement 4-tier interactive SkillsCircuitBoard.tsx with glowing SVG circuit bus traces and relational hover highlighting in src/components/interactive/SkillsCircuitBoard.tsx
- [x] T010 [US2] Integrate SkillsCircuitBoard into the skills section, replacing static pill tags with the interactive circuit matrix in src/components/SkillsMatrix.astro

**Checkpoint**: User Story 2 complete. The skills section operates as an interactive systems architecture circuit board.

---

## Phase 5: User Story 3 - Cybernetic HUD Aesthetics & Schematic Identity Experience (Priority: P1)

**Goal**: Embed the reference cyber schematic portrait in the Hero section and establish global HUD telemetry across headers, frames, and diagnostic terminals.

**Independent Test**: Load home screen; verify the avatar renders public/me-cyber-schematic.jpg with glowing PCB chassis and live cursor reticle tracking; verify HUD telemetry labels (LINK STATUS, NETWORK INTEGRITY, DATA BUS) in header, hero, and footer.

### Implementation for User Story 3

- [x] T011 [US3] Update SchematicAvatar.tsx to mount public/me-cyber-schematic.jpg with glowing chassis frame, coordinate reticle tracking, and HUD hardware telemetry in src/components/interactive/SchematicAvatar.tsx
- [x] T012 [US3] Update hero narrative layout, action buttons, and telemetry micro-badges in src/components/Hero.astro
- [x] T013 [US3] Add live environmental status indicators, oscilloscope waveform graphics, and cyber jump links in src/components/Header.astro
- [x] T014 [US3] Update footer with cyber console styling, coordinate links, and system telemetry in src/components/ContactFooter.astro

**Checkpoint**: User Story 3 complete. The portfolio presents an unforgettable, unified cybernetic schematic identity faithful to the reference photo.

---

## Phase 6: User Story 4 - Visualized Concurrency & Failure Simulators with Circuit Flow (Priority: P2)

**Goal**: Enhance interactive simulators with visual circuit bus tracks, animated packet races, row-lock collision counters, and physical circuit trip arcs.

**Independent Test**: Run multi-tab refresh simulation in CAS simulator; toggle Naive/Atomic in Inventory Race; trigger failure threshold in Circuit Breaker; verify animated packet flow along conduits and physical circuit trip visual states.

### Implementation for User Story 4

- [x] T015 [P] [US4] Add dual animated circuit bus tracks and version comparison lock node to CAS simulator in src/components/interactive/CasSimulator.tsx
- [x] T016 [P] [US4] Add database row-lock circuit conduits and visual race collision counter to Inventory simulator in src/components/interactive/InventoryRace.tsx
- [x] T017 [P] [US4] Add physical circuit switch trip animation and fallback dead-letter conduit to Circuit Breaker simulator in src/components/interactive/CircuitBreaker.tsx
- [x] T018 [US4] Update simulator section container with circuit bus connections and telemetry indicators in src/components/SimulatorsSection.astro

**Checkpoint**: User Story 4 complete. Simulators provide vivid visual intuition for distributed systems concepts.

---

## Phase 7: User Story 5 - Omnipresent Engineering Iconography & Micro-Telemetry (Priority: P2)

**Goal**: Ensure every data point, terminal output, and auxiliary screen features dedicated engineering icons and micro-telemetry readouts.

**Independent Test**: Inspect terminal probe and 404 page; verify all metrics include visual trend bars, protocol icons, and system health readouts.

### Implementation for User Story 5

- [x] T019 [P] [US5] Enhance terminal probe output with micro-gauges, icon badges, and system telemetry in src/components/TerminalProbe.astro
- [x] T020 [P] [US5] Update 404 diagnostic screen with cyber schematic crash telemetry in src/pages/404.astro

**Checkpoint**: User Story 5 complete. Consistent visual engineering iconography established across all secondary touchpoints.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Cross-cutting verification, performance auditing, accessibility validation, and build checks.

- [x] T021 [P] Validate prefers-reduced-motion across all SVG animations and reticle tracking in src/styles/global.css
- [x] T022 Run TypeScript type-checking and Astro build verification using yarn astro check and yarn build
- [x] T023 Execute end-to-end verification against all scenarios in specs/002-visual-cyber-schematic/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

```mermaid
flowchart TD
    Setup[Phase 1: Setup] --> Foundational[Phase 2: Foundational]
    Foundational --> US1[Phase 3: US1 Project Architecture Blueprints - MVP]
    Foundational --> US2[Phase 4: US2 Skills Circuit Board]
    Foundational --> US3[Phase 5: US3 Cyber HUD & Avatar]
    US1 --> US4[Phase 6: US4 Simulators Circuit Flow]
    US2 --> US4
    US3 --> US5[Phase 7: US5 Iconography & Micro-Telemetry]
    US4 --> Polish[Phase 8: Polish & Build Validation]
    US5 --> Polish
```

### Parallel Opportunities

- **Phase 1 (Setup)**: `T002` can proceed in parallel with `T001`.
- **Phase 2 (Foundational)**: `T003`, `T004`, and `T005` touch completely different files and can execute simultaneously.
- **Phase 3 & Phase 4 & Phase 5**: Once Phase 2 completes, `US1`, `US2`, and `US3` can be developed independently without file collisions.
- **Phase 6 (Simulators)**: `T015`, `T016`, and `T017` each target separate simulator files and can execute in parallel.
- **Phase 7 (Iconography)**: `T019` and `T020` can execute in parallel.

---

## Implementation Strategy

### MVP First (User Stories 1, 2 & 3)
1. Complete **Phase 1 (Setup)** and **Phase 2 (Foundational)**.
2. Complete **Phase 3 (US1 Project Architecture Flow Explorer)**: Evaluators immediately see visual architecture diagrams for all projects.
3. Complete **Phase 4 (US2 Skills Circuit Board)**: Evaluators can explore interconnected technical competencies.
4. Complete **Phase 5 (US3 Cyber Avatar & HUD)**: Elevates the visual first impression using the reference cyber schematic photo.
5. Validate against `quickstart.md` Scenario 1, Scenario 2, and Scenario 3.

### Incremental Delivery (User Stories 4, 5 & Polish)
1. Complete **Phase 6 (US4 Simulators)**: Enhances existing simulators with circuit bus packet animation.
2. Complete **Phase 7 (US5 Iconography & Micro-Telemetry)**: Polishes terminal probes, badges, and 404 page.
3. Complete **Phase 8 (Polish & Verification)**: Run full build and accessibility checks (`yarn astro check`, `yarn build`).
