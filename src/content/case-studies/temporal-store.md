---
title: "High-Concurrency Temporal E-Commerce Platform"
moduleId: "MODULE_ID: STATE-03"
service: "TEMPORAL_ORDER_ENGINE"
statusBadge: "In Production"
featuredOrder: 3
coreTech:
  - "NestJS"
  - "TypeScript"
  - "PostgreSQL"
  - "Redis"
  - "Docker Compose"
  - "GitHub Actions"
  - "Nginx"
summary: "Architected a high-concurrency order processing engine utilizing Gang-of-Four state machine design patterns, declarative Redis caching pipelines reducing database read volume by 75%, and distributed mutex synchronization."
highlights:
  - title: "Polymorphic State Machine Lifecycles"
    description: "Encapsulated 8 discrete order lifecycle stages into isolated state classes, preventing invalid transition races (e.g. refunding an unfulfilled or canceled order)."
  - title: "Declarative Redis Caching Decorators"
    description: "Built custom @RedisCache and @DeleteCache decorators utilizing Redis sets and pipelined batch invalidations, cutting database load by 75%."
  - title: "Distributed Mutual Exclusion Locks"
    description: "Coordinated scheduled maintenance routines across multi-pod clusters via atomic Redis SET NX EX distributed locks, preventing duplicate execution."
  - title: "Atomic Conditional SQL Concurrency"
    description: "Prevented negative inventory balances and overselling by enforcing single-statement conditional SQL updates with strict row count assertions."
metrics:
  - label: "Database Read Reduction"
    value: "75%"
    context: "Declarative Redis set invalidation pipelines"
  - label: "Order Lifecycle Stages"
    value: "8 States"
    context: "Polymorphic state classes with zero invalid transitions"
  - label: "Distributed Lock TTL"
    value: "Atomic SET NX"
    context: "Zero duplicate cron executions across horizontal pods"
---

### Problem Statement

During high-volume seasonal flash sales, e-commerce architectures face severe contention on hot inventory rows, database CPU spikes from un-cached catalog queries, and race conditions resulting in ghost orders, overselling, and invalid state transitions (such as double-refunding or shipping canceled items).

### Architectural Solution

#### 1. Polymorphic Order State Machine (GoF Pattern)
Replaced fragile multi-branch `if/else` status checks with a robust State design pattern:
- The order context delegates actions (such as `pay()`, `fulfill()`, `cancel()`, `refund()`) to dedicated state handlers (`PendingPaymentState`, `ProcessingState`, `ShippedState`, `CancelledState`).
- Invalid state transitions throw immediate, typed domain exceptions (`InvalidStateTransitionException`) before reaching database write operations.
- Factory classes reconstitute state handlers upon database entity hydration, ensuring business invariant enforcement across all application boundaries.

#### 2. Declarative Caching Decorators & Redis Sets
Engineered custom TypeScript method decorators to eliminate boilerplate caching code:
- `@RedisCache({ ttl: 300, keyPrefix: 'catalog' })` intercepts service calls, computing deterministic SHA hashes of query arguments and caching responses in Redis.
- Associated cache keys are registered in Redis `Set` structures grouped by domain entity.
- `@DeleteCache({ keyPrefix: 'catalog' })` utilizes Redis pipelines to perform atomic multi-key evictions whenever catalog mutations occur, maintaining cache coherence while reducing PostgreSQL read load by 75%.

#### 3. Distributed Mutex for Clustered Cron Execution
In multi-container Docker deployments, multiple horizontal application pods execute background tasks. To prevent duplicate executions (such as running payment settlement or stock audits concurrently on 3 pods):
- Scheduled tasks acquire an atomic distributed lock via Redis `SET resource_key node_id NX EX 30`.
- Only the node that acquires the lock executes the cron routine, releasing it upon completion via a safe Lua script assertion.
