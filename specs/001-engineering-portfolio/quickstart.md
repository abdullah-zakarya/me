# Quickstart & Verification Guide: Personal Engineering Portfolio Platform

**Feature**: `specs/001-engineering-portfolio`  
**Target Domain**: [https://abdullahzakaria.com](https://abdullahzakaria.com)  
**Date**: 2026-09-04  

---

## 1. Prerequisites

- **Node.js**: v20.0.0 or higher (`node -v`)
- **Package Manager**: Yarn v1.22+ (`yarn -v`)
- **Git**: Installed and on branch `001-engineering-portfolio`

---

## 2. Environment Setup

Execute in repository root:

```bash
# 1. Install dependencies via Yarn
yarn install

# 2. Verify static assets exist in public/
ls -lh public/Abdullah_Ahmed_Ali_CV.pdf
ls -lh public/me.jpg
```

---

## 3. Local Development

Start the Astro development server:

```bash
yarn dev
```

The application initializes at `http://localhost:4321`.

---

## 4. End-to-End Validation Scenarios

### Scenario A: Master Diagnostic Header & CV Download (P1)
1. Open browser to `http://localhost:4321`.
2. Verify top diagnostic bar renders:
   - Green pulsing status dot: `System Status: Operational`.
   - Domain title: `abdullahzakaria.com`.
   - Navigation links: `[Architecture]`, `[Case Studies]`, `[Interactive Demos]`, `[Skills]`.
3. Click `[Download CV (PDF)]` button in header or hero section.
4. **Expected Outcome**: `Abdullah_Ahmed_Ali_CV.pdf` initiates immediate download without redirects or 404 errors.

---

### Scenario B: Cybernetic Avatar Node 0 & Reticle Probe (P2)
1. Hover cursor over the portrait avatar card in the Hero section.
2. **Expected Outcome**:
   - HUD reticle follows cursor movements across the photo.
   - SVG circuit bus traces illuminate with cyan/blue pulse animations.
   - Telemetry status badges (`NODE://0_ROOT`, `SYS_READY`, `AMQP_0_9_1`) display crisp monospaced text.

---

### Scenario C: CAS Token Rotation Race Simulator (P1)
1. Scroll to the **Interactive Simulators** section.
2. Locate the **Atomic CAS Token Rotation** widget.
3. Ensure "Grace Period Window" toggle is **Active (5s)**.
4. Click **"Simulate 2 Concurrent Multi-Tab Refreshes"**.
5. **Expected Outcome**:
   - Tab 1 commits version 1 $\rightarrow$ 2 (HTTP 200).
   - Tab 2 hits CAS version mismatch (`count === 0`), evaluates active grace period, and converges on version 2 (HTTP 200).
   - Session remains active and intact.
6. Toggle "Grace Period" to **Inactive** and repeat.
7. **Expected Outcome**: Tab 2 reports session invalidation / forced re-auth (HTTP 401).

---

### Scenario D: Concurrency Inventory Decrement Battle (P1)
1. Locate the **Concurrency Inventory Battle** widget (Initial Stock: 1).
2. Set mode to **Naive Implementation** and click **"Run Concurrent Orders"**.
3. **Expected Outcome**: Both User A and User B read stock 1, write stock 0. Final stock reports `-1` with a red oversold warning.
4. Switch mode to **Atomic SQL Decrement** and click **"Run Concurrent Orders"**.
5. **Expected Outcome**: User A succeeds (`affected_rows: 1`); User B receives immediate rejection (`affected_rows: 0`, HTTP 400). Final stock remains safe at `0`.

---

### Scenario E: 3-State Circuit Breaker & RabbitMQ Fallback (P1)
1. Locate the **3-State Circuit Breaker** widget (Initial State: `CLOSED / Green`).
2. Click **"Simulate Upstream AI Outage"** 5 times.
3. **Expected Outcome**:
   - Failure counter increments ($1 \rightarrow 5$).
   - On 5th error, state trips to `OPEN / Red`.
   - New incoming requests route directly into `*.dlq` (Dead-Letter Queue).
4. Click **"Restore Upstream Service"** or wait for cooldown.
5. **Expected Outcome**: State transitions to `HALF_OPEN / Yellow` for canary verification, then returns to `CLOSED / Green` after successful probes.

---

### Scenario F: Flagship Case Studies & Blueprint Cards (P1)
1. Navigate to the **Case Studies** section.
2. Verify all three module cards render:
   - `MODULE_ID: OUTBOX-01` — Multi-Tenant Educational Platform
   - `MODULE_ID: AMQP-02` — Event-Driven Multi-Modal AI Ingestion Pipeline
   - `MODULE_ID: STATE-03` — High-Concurrency Temporal E-Commerce Platform
3. **Expected Outcome**: Every card contains structured architecture bullet points, core technology badges, and quantified telemetry metrics.

---

### Scenario G: Terminal 404 Incident Recovery (P2)
1. In browser, navigate to an invalid route: `http://localhost:4321/invalid-route-test`.
2. **Expected Outcome**:
   - Custom terminal-themed 404 page renders with dark grid chassis.
   - Incident alert: `[ERR_ROUTE_NOT_FOUND]: Requested node is not in routing table`.
   - Click `[> RETURN TO DASHBOARD]` returns user cleanly to `/`.

---

## 5. Production Build & Static Validation

Verify production packaging and static bundle integrity:

```bash
# 1. Type check and compile production bundle
yarn build

# 2. Preview production build locally
yarn preview
```

Static output builds into `dist/` with 0 server-side runtime dependencies, ready for Cloudflare Pages deployment.
