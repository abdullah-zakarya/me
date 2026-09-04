# Tasks: Personal Engineering Portfolio Platform (abdullahzakaria.com)

**Input**: Design documents from `specs/001-engineering-portfolio/` ([spec.md](spec.md), [plan.md](plan.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/](contracts/), [quickstart.md](quickstart.md))

**Prerequisites**: `plan.md` (required), `spec.md` (required for user stories), `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Tests**: Tests are not explicitly mandated by the feature specification for this static portfolio; end-to-end scenario validation is executed via `quickstart.md` and type/build checks (`yarn astro check`, `yarn build`).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story increment.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization, directory structure, package configuration, and base dependencies.

- [ ] T001 Initialize Astro v4+ workspace with TypeScript strict mode and Yarn configuration in `package.json` and `tsconfig.json`
- [ ] T002 Install runtime dependencies (`@astrojs/tailwind`, `@astrojs/react`, `lucide-react`, `framer-motion`, `clsx`, `tailwind-merge`) via Yarn in `package.json`
- [ ] T003 [P] Configure Astro integrations and static output mode in `astro.config.mjs`
- [ ] T004 [P] Configure Tailwind CSS with custom cybernetic chassis and signal color tokens in `tailwind.config.mjs`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core static assets, layout shells, content collection schemas, and domain data models that all user stories depend upon.

**⚠️ CRITICAL**: Must complete before user story implementation begins.

- [ ] T005 Populate public static assets including CV document in `public/Abdullah_Ahmed_Ali_CV.pdf` and portrait photograph in `public/me.jpg`
- [ ] T006 [P] Create global SEO metadata, OpenGraph tags, and Google Fonts preload component in `src/components/BaseHead.astro`
- [ ] T007 [P] Create master layout shell with dark industrial engineering grid and chassis styles in `src/layouts/RootLayout.astro`
- [ ] T008 [P] Define Astro Content Collections schema using Zod for case studies in `src/content/config.ts`
- [ ] T009 [P] Implement centralized profile, contact, and telemetry data models adhering to contracts in `src/data/profile.ts`

**Checkpoint**: Foundation ready — user story implementation can now begin.

---

## Phase 3: User Story 1 - Technical Leadership Evaluation & Candidate Verification (Priority: P1) 🎯 MVP

**Goal**: Enable hiring managers, CTOs, and recruiters to instantly evaluate Abdullah's core engineering focus, location/remote availability, contact channels, live operational telemetry, and download the verified ATS CV.

**Independent Test**: Load page, verify engineer headline, geographic coordinates, and telemetry readouts; click CV download button to confirm direct PDF delivery; verify phone, email, and social profile links open proper application handlers and external URLs.

- [ ] T010 [P] [US1] Implement Hero section component with engineer headline, bio summary, location coordinates, and direct contact buttons in `src/components/Hero.astro`
- [ ] T011 [P] [US1] Implement interactive simulated terminal probe response block displaying uptime and architecture telemetry in `src/components/TerminalProbe.astro`
- [ ] T012 [P] [US1] Implement contact footer component with direct phone (`tel:`), email (`mailto:`), and verified social links in `src/components/ContactFooter.astro`
- [ ] T013 [US1] Integrate Hero, Terminal Probe, and Contact Footer into main page shell in `src/pages/index.astro`

**Checkpoint**: At this point, User Story 1 is fully functional and delivers an independently testable MVP.

---

## Phase 4: User Story 2 - Interactive Concurrency & Fault-Tolerance Simulators (Priority: P1)

**Goal**: Deliver interactive, client-side visual switchboards demonstrating solutions to distributed systems and backend challenges: Atomic CAS token refresh under race conditions, atomic inventory allocation vs naive overselling, and 3-state circuit breaker failover.

**Independent Test**: Interact with each simulator island: trigger CAS concurrent refresh with grace period toggle; switch inventory naive vs atomic decrements; trip circuit breaker with simulated outages, verify DLQ routing, and observe half-open recovery.

- [ ] T014 [P] [US2] Implement Atomic Compare-and-Swap (CAS) Token Rotation simulator island with multi-tab state machine and grace period toggle in `src/components/interactive/CasSimulator.tsx`
- [ ] T015 [P] [US2] Implement Concurrency Inventory Allocation Battle simulator island comparing naive read-modify-write against atomic SQL decrements in `src/components/interactive/InventoryRace.tsx`
- [ ] T016 [P] [US2] Implement 3-State Circuit Breaker & RabbitMQ Fallback simulator island with CLOSED/OPEN/HALF_OPEN transitions and DLQ routing in `src/components/interactive/CircuitBreaker.tsx`
- [ ] T017 [US2] Implement container section with hardware switchboard styling and mount simulator islands via `client:visible` in `src/components/SimulatorsSection.astro`
- [ ] T018 [US2] Integrate SimulatorsSection into the main page dossier in `src/pages/index.astro`

**Checkpoint**: User Stories 1 AND 2 are functional, providing tangible interactive evidence of concurrency mastery.

---

## Phase 5: User Story 3 - Architectural Case Study Deep-Dives & Impact Verification (Priority: P1)

**Goal**: Present flagship engineering project case studies formatted as industrial blueprint cards detailing architectural challenges, solutions (Transactional Outbox, Multi-modal Ingestion, State Machines), and quantified business metrics.

**Independent Test**: Inspect all three case study cards, verifying complete module ID tags, technical problem summaries, architecture highlights, and telemetry metrics without layout overflow.

- [ ] T019 [P] [US3] Create Multi-Tenant LMS & Transactional Outbox case study Markdown document in `src/content/case-studies/edtech-platform.md`
- [ ] T020 [P] [US3] Create Event-Driven Multi-Modal AI Ingestion Pipeline case study Markdown document in `src/content/case-studies/ai-pipeline.md`
- [ ] T021 [P] [US3] Create High-Concurrency Temporal E-Commerce Platform case study Markdown document in `src/content/case-studies/temporal-store.md`
- [ ] T022 [P] [US3] Implement CaseStudyCard component with industrial module frame, corner screws, telemetry ribbons, and expandable deep-dive sections in `src/components/CaseStudyCard.astro`
- [ ] T023 [US3] Query Astro Content Collections and render case study grid in `src/components/CaseStudiesSection.astro` and integrate into `src/pages/index.astro`

**Checkpoint**: User Stories 1, 2, and 3 are functional; core candidate evaluation and technical validation are complete.

---

## Phase 6: User Story 4 - Technical Skills Taxonomy & Domain Competencies Inspection (Priority: P2)

**Goal**: Provide a high-density, structured matrix of technical capabilities, programming runtimes, backend architectures, storage engines, queues, DevOps tools, and academic credentials.

**Independent Test**: Verify the skills matrix organizes competencies into 6 distinct categories with clear badges and accurate academic degree details.

- [ ] T024 [P] [US4] Create technical skills and academic credentials dataset adhering to contracts in `src/data/skills.ts`
- [ ] T025 [US4] Implement scannable, high-density Skills Matrix component with category grouping and academic degree details in `src/components/SkillsMatrix.astro`
- [ ] T026 [US4] Integrate SkillsMatrix component into the main page dossier in `src/pages/index.astro`

**Checkpoint**: User Stories 1 through 4 are functional.

---

## Phase 7: User Story 5 - Responsive Navigation, Cybernetic Visual Immersion & Accessible Interaction (Priority: P2)

**Goal**: Unify the platform under an industrial diagnostic console theme with a persistent header rail, interactive schematic avatar ("Node 0") with cursor HUD tracking, and custom terminal 404 incident recovery page.

**Independent Test**: Test header anchor jumping across sections; hover avatar on desktop to verify HUD crosshair and SVG pulse traces; access an invalid URL to confirm terminal 404 page and recovery action.

- [ ] T027 [P] [US5] Implement sticky Master Header diagnostic bar with domain branding, live status pulsing indicator, smooth navigation anchor links, and CV download button in `src/components/Header.astro`
- [ ] T028 [P] [US5] Implement cybernetic Node 0 SchematicAvatar React island with interactive HUD reticle tracking and animated SVG circuit bus conduits in `src/components/interactive/SchematicAvatar.tsx`
- [ ] T029 [P] [US5] Implement custom terminal-themed 404 incident recovery page in `src/pages/404.astro`
- [ ] T030 [US5] Mount SchematicAvatar into Hero component and integrate Header across `src/layouts/RootLayout.astro` and `src/pages/index.astro`

**Checkpoint**: All user stories are functional and interconnected with polished visual theme and navigation.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Quality hardening, accessibility compliance, build validation, and end-to-end verification.

- [ ] T031 [P] Verify WCAG 2.1 AA accessibility contrast ratios and keyboard navigation focus rings across all interactive controls in `src/styles/global.css`
- [ ] T032 [P] Add `prefers-reduced-motion` CSS media query overrides for smooth animations and pulse indicators in `src/styles/global.css`
- [ ] T033 Run type checks and static build verification using `yarn build` and `yarn astro check`
- [ ] T034 Execute end-to-end quickstart validation scenarios from `specs/001-engineering-portfolio/quickstart.md` in local browser preview

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup)
     │
     ▼
Phase 2 (Foundational)
     │
     ├───────────────────────┬───────────────────────┐
     ▼                       ▼                       ▼
Phase 3 (User Story 1: P1) Phase 4 (User Story 2: P1) Phase 5 (User Story 3: P1)
     │                       │                       │
     └───────────────────────┼───────────────────────┘
                             ▼
                   Phase 6 (User Story 4: P2)
                             │
                             ▼
                   Phase 7 (User Story 5: P2)
                             │
                             ▼
                   Phase 8 (Polish & QA)
```

