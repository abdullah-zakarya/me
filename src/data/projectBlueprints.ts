export interface ArchitectureNodeData {
  id: string;
  label: string;
  sublabel: string;
  iconName: string;
  type: 'gateway' | 'queue' | 'worker' | 'database' | 'cache' | 'storage' | 'external';
  x: number; // percentage (0-100)
  y: number; // percentage (0-100)
  status: 'nominal' | 'active' | 'warning' | 'standby';
}

export interface CircuitBusData {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  protocol: string;
  label?: string;
  dataFlowDirection: 'forward' | 'bidirectional';
}

export interface FlowStageData {
  stepNumber: number;
  title: string;
  description: string;
  activeNodeIds: string[];
  activeBusIds: string[];
  telemetryCallout: {
    metric: string;
    value: string;
    status: 'optimal' | 'info' | 'warning';
  };
}

export interface ProjectArchitectureBlueprint {
  projectId: string;
  title: string;
  overview: string;
  nodes: ArchitectureNodeData[];
  buses: CircuitBusData[];
  stages: FlowStageData[];
}

export const projectBlueprints: Record<string, ProjectArchitectureBlueprint> = {
  'edtech-platform': {
    projectId: 'edtech-platform',
    title: 'Dual-Phase Transactional Outbox & Multi-Tenant Isolation',
    overview: 'High-reliability educational infrastructure ensuring zero event loss across tenants with atomic outbox dispatch and signed S3 tokens.',
    nodes: [
      { id: 'client', label: 'Client Ingress', sublabel: 'Student / Admin Request', iconName: 'Users', type: 'external', x: 8, y: 50, status: 'nominal' },
      { id: 'gateway', label: 'Tenant Gateway', sublabel: 'Namespace & RBAC Router', iconName: 'Globe', type: 'gateway', x: 30, y: 50, status: 'active' },
      { id: 'outbox', label: 'Transactional Outbox', sublabel: 'Atomic Message Table', iconName: 'Layers', type: 'queue', x: 55, y: 26, status: 'active' },
      { id: 'tenantDb', label: 'PostgreSQL Isolated DB', sublabel: 'Multi-Tenant Schemas', iconName: 'Database', type: 'database', x: 55, y: 74, status: 'nominal' },
      { id: 'worker', label: 'Sweep & Queue Worker', sublabel: 'Dual-Phase AMQP Consumer', iconName: 'Cpu', type: 'worker', x: 82, y: 26, status: 'nominal' },
      { id: 'vault', label: 'Encrypted S3 Vault', sublabel: 'Time-Bounded Presigned Tokens', iconName: 'ShieldCheck', type: 'storage', x: 82, y: 74, status: 'nominal' },
    ],
    buses: [
      { id: 'bus-1', fromNodeId: 'client', toNodeId: 'gateway', protocol: 'HTTP/2 TLS', label: 'REST API', dataFlowDirection: 'forward' },
      { id: 'bus-2', fromNodeId: 'gateway', toNodeId: 'outbox', protocol: 'ACID Commit', label: 'Atomic Insert', dataFlowDirection: 'forward' },
      { id: 'bus-3', fromNodeId: 'gateway', toNodeId: 'tenantDb', protocol: 'SQL Schema Route', label: 'Tenant Partition', dataFlowDirection: 'forward' },
      { id: 'bus-4', fromNodeId: 'outbox', toNodeId: 'worker', protocol: 'AMQP 0-9-1', label: 'Immediate + Sweep', dataFlowDirection: 'forward' },
      { id: 'bus-5', fromNodeId: 'worker', toNodeId: 'vault', protocol: 'Signed Token', label: 'Cryptographic Auth', dataFlowDirection: 'forward' },
    ],
    stages: [
      {
        stepNumber: 1,
        title: 'Tenant Routing & Authentication',
        description: 'Client ingress hits the Tenant Gateway which extracts JWT claims, resolves the workspace tenant namespace, and enforces role boundaries.',
        activeNodeIds: ['client', 'gateway'],
        activeBusIds: ['bus-1'],
        telemetryCallout: { metric: 'AUTH_LATENCY', value: '4.2ms', status: 'optimal' },
      },
      {
        stepNumber: 2,
        title: 'Atomic Outbox & Tenant Persistence',
        description: 'Business state and outgoing event payloads are committed atomically into PostgreSQL in a single database transaction, ensuring no orphan state.',
        activeNodeIds: ['gateway', 'outbox', 'tenantDb'],
        activeBusIds: ['bus-2', 'bus-3'],
        telemetryCallout: { metric: 'TX_CONSISTENCY', value: 'ACID STRICT', status: 'optimal' },
      },
      {
        stepNumber: 3,
        title: 'Dual-Phase Queue & Sweep Dispatch',
        description: 'An immediate message broker push alerts consumers with sub-10ms latency; a periodic background sweep backstop polls to recover any stalled payloads.',
        activeNodeIds: ['outbox', 'worker'],
        activeBusIds: ['bus-4'],
        telemetryCallout: { metric: 'EVENT_DELIVERY', value: '100% AT-LEAST-ONCE', status: 'optimal' },
      },
      {
        stepNumber: 4,
        title: 'Time-Bounded Presigned Asset Vaulting',
        description: 'Verified workers generate temporary, cryptographically signed S3 URLs for private educational course material, preventing public bucket exposure.',
        activeNodeIds: ['worker', 'vault'],
        activeBusIds: ['bus-5'],
        telemetryCallout: { metric: 'SIGNATURE_VALIDITY', value: '15 MIN TTL', status: 'optimal' },
      },
    ],
  },

  'ai-pipeline': {
    projectId: 'ai-pipeline',
    title: 'High-Throughput Multi-Modal AI Ingestion & Deduplication',
    overview: 'Ingestion pipeline handling 5,000+ monthly requests with pre-await deduplication and quantized embeddings to achieve <$1.50/mo total cost.',
    nodes: [
      { id: 'sources', label: 'Multi-Source Streams', sublabel: 'WebSockets & Polling Ingress', iconName: 'Radio', type: 'external', x: 8, y: 50, status: 'nominal' },
      { id: 'dedup', label: 'Pre-Await Dedup Cache', sublabel: 'In-Memory Ring Buffer', iconName: 'Cpu', type: 'cache', x: 32, y: 50, status: 'active' },
      { id: 'amqp', label: 'AMQP Prioritized Queue', sublabel: 'RabbitMQ Backpressure Bus', iconName: 'Layers', type: 'queue', x: 58, y: 26, status: 'nominal' },
      { id: 'inference', label: 'Quantized Model Pool', sublabel: 'Local Batch Embedding Nodes', iconName: 'Bot', type: 'worker', x: 84, y: 26, status: 'active' },
      { id: 'vectorDb', label: 'pgvector Dense Store', sublabel: 'PostgreSQL HNSW Index', iconName: 'Database', type: 'database', x: 84, y: 74, status: 'nominal' },
      { id: 'costGuard', label: 'Cost Guardrail Monitor', sublabel: 'Rate Limiter & Quota Watchdog', iconName: 'Activity', type: 'external', x: 58, y: 74, status: 'optimal' as any },
    ],
    buses: [
      { id: 'bus-1', fromNodeId: 'sources', toNodeId: 'dedup', protocol: 'Socket/TCP', label: 'Raw Ingress', dataFlowDirection: 'forward' },
      { id: 'bus-2', fromNodeId: 'dedup', toNodeId: 'amqp', protocol: 'AMQP 0-9-1', label: 'Unique Payloads', dataFlowDirection: 'forward' },
      { id: 'bus-3', fromNodeId: 'amqp', toNodeId: 'inference', protocol: 'Batch Buffer', label: '4-16 Chunk Batches', dataFlowDirection: 'forward' },
      { id: 'bus-4', fromNodeId: 'inference', toNodeId: 'vectorDb', protocol: 'SQL Embedding', label: 'Float32 [1536]', dataFlowDirection: 'forward' },
      { id: 'bus-5', fromNodeId: 'dedup', toNodeId: 'costGuard', protocol: 'Telemetry Ping', label: 'Cache Hit Feedback', dataFlowDirection: 'forward' },
    ],
    stages: [
      {
        stepNumber: 1,
        title: 'Concurrent Stream & Polling Ingestion',
        description: 'Multi-threaded ingestion listeners absorb continuous incoming signals from both real-time WebSockets and asynchronous polling tasks.',
        activeNodeIds: ['sources', 'dedup'],
        activeBusIds: ['bus-1'],
        telemetryCallout: { metric: 'INGEST_THROUGHPUT', value: '5K+ / MONTH', status: 'optimal' },
      },
      {
        stepNumber: 2,
        title: 'Pre-Await Hash Deduplication',
        description: 'Payload signatures are checked against a high-speed in-memory ring buffer, filtering out identical requests before expensive ML scheduling.',
        activeNodeIds: ['dedup', 'amqp', 'costGuard'],
        activeBusIds: ['bus-2', 'bus-5'],
        telemetryCallout: { metric: 'DEDUP_EFFICIENCY', value: '68% FILTERED', status: 'optimal' },
      },
      {
        stepNumber: 3,
        title: 'Quantized Model Inference Batching',
        description: 'Queue consumers gather payloads into dynamically sized micro-batches, passing them to quantized local embedding models to optimize compute throughput.',
        activeNodeIds: ['amqp', 'inference'],
        activeBusIds: ['bus-3'],
        telemetryCallout: { metric: 'BATCH_COMPUTE', value: '18ms / ITEM', status: 'optimal' },
      },
      {
        stepNumber: 4,
        title: 'pgvector HNSW Indexing & Cost Guardrail',
        description: 'Generated embeddings are indexed via HNSW in PostgreSQL for sub-millisecond similarity search while keeping total infrastructure cost below $1.50/mo.',
        activeNodeIds: ['inference', 'vectorDb'],
        activeBusIds: ['bus-4'],
        telemetryCallout: { metric: 'MONTHLY_INFRA_COST', value: '< $1.50 / MO', status: 'optimal' },
      },
    ],
  },

  'temporal-store': {
    projectId: 'temporal-store',
    title: 'Temporal High-Concurrency E-Commerce Order State Machine',
    overview: 'Race-free checkout architecture featuring distributed Redis mutex locks, 8-stage polymorphic lifecycle transitions, and atomic CAS stock decrement.',
    nodes: [
      { id: 'checkout', label: 'High-Concurrency Checkout', sublabel: 'Parallel Purchase Ingress', iconName: 'Zap', type: 'external', x: 8, y: 50, status: 'nominal' },
      { id: 'mutex', label: 'Distributed Mutex Lock', sublabel: 'Redis TTL Jitter Mutex', iconName: 'Shield', type: 'cache', x: 32, y: 50, status: 'active' },
      { id: 'engine', label: '8-Stage Lifecycle Engine', sublabel: 'Polymorphic State Machine', iconName: 'Workflow', type: 'worker', x: 58, y: 26, status: 'nominal' },
      { id: 'inventory', label: 'Atomic CAS Inventory DB', sublabel: 'Compare-and-Swap Row Lock', iconName: 'Database', type: 'database', x: 84, y: 26, status: 'active' },
      { id: 'cachePurge', label: 'Declarative Cache Invalidation', sublabel: 'Tag-Based Cache Flush', iconName: 'RefreshCw', type: 'cache', x: 58, y: 74, status: 'nominal' },
      { id: 'events', label: 'Order State Event Sink', sublabel: 'Downstream Broadcast Hub', iconName: 'Share2', type: 'queue', x: 84, y: 74, status: 'nominal' },
    ],
    buses: [
      { id: 'bus-1', fromNodeId: 'checkout', toNodeId: 'mutex', protocol: 'SETNX + TTL', label: 'Acquire Mutex', dataFlowDirection: 'forward' },
      { id: 'bus-2', fromNodeId: 'mutex', toNodeId: 'engine', protocol: 'Guarded Context', label: 'Safe Transition', dataFlowDirection: 'forward' },
      { id: 'bus-3', fromNodeId: 'engine', toNodeId: 'inventory', protocol: 'Atomic CAS SQL', label: 'WHERE stock >= Qty', dataFlowDirection: 'forward' },
      { id: 'bus-4', fromNodeId: 'engine', toNodeId: 'cachePurge', protocol: 'Redis DEL Tag', label: 'Purge Read Model', dataFlowDirection: 'forward' },
      { id: 'bus-5', fromNodeId: 'engine', toNodeId: 'events', protocol: 'AMQP Topic', label: 'OrderStateChanged', dataFlowDirection: 'forward' },
    ],
    stages: [
      {
        stepNumber: 1,
        title: 'Distributed Mutex Lock Acquisition',
        description: 'Incoming checkout requests compete for a Redis distributed mutex keyed by item ID with automated TTL safety to guarantee single-thread reservation.',
        activeNodeIds: ['checkout', 'mutex'],
        activeBusIds: ['bus-1'],
        telemetryCallout: { metric: 'LOCK_ACQUIRE', value: '1.1ms P99', status: 'optimal' },
      },
      {
        stepNumber: 2,
        title: 'Polymorphic State Machine Validation',
        description: 'The lifecycle engine evaluates the transition against strict transition invariants (Created -> PaymentReserved -> StockAllocated), rejecting invalid states.',
        activeNodeIds: ['mutex', 'engine'],
        activeBusIds: ['bus-2'],
        telemetryCallout: { metric: 'STATE_TRANSITIONS', value: '8 FORMAL STAGES', status: 'optimal' },
      },
      {
        stepNumber: 3,
        title: 'Atomic Compare-and-Swap Inventory Decrement',
        description: 'Stock is decremented with conditional atomic SQL (WHERE stock >= qty), making concurrent overselling mathematically impossible even under load surges.',
        activeNodeIds: ['engine', 'inventory'],
        activeBusIds: ['bus-3'],
        telemetryCallout: { metric: 'OVERSELL_RATE', value: '0.000% ABSOLUTE', status: 'optimal' },
      },
      {
        stepNumber: 4,
        title: 'Declarative Cache Purge & Event Broadcast',
        description: 'Read-model caches are tagged and invalidated in under 5ms (cutting DB reads by 75%), followed by broadcast to downstream shipping and billing sinks.',
        activeNodeIds: ['engine', 'cachePurge', 'events'],
        activeBusIds: ['bus-4', 'bus-5'],
        telemetryCallout: { metric: 'DB_READ_REDUCTION', value: '75% SAVED', status: 'optimal' },
      },
    ],
  },
};
