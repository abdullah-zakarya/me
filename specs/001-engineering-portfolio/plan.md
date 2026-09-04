# Implementation Plan: Personal Engineering Portfolio Platform (abdullahzakaria.com)

**Branch**: `001-engineering-portfolio` | **Date**: 2026-09-04 | **Spec**: [specs/001-engineering-portfolio/spec.md](spec.md)

**Input**: Feature specification from `specs/001-engineering-portfolio/spec.md`

## Summary

Build and deploy a static, edge-rendered personal engineering platform for Abdullah Ahmed Ali ([abdullahzakaria.com](https://abdullahzakaria.com)) on Cloudflare Pages. The site bridges high-density cybernetic hardware instrumentation with distributed backend architectures. It features an interactive cybernetic avatar ("Node 0"), three live client-side concurrency and fault-tolerance simulators (Atomic CAS token refresh, Concurrency inventory battle, 3-state circuit breaker fallback), three production case study blueprints, a categorized skills taxonomy, ATS-compatible CV download, and a terminal-themed diagnostic 404 page.

The technical approach uses Astro v4+ for zero-JS by default static HTML generation, React islands for lightweight client-side state machines, Tailwind CSS with custom industrial color tokens, and Yarn for dependency management.

---

## Technical Context

**Language/Version**: TypeScript 5+ / Node.js 20+  
**Package Manager**: Yarn (`yarn`)  
**Primary Dependencies**: Astro v4+, React 18/19, Tailwind CSS, Framer Motion, Lucide React, clsx, tailwind-merge  
**Storage**: Static pre-rendered HTML/assets; Astro Content Collections for Markdown case studies; Zero runtime database  
**Testing & Validation**: `yarn astro check`, `yarn tsc --noEmit`, `yarn build`, and browser scenario verification  
**Target Platform**: Cloudflare Pages (Global CDN, 0ms Cold Starts, Free Custom Domain SSL), Modern Web Browsers  
**Project Type**: Static Web Application with React Islands  
**Performance Goals**: Initial page load < 1.5s on global 4G; simulator UI response < 50ms; 0ms cold starts; Lighthouse Performance/SEO/Accessibility >= 95  
**Constraints**: Fully static edge deployment with 0 ongoing hosting costs; dark-mode-first high-contrast accessibility (WCAG 2.1 AA >= 4.5:1); responsive across 320px to 4K displays; pure client-side simulation logic  
**Scale/Scope**: Single-page engineering dossier (`index.astro`), custom 404 console (`404.astro`), 3 interactive React simulators, 3 markdown case studies, skills taxonomy, downloadable CV  

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle / Gate | Requirement | Status | Notes |
| :--- | :--- | :---: | :--- |
| **I. Static-First Edge Architecture** | Zero runtime server or database dependencies | **PASS** | Fully pre-rendered static HTML/CSS/JS deployed to Cloudflare Pages. |
| **II. Zero-JS Baseline with Isolated Islands** | Static prose and structure must not incur runtime JS overhead | **PASS** | Astro renders core layouts, case studies, and skills as zero-JS HTML; React is only loaded for interactive island components via `client:visible`. |
| **III. Concurrency & Systems Verifiability** | Architectural claims must be provable via live interactive simulators | **PASS** | CAS, Inventory Race, and Circuit Breaker widgets demonstrate exact failure modes and mitigations in browser. |
| **IV. High-Contrast Accessibility** | Visual hierarchy must meet WCAG 2.1 AA | **PASS** | Custom industrial tokens (`chassis-*`, `signal-*`) guarantee >= 4.5:1 text contrast ratios. |
| **V. Ergonomic Dependency Management** | Strictly follow project package manager convention | **PASS** | Uses `yarn` for all installations, scripts, and build executions. |

All gates PASS. No constitutional violations detected.

---

## Project Structure

### Documentation (this feature)

```text
specs/001-engineering-portfolio/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output: Architecture decisions & alternatives
├── data-model.md        # Phase 1 output: Entities & simulator state machines
├── quickstart.md        # Phase 1 output: Runnable validation guide
├── contracts/           # Phase 1 output: TypeScript interfaces & schemas
│   ├── profile.ts       # Profile telemetry & navigation contracts
│   ├── simulators.ts    # Simulator state machine & props contracts
│   ├── case-study.ts    # Case study frontmatter & card props contracts
│   └── skills.ts        # Skills taxonomy contracts
├── checklists/
│   └── requirements.md  # Spec quality validation checklist
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
abdullahzakaria/
├── public/
│   ├── Abdullah_Ahmed_Ali_CV.pdf    # Direct download ATS resume
│   ├── me.jpg                       # Portrait photograph for Node 0 avatar
│   ├── favicon.ico                  # Browser favicon
│   └── og-image.png                 # Social share preview card
├── src/
│   ├── components/
│   │   ├── BaseHead.astro           # Meta tags, OpenGraph, font preloads
│   │   ├── Header.astro             # Sticky chassis diagnostic rail & live status
│   │   ├── Hero.astro               # Title, bio, contact coordinates, mini terminal
│   │   ├── SkillsMatrix.astro       # Categorized technical capabilities & credentials
│   │   ├── CaseStudyCard.astro      # Industrial blueprint case study container
│   │   ├── ContactFooter.astro      # Direct communication links & copyright
│   │   └── interactive/             # React Islands (client:visible)
│   │       ├── SchematicAvatar.tsx  # Cybernetic Node 0 avatar with reticle probe
│   │       ├── CasSimulator.tsx     # Atomic CAS refresh token race widget
│   │       ├── InventoryRace.tsx    # Naive vs Atomic SQL inventory battle widget
│   │       └── CircuitBreaker.tsx   # 3-state failure tolerance simulator widget
│   ├── content/
│   │   ├── config.ts                # Astro Content Collections schema definition
│   │   └── case-studies/
│   │       ├── edtech-platform.md   # LMS Multi-tenancy & Transactional Outbox
│   │       ├── ai-pipeline.md       # RabbitMQ & Computer Vision workers
│   │       └── temporal-store.md    # State machines & atomic SQL caching
│   ├── layouts/
│   │   └── RootLayout.astro         # Master HTML shell with dark engineering grid
│   └── pages/
│       ├── index.astro              # Single-page engineering dossier
│       └── 404.astro                # Custom terminal-themed 404 incident page
├── astro.config.mjs                 # Astro configuration (Tailwind + React integrations)
├── tailwind.config.mjs              # Custom cyberpunk chassis & signal color tokens
├── tsconfig.json                    # Strict TypeScript compiler options
├── package.json                     # Project scripts and dependencies
└── yarn.lock                        # Yarn lockfile
```

**Structure Decision**: A single cohesive Astro application located at repository root, combining zero-JS Astro components with isolated React islands in `src/components/interactive/`. Case studies are stored as Markdown documents in `src/content/case-studies/` validated by Zod in `src/content/config.ts`.

---

## Complexity Tracking

*No constitutional violations or unjustified complexities exist. All components serve direct functional requirements from the feature specification.*