### User Story Dependencies

- **User Story 1 (P1)**: Depends on Phase 2 Foundational. Can be delivered and verified as an immediate standalone MVP.
- **User Story 2 (P1)**: Depends on Phase 2 Foundational. Integrates into `index.astro` alongside US1.
- **User Story 3 (P1)**: Depends on Phase 2 Foundational (specifically T008 Content Collections). Integrates into `index.astro`.
- **User Story 4 (P2)**: Depends on Phase 2 Foundational. Integrates into `index.astro`.
- **User Story 5 (P2)**: Integrates with Header (T027) and Hero (T028), adding navigation anchors across all previous sections.

---

## Parallel Opportunities

### Setup & Foundation Parallelism
- `T003` (Astro config) and `T004` (Tailwind config) can execute in parallel.
- `T006` (BaseHead), `T007` (RootLayout), `T008` (Content config), and `T009` (Profile data) can execute in parallel once static assets (T005) are staged.

### User Story Parallelism
- Simulators in User Story 2 (`T014`, `T015`, `T016`) modify independent files and can be authored in parallel.
- Case study markdown files (`T019`, `T020`, `T021`) can be authored in parallel.
- SchematicAvatar (`T028`) and Header (`T027`) in User Story 5 can be implemented in parallel.

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete **Phase 1: Setup** (`T001` - `T004`).
2. Complete **Phase 2: Foundational** (`T005` - `T009`).
3. Complete **Phase 3: User Story 1** (`T010` - `T013`).
4. **Checkpoint**: Validate MVP locally (`yarn dev`). Verify bio, coordinates, terminal probe, and CV download work cleanly.

### Incremental Delivery of Rich Features
5. Implement **Phase 4: Simulators** (`T014` - `T018`) to establish live concurrency proof.
6. Implement **Phase 5: Case Studies** (`T019` - `T023`) to showcase deep architectural delivery.
7. Implement **Phase 6: Skills Matrix** (`T024` - `T026`) for complete recruiter keyword coverage.
8. Implement **Phase 7: Navigation & Cybernetic Avatar** (`T027` - `T030`) for high visual immersion.
9. Finalize with **Phase 8: Polish & QA** (`T031` - `T034`).
