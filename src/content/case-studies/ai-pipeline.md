---
title: "Event-Driven Multi-Modal AI Ingestion Pipeline"
moduleId: "MODULE_ID: AMQP-02"
service: "TELEGRAM_INGESTION_PIPELINE"
statusBadge: "In Production"
featuredOrder: 2
coreTech:
  - "Node.js (v20+)"
  - "Python"
  - "RabbitMQ (AMQP 0-9-1)"
  - "Docker"
  - "PyTorch"
  - "Florence-2"
  - "Simple-LaMa"
summary: "Engineered an autonomous high-throughput ingestion pipeline transforming unstructured multimedia broadcast channels into structured, localized e-commerce product catalogs with sub-$1.50/month API operational costs."
highlights:
  - title: "Automated Enterprise Ingestion"
    description: "Replaced a 5-person manual data entry operation with an automated pipeline processing 5,000+ monthly catalog items at near-zero operating cost."
  - title: "Hybrid Ingestion & In-Memory Deduplication"
    description: "Merged MTProto socket event streams with cursor polling and a 5,000-key pre-allocated FIFO ring buffer to eliminate duplicate event triggers."
  - title: "Computer Vision Grounding & Spatial Clustering"
    description: "Merged multi-label Florence-2 bounding boxes using 20px Manhattan distance clustering, feeding coordinates directly into Simple-LaMa inpainting."
  - title: "AMQP Heartbeat Resilience & Worker Pinning"
    description: "Extended RabbitMQ connection heartbeats to 600 seconds and pinned worker threads (OMP_NUM_THREADS=2) to eradicate out-of-memory container termination."
metrics:
  - label: "Monthly Ingestion Volume"
    value: "5,000+ Items"
    context: "Automated end-to-end extraction and classification"
  - label: "Total Monthly API Cost"
    value: "< $1.50"
    context: "Eliminating the need for 5 full-time staff"
  - label: "Broker Heartbeat Window"
    value: "600s"
    context: "Zero false-positive worker disconnections during GPU inference"
---

### Problem Statement

High-volume broadcast channels deliver thousands of daily product listings consisting of unstructured Arabic text, multi-image collages, pricing variations, and overlaid watermarks. Previous manual transcription suffered from slow processing times, frequent errors, and high operational costs. Naive cloud AI transcription racked up excessive billings and suffered worker crashes during heavy inference bursts.

### Architectural Solution

#### 1. Hybrid Ingestion & Deduplication Cache
Engineered a fault-tolerant Node.js collector leveraging the MTProto protocol. To survive channel bursts and network drops, the ingestion engine utilizes a dual-mode ingress:
- Real-time socket events for instant capture during active broadcast windows.
- Cursor-based fallback polling to backfill messages across client restarts.
- An in-memory 5,000-key FIFO ring buffer evaluating pre-allocated deduplication hashes before routing payloads to the RabbitMQ exchange.

#### 2. RabbitMQ Topology & Worker Decoupling
Designed an AMQP 0-9-1 topic exchange topology separating text normalization from heavy computer vision inference:
- Text extraction workers parse product titles, price amounts, and categorical metadata using local schema parsers.
- Vision workers receive image download URLs via dedicated queues with prefetch limits (`prefetch: 1`) to prevent RAM exhaustion.
- A Dead-Letter Exchange (`catalog.dlx`) captures unprocessable or corrupted media items for manual triage.

#### 3. Spatial Grounding & Inference Stabilization
To remove watermarks and extract clean product silhouettes, the pipeline runs Florence-2 object detection. When multiple overlapping bounding boxes are detected, a 20-pixel Manhattan distance clustering algorithm unifies fragmented rectangles into cohesive masks for Simple-LaMa inpainting. Worker container limits (`OMP_NUM_THREADS=2`) prevent CPU contention, while AMQP heartbeats extended to 600s prevent premature broker disconnections during peak model inference.
