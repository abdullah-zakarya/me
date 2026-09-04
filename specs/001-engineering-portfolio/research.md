# Architecture & Technology Research: Personal Engineering Portfolio Platform

**Feature**: `specs/001-engineering-portfolio`  
**Date**: 2026-09-04  
**Status**: Completed  

---

## 1. Web Framework & Rendering Architecture

### Decision: Astro (v4+) with Static Output (`output: 'static'`) & React Islands
- **Chosen**: Astro v4+ generating pure static HTML with selective client-side React hydration (`client:visible`).
- **Rationale**:
  - The portfolio is primarily a content-driven technical dossier (hero, case studies, skills taxonomy, credentials) which benefits from zero client-side JavaScript by default.
  - Interactive simulations (Atomic CAS, Inventory Race, Circuit Breaker) and the cybernetic schematic avatar require rich reactive state machines. Astro's island architecture isolates JavaScript execution strictly to those interactive components while keeping the surrounding page at 0 KB runtime overhead.
  - Static HTML output guarantees maximum Core Web Vitals (LCP < 1.0s, CLS = 0, FID/INP < 50ms) and effortless edge deployment.
- **Alternatives Considered**:
  - *Next.js (App Router / Pages)*: Excessive client-side runtime bundle overhead, complex static export configuration, and unnecessary SSR infrastructure for a portfolio site.
  - *Vite + Pure React SPA*: Poor default SEO, potential client hydration delay, and unnecessary JavaScript download for static reading sections.
  - *Vanilla HTML/JS*: Difficult component reusability and higher maintenance overhead for complex state machines in simulators.

---

## 2. Interactive Simulator Architecture (State Machines & Islands)

### Decision: React 18/19 with Lightweight State Machines & Framer Motion
- **Chosen**: Client-side React components mounted with `client:visible` using localized state hooks (`useState`, `useReducer`) and Framer Motion for step transitions.
- **Rationale**:
  - *CAS Token Rotator*: Requires multi-step concurrency tracking (Tab 1 vs Tab 2 version assertions, clock skew, grace period toggle). Local state with timed step sequences provides deterministic, reproducible animations.
  - *Inventory Concurrency Battle*: Requires comparing naive read-modify-write race conditions against atomic SQL execution (`UPDATE ... WHERE stock >= 1`). Split-screen dual-thread visualizers with distinct progress bars clearly demonstrate race conditions.
  - *3-State Circuit Breaker*: Implements a finite state machine (FSM) transitioning between `CLOSED`, `OPEN`, and `HALF_OPEN` with request failure counters and simulated dead-letter queue (DLQ) diverting.
  - Framer Motion provides declarative layout animations and smooth bar/line transitions without inflating the global bundle.
- **Alternatives Considered**:
  - *XState*: Overkill for compact portfolio demonstration widgets; adds substantial bundle size.
  - *Vanilla Canvas / WebGL*: Harder to maintain, non-accessible to screen readers, and excessive complexity for discrete state flow demonstrations.

---

## 3. Styling, Design System & Cybernetic Aesthetic

### Decision: Tailwind CSS with Custom Chassis & Signal Color Tokens
- **Chosen**: Tailwind CSS configured with custom dark-mode color tokens matching Direction C (Industrial Micro-Instrumentation & Cybernetic Data Bus Schematics):
  - Deep Core: `#06090e` (`chassis-950`)
  - Chassis Surface: `#0c121d` (`chassis-900`)
  - Hairline Chassis Borders: `#1e293b` (`border-slate-800`) / `#334155`
  - Primary Signal: `#00f2fe` (`signal-cyan`)
  - Secondary Signal: `#4facfe` (`signal-blue`)
  - Telemetry Normal: `#10b981` (`signal-emerald`)
  - Warning State: `#f59e0b` (`signal-amber`)
  - Fault/DLQ State: `#ef4444` (`signal-crimson`)
  - Monospace Typography: `JetBrains Mono` / `Fira Code` with tabular numbers
  - Display Typography: `Space Grotesk`
- **Rationale**:
  - Predefined design tokens enforce strict consistency across all components.
  - Utility-first classes compile down to minimal production CSS (< 15 KB gzipped).
  - High-contrast color values exceed WCAG 2.1 AA requirements (>= 4.5:1 contrast ratio against dark backgrounds).
- **Alternatives Considered**:
  - *CSS-in-JS (Styled Components / Emotion)*: Slower runtime performance, poor compatibility with Astro zero-JS static extraction.
  - *Raw Vanilla CSS*: Higher risk of utility duplication and inconsistent token drift across multiple components.

---

## 4. Case Study Authoring & Content Management

### Decision: Astro Content Collections with Markdown (`.md`)
- **Chosen**: Astro Content Collections (`src/content/config.ts` and `src/content/case-studies/*.md`) with strictly typed Zod schemas.
- **Rationale**:
  - Type-safe frontmatter schema guarantees that all required case study metadata (Module ID, service, status, tech stack badges, quantifiable metrics, architecture summary) are validated at build time.
  - Markdown enables structured technical writing, code block highlighting, and clean separation between narrative content and UI rendering components.
- **Alternatives Considered**:
  - *Headless CMS (Sanity / Contentful)*: Adds unnecessary network dependencies, build latency, and external API failure points for static portfolio content.
  - *Hardcoded JSON/TypeScript files*: Lacks ergonomic authoring for extensive technical deep-dives with formatting and lists.

---

## 5. Package Management & Build Tooling

### Decision: Yarn as Preferred Package Manager
- **Chosen**: `yarn` for all dependency management, script running, and CI commands.
- **Rationale**:
  - Directly aligns with user project preferences and existing workspace configurations.
  - Fast, deterministic lockfile resolution (`yarn.lock`).
- **Alternatives Considered**:
  - *npm*: Slower installs, contradicts user-specified preference.
  - *pnpm*: Requires custom store setup on certain CI/CD agents without added benefit for a compact single-package workspace.

---

## 6. Hosting, Edge Deployment & Domain Configuration

### Decision: Cloudflare Pages with Custom Apex Domain (`abdullahzakaria.com`)
- **Chosen**: Cloudflare Pages connected to the GitHub repository with standard static asset output (`dist/`).
- **Rationale**:
  - Global edge CDN provides sub-50ms TTFB worldwide with 0ms cold start latency.
  - Free automatic SSL/TLS certificate provisioning on custom domains (`abdullahzakaria.com` and `www.abdullahzakaria.com`).
  - Native GitHub integration provides preview deployments for pull requests and atomic production promotions on `master`.
  - Zero ongoing operational maintenance and zero hosting cost.
- **Alternatives Considered**:
  - *Vercel / Netlify*: Great platforms but lower bandwidth allowance on free tiers and unnecessary dynamic server functions.
  - *AWS S3 + CloudFront*: Unnecessary operational complexity (IAM policies, ACM certificate validation, Route 53 setup) for a personal portfolio site.

---

## 7. ATS-Optimized CV Distribution

### Decision: Direct Static Asset Delivery (`public/Abdullah_Ahmed_Ali_CV.pdf`)
- **Chosen**: Single static binary PDF in `public/` linked via clean anchor tags with download attributes and inline view fallback.
- **Rationale**:
  - Eliminates external file hosting dependencies (Google Drive, Dropbox) that may trigger permission prompts, link expiration, or slow redirect chains.
  - Evaluators and ATS scrapers can download or parse the file instantly in under 1 second.
- **Alternatives Considered**:
  - *Dynamic PDF generation on request*: High compute overhead, potential font rendering inconsistencies, slow load times.
