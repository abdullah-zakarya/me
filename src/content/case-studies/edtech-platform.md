---
title: "Multi-Tenant Real-Time Educational Platform"
moduleId: "MODULE_ID: OUTBOX-01"
service: "REALTIME_LMS_TENANCY"
statusBadge: "Private Client Delivery / Beta"
featuredOrder: 1
coreTech:
  - "NestJS 11"
  - "PostgreSQL 16"
  - "Prisma ORM"
  - "Redis 7"
  - "BullMQ"
  - "Socket.IO"
  - "Cloudinary"
summary: "Engineered a high-concurrency educational platform with strict multi-tenant data isolation, dual-phase transactional outbox message dispatch, route-level hierarchical RBAC, and cryptographically signed media security."
highlights:
  - title: "Dual-Phase Transactional Outbox"
    description: "Combined post-commit BullMQ immediate dispatch with a 30-second background polling sweep backstop, guaranteeing zero event loss across network splits."
  - title: "Hierarchical Dual-RBAC Engine"
    description: "Scoped global platform permissions separately from tenant-scoped cohort authorizations, enforcing least privilege across 12 distinct administrative tiers."
  - title: "Confidential Media Delivery Proxy"
    description: "Constructed a Cloudinary signed upload proxy generating 120-second HMAC-SHA256 authenticated URLs to prevent unauthorized viewing of payment receipts."
  - title: "Comprehensive Automated Test Harness"
    description: "Built 530+ Jest unit and integration tests executing against isolated containerized test databases to verify ACID transactional invariants."
metrics:
  - label: "Automated Test Suite"
    value: "530+ Tests"
    context: "Unit and integration tests with zero flakiness"
  - label: "Outbox Delivery Guarantee"
    value: "99.999%"
    context: "Zero duplicate executions or dropped domain events"
  - label: "Signed Proxy TTL"
    value: "120s"
    context: "Cryptographic HMAC security for sensitive payment receipts"
---

### Problem Statement

In enterprise e-learning platforms, high concurrent traffic during live lecture sessions and course registration drops frequently creates data consistency hazards. Typical pain points include dual-booking races, desynchronized notification delivery between relational databases and WebSocket sockets, and unauthorized horizontal access across tenant organizations.

### Architectural Solution

#### 1. Dual-Phase Transactional Outbox Pattern
Rather than publishing domain events directly to message queues within active database transactions (which causes race conditions if queues fail or database transactions roll back), events are committed directly to an `Outbox` table within the primary ACID transaction boundary:

1. **Phase A (Immediate Dispatch):** Immediately following a successful database commit, the runtime dispatches a BullMQ queue job with sub-10ms latency.
2. **Phase B (Sweeper Backstop):** A scheduled background worker queries pending unacknowledged outbox records older than 30 seconds to catch any network partitions, ensuring guaranteed at-least-once delivery with deduplication idempotency keys.

#### 2. Tenant Isolation & Hierarchical Dual-RBAC
Engineered NestJS guards that decouple global platform administration from tenant-specific permissions. Custom parameter decorators inject tenant context into Prisma middleware, ensuring all database reads and writes automatically enforce tenant foreign key boundaries without leaking student records across organizations.

#### 3. Ephemeral Media Proxy
Direct client uploads of payment receipts and confidential audit attachments are proxied through an ephemeral signing gateway. Generated upload signatures expire within 120 seconds, ensuring zero long-term exposure of sensitive transaction proof on public CDNs.
