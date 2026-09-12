export interface ArchitectureNodeData {
  id: string;
  label: string;
  sublabel: string;
  techKey: 'rabbitmq' | 'postgres' | 'redis' | 's3' | 'nodejs' | 'python' | 'docker' | 'gateway' | 'client' | 'websockets' | 'fsm' | 'mutex';
  brandColor: string;
  iconName?: string;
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
  visualAction: 'AUTH' | 'COMMIT' | 'DISPATCH' | 'ENCRYPT' | 'DEDUP' | 'INFERENCE' | 'LOCK' | 'VALIDATE';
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
    overview: 'High-reliability educational infrastructure ensuring zero event loss across tenants with atomic outbox dispatch and signed Cloudinary tokens.',
    nodes: [
      { id: 'client', label: 'Client Ingress', sublabel: 'HTTP/2 & Socket.IO', techKey: 'websockets', brandColor: '#00f2fe', type: 'external', x: 8, y: 50, status: 'nominal' },
      { id: 'gateway', label: 'Tenant Gateway', sublabel: 'NestJS & Prisma RBAC', techKey: 'gateway', brandColor: '#38bdf8', type: 'gateway', x: 30, y: 50, status: 'active' },
      { id: 'outbox', label: 'BullMQ Outbox', sublabel: 'Redis 7 Queue Bus', techKey: 'bullmq', brandColor: '#DC2626', type: 'queue', x: 55, y: 26, status: 'active' },
      { id: 'tenantDb', label: 'PostgreSQL DB', sublabel: 'Multi-Tenant Schemas', techKey: 'postgres', brandColor: '#336791', type: 'database', x: 55, y: 74, status: 'nominal' },
      { id: 'worker', label: 'BullMQ Worker', sublabel: 'Outbox Sweep Consumer', techKey: 'nodejs', brandColor: '#5FA04E', type: 'worker', x: 82, y: 26, status: 'nominal' },
      { id: 'vault', label: 'Cloudinary Vault', sublabel: '120s Signed HMAC URLs', techKey: 'cloudinary', brandColor: '#3448C5', type: 'storage', x: 82, y: 74, status: 'nominal' },
    ],
    buses: [
      { id: 'bus-1', fromNodeId: 'client', toNodeId: 'gateway', protocol: 'HTTP/2 & WS', label: 'REST & Socket.IO', dataFlowDirection: 'forward' },
      { id: 'bus-2', fromNodeId: 'gateway', toNodeId: 'outbox', protocol: 'ACID Outbox', label: 'Atomic Push', dataFlowDirection: 'forward' },
      { id: 'bus-3', fromNodeId: 'gateway', toNodeId: 'tenantDb', protocol: 'SQL Schema', label: 'Tenant Part', dataFlowDirection: 'forward' },
      { id: 'bus-4', fromNodeId: 'outbox', toNodeId: 'worker', protocol: 'Redis BullMQ', label: 'Immediate Sweep', dataFlowDirection: 'forward' },
      { id: 'bus-5', fromNodeId: 'worker', toNodeId: 'vault', protocol: 'Signed Token', label: '120s HMAC Token', dataFlowDirection: 'forward' },
    ],
    stages: [
      {
        stepNumber: 1,
        title: 'Tenant Gateway Routing',
        description: 'Client ingress hits Gateway to extract tenant namespace and enforce RBAC isolation.',
        visualAction: 'AUTH',
        activeNodeIds: ['client', 'gateway'],
        activeBusIds: ['bus-1'],
        telemetryCallout: { metric: 'AUTH_LATENCY', value: '4.2ms', status: 'optimal' },
      },
      {
        stepNumber: 2,
        title: 'Atomic PostgreSQL Commit & Outbox',
        description: 'Business state and outgoing event payloads committed atomically into PostgreSQL.',
        visualAction: 'COMMIT',
        activeNodeIds: ['gateway', 'outbox', 'tenantDb'],
        activeBusIds: ['bus-2', 'bus-3'],
        telemetryCallout: { metric: 'TX_CONSISTENCY', value: 'ACID STRICT', status: 'optimal' },
      },
      {
        stepNumber: 3,
        title: 'BullMQ Redis Sweep & Dispatch',
        description: 'Immediate BullMQ push alerts consumers with sub-10ms latency with 30s background sweep backup.',
        visualAction: 'DISPATCH',
        activeNodeIds: ['outbox', 'worker'],
        activeBusIds: ['bus-4'],
        telemetryCallout: { metric: 'EVENT_DELIVERY', value: '100% AT-LEAST-ONCE', status: 'optimal' },
      },
      {
        stepNumber: 4,
        title: 'Cloudinary 120s Ephemeral Signed Tokens',
        description: 'Workers generate ephemeral 120-second HMAC-SHA256 authenticated URLs to protect sensitive payment receipts.',
        visualAction: 'ENCRYPT',
        activeNodeIds: ['worker', 'vault'],
        activeBusIds: ['bus-5'],
        telemetryCallout: { metric: 'SIGNATURE_TTL', value: '120s HMAC', status: 'optimal' },
      },
    ],
  },

  'ai-pipeline': {
    projectId: 'ai-pipeline',
    title: 'High-Throughput Multi-Modal AI Ingestion & Deduplication',
    overview: 'Ingestion pipeline handling 5,000+ monthly requests with pre-allocated deduplication and quantized embeddings to achieve <$1.50/mo total cost.',
    nodes: [
      { id: 'sources', label: 'WebSocket Stream', sublabel: 'Async Signals', techKey: 'websockets', brandColor: '#38bdf8', type: 'external', x: 8, y: 50, status: 'nominal' },
      { id: 'dedup', label: 'Redis Dedup Cache', sublabel: 'In-Memory Ring Buffer', techKey: 'redis', brandColor: '#DC382D', type: 'cache', x: 32, y: 50, status: 'active' },
      { id: 'amqp', label: 'RabbitMQ AMQP Bus', sublabel: 'Backpressure Queue', techKey: 'rabbitmq', brandColor: '#FF6600', type: 'queue', x: 58, y: 26, status: 'nominal' },
      { id: 'inference', label: 'Python Inference', sublabel: 'Local Batch Model', techKey: 'python', brandColor: '#3776AB', type: 'worker', x: 84, y: 26, status: 'active' },
      { id: 'vectorDb', label: 'pgvector Store', sublabel: 'PostgreSQL HNSW Index', techKey: 'postgres', brandColor: '#336791', type: 'database', x: 84, y: 74, status: 'nominal' },
      { id: 'costGuard', label: 'Docker Quota Guard', sublabel: 'Rate Limiter Watchdog', techKey: 'docker', brandColor: '#2496ED', type: 'external', x: 58, y: 74, status: 'nominal' },
    ],
    buses: [
      { id: 'bus-1', fromNodeId: 'sources', toNodeId: 'dedup', protocol: 'Socket/TCP', label: 'Raw Ingress', dataFlowDirection: 'forward' },
      { id: 'bus-2', fromNodeId: 'dedup', toNodeId: 'amqp', protocol: 'AMQP 0-9-1', label: 'Unique Payloads', dataFlowDirection: 'forward' },
      { id: 'bus-3', fromNodeId: 'amqp', toNodeId: 'inference', protocol: 'Batch Buffer', label: 'Micro-Batches', dataFlowDirection: 'forward' },
      { id: 'bus-4', fromNodeId: 'inference', toNodeId: 'vectorDb', protocol: 'HNSW Vector', label: 'Float32 [1536]', dataFlowDirection: 'forward' },
      { id: 'bus-5', fromNodeId: 'dedup', toNodeId: 'costGuard', protocol: 'Telemetry Ping', label: 'Cache Hit Feedback', dataFlowDirection: 'forward' },
    ],
    stages: [
      {
        stepNumber: 1,
        title: 'Concurrent WebSocket Ingestion',
        description: 'Multi-threaded listeners absorb continuous incoming signals from real-time WebSockets.',
        visualAction: 'AUTH',
        activeNodeIds: ['sources', 'dedup'],
        activeBusIds: ['bus-1'],
        telemetryCallout: { metric: 'INGEST_RATE', value: '5K+ / MONTH', status: 'optimal' },
      },
      {
        stepNumber: 2,
        title: 'Redis Ring Buffer Deduplication',
        description: 'Payload signatures checked against high-speed Redis cache, filtering 68% of duplicates.',
        visualAction: 'DEDUP',
        activeNodeIds: ['dedup', 'amqp', 'costGuard'],
        activeBusIds: ['bus-2', 'bus-5'],
        telemetryCallout: { metric: 'DEDUP_RATIO', value: '68% FILTERED', status: 'optimal' },
      },
      {
        stepNumber: 3,
        title: 'RabbitMQ to Python Micro-Batching',
        description: 'RabbitMQ consumers gather payloads into batches for local quantized Python embeddings.',
        visualAction: 'INFERENCE',
        activeNodeIds: ['amqp', 'inference'],
        activeBusIds: ['bus-3'],
        telemetryCallout: { metric: 'BATCH_SPEED', value: '18ms / ITEM', status: 'optimal' },
      },
      {
        stepNumber: 4,
        title: 'pgvector HNSW Search & Cost Guard',
        description: 'Vector embeddings indexed in PostgreSQL HNSW for sub-millisecond similarity search under $1.50/mo.',
        visualAction: 'COMMIT',
        activeNodeIds: ['inference', 'vectorDb'],
        activeBusIds: ['bus-4'],
        telemetryCallout: { metric: 'INFRA_COST', value: '< $1.50 / MO', status: 'optimal' },
      },
    ],
  },

  'temporal-store': {
    projectId: 'temporal-store',
    title: 'Temporal High-Concurrency E-Commerce Order State Machine',
    overview: 'Race-free checkout architecture featuring distributed Redis mutex locks, 8-stage polymorphic lifecycle transitions, and atomic CAS stock decrement.',
    nodes: [
      { id: 'checkout', label: 'Concurrent Checkout', sublabel: 'Parallel Purchase', techKey: 'client', brandColor: '#00f2fe', type: 'external', x: 8, y: 50, status: 'nominal' },
      { id: 'mutex', label: 'Redis Distributed Lock', sublabel: 'SETNX TTL Mutex', techKey: 'redis', brandColor: '#DC382D', type: 'cache', x: 32, y: 50, status: 'active' },
      { id: 'engine', label: '8-Stage Lifecycle FSM', sublabel: 'Polymorphic Engine', techKey: 'fsm', brandColor: '#A855F7', type: 'worker', x: 58, y: 26, status: 'nominal' },
      { id: 'inventory', label: 'PostgreSQL CAS Stock', sublabel: 'WHERE stock >= Qty', techKey: 'postgres', brandColor: '#336791', type: 'database', x: 84, y: 26, status: 'active' },
      { id: 'cachePurge', label: 'Redis Tagged Cache', sublabel: 'Pipeline Invalidation', techKey: 'redis', brandColor: '#DC382D', type: 'cache', x: 58, y: 74, status: 'nominal' },
      { id: 'events', label: 'RabbitMQ Event Sink', sublabel: 'Downstream Broadcast', techKey: 'rabbitmq', brandColor: '#FF6600', type: 'queue', x: 84, y: 74, status: 'nominal' },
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
        title: 'Redis Distributed Mutex Lock',
        description: 'Incoming checkout requests compete for Redis mutex lock with TTL safety to guarantee single-thread reservation.',
        visualAction: 'LOCK',
        activeNodeIds: ['checkout', 'mutex'],
        activeBusIds: ['bus-1'],
        telemetryCallout: { metric: 'LOCK_SPEED', value: '1.1ms P99', status: 'optimal' },
      },
      {
        stepNumber: 2,
        title: '8-Stage Polymorphic Validation',
        description: 'Lifecycle engine validates strict transition invariants (Created -> PaymentReserved -> StockAllocated).',
        visualAction: 'VALIDATE',
        activeNodeIds: ['mutex', 'engine'],
        activeBusIds: ['bus-2'],
        telemetryCallout: { metric: 'STATE_COUNT', value: '8 FORMAL STAGES', status: 'optimal' },
      },
      {
        stepNumber: 3,
        title: 'PostgreSQL Atomic CAS Decrement',
        description: 'Stock decremented with conditional atomic SQL (WHERE stock >= qty), making overselling impossible.',
        visualAction: 'COMMIT',
        activeNodeIds: ['engine', 'inventory'],
        activeBusIds: ['bus-3'],
        telemetryCallout: { metric: 'OVERSELL_RATE', value: '0.000% ABSOLUTE', status: 'optimal' },
      },
      {
        stepNumber: 4,
        title: 'Redis Invalidation & RabbitMQ Broadcast',
        description: 'Read cache purged in under 5ms, followed by RabbitMQ broadcast to downstream shipping/billing.',
        visualAction: 'DISPATCH',
        activeNodeIds: ['engine', 'cachePurge', 'events'],
        activeBusIds: ['bus-4', 'bus-5'],
        telemetryCallout: { metric: 'DB_READS_SAVED', value: '75% REDUCTION', status: 'optimal' },
      },
    ],
  },
};
