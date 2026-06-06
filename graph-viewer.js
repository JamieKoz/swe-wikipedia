(() => {
  const TOPICS = [
    {
      title: "Low-Level & Object-Oriented Design (OOD)",
      path: "topics/low-level-ood/index.html",
      sections: [
        {
          title: "Programming Paradigms",
          ideas: [
            "Object-Oriented Programming (OOP)",
            "Functional Programming (FP)",
            "Procedural programming",
            "Declarative programming",
          ],
        },
        {
          title: "Design Principles",
          ideas: [
            "SOLID principles: SRP, OCP, LSP, ISP, DIP",
            "DRY, KISS, and YAGNI",
            "Composition over inheritance",
          ],
        },
        {
          title: "Gang of Four Design Patterns",
          ideas: [
            {
              title: "Creational",
              ideas: [
                "Singleton",
                "Factory Method",
                "Abstract Factory",
                "Builder",
                "Prototype",
              ],
            },
            {
              title: "Structural",
              ideas: [
                "Adapter",
                "Bridge",
                "Composite",
                "Decorator",
                "Facade",
                "Flyweight",
                "Proxy",
              ],
            },
            {
              title: "Behavioral",
              ideas: [
                "Strategy",
                "Observer",
                "Command",
                "Iterator",
                "State",
                "Template Method",
                "Mediator",
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Concurrency & Parallelism",
      path: "topics/concurrency-parallelism/index.html",
      sections: [
        { title: "Foundations", ideas: ["Threads vs. processes", "Concurrency vs. parallelism"] },
        {
          title: "Asynchronous Patterns",
          ideas: ["Event loops", "Promises/Futures", "Async/Await", "Reactive programming (Rx)"],
        },
        {
          title: "Synchronization & Safety",
          ideas: [
            "Locks, mutexes, semaphores, monitors, read/write locks",
            "Race conditions, deadlocks, livelocks, starvation",
            "Thread safety and shared-state control",
          ],
        },
        { title: "Advanced Models", ideas: ["Actor model (Erlang/Akka)", "CSP (Go channels)", "Fork-Join framework"] },
      ],
    },
    {
      title: "High-Level Architecture Patterns",
      path: "topics/high-level-architecture/index.html",
      sections: [
        {
          title: "Service Decomposition",
          ideas: [
            "Monolithic architecture",
            { title: "Modular monolith architecture", url: "topics/high-level-architecture/service-decomposition--monolithic-architecture.html" },
            "Microservices architecture",
            { title: "Monolith-first vs. microservices trade-offs", url: "topics/high-level-architecture/service-decomposition--monolithic-architecture.html" },
            "Service-Oriented Architecture (SOA)",
          ],
        },
        {
          title: "Layering & Boundaries",
          ideas: [
            "Layered (N-tier) architecture",
            "Hexagonal / Onion / Clean architecture",
            { title: "Domain-driven design (bounded contexts)", url: "topics/high-level-architecture/layering-and-boundaries--hexagonal-onion-clean-architecture.html" },
          ],
        },
        { title: "Event-Centric Approaches", ideas: ["Event-Driven Architecture (Pub/Sub, streaming, queues)", "CQRS and Event Sourcing"] },
        {
          title: "Execution Model",
          ideas: [
            "Serverless architecture (FaaS/event-driven)",
            { title: "Architecture Decision Records (ADRs)", url: "topics/high-level-architecture/execution-model--serverless-architecture-faas-event-driven.html" },
            { title: "Evolutionary architecture and fitness functions", url: "topics/high-level-architecture/execution-model--serverless-architecture-faas-event-driven.html" },
          ],
        },
      ],
    },
    {
      title: "Distributed Systems Concepts",
      path: "topics/distributed-systems/index.html",
      sections: [
        {
          title: "Theorems & Consistency",
          ideas: [
            "CAP theorem",
            "PACELC theorem",
            "Strong, eventual, linearizable, and sequential consistency models",
          ],
        },
        {
          title: "Consensus & Ordering",
          ideas: [
            "Raft, Paxos, Zab",
            "Lamport clocks, vector clocks, and time ordering",
            "TrueTime-style clock guarantees",
          ],
        },
        {
          title: "Distributed Transactions",
          ideas: ["Two-Phase Commit (2PC)", "Three-Phase Commit (3PC)", "Saga orchestration vs. choreography"],
        },
        {
          title: "Fault Tolerance",
          ideas: [
            "Circuit breakers",
            "Retries with exponential backoff and jitter",
            "Rate limiting/throttling",
            "Bulkheads",
          ],
        },
      ],
    },
    {
      title: "Networking, Communication, & APIs",
      path: "topics/networking-apis/index.html",
      sections: [
        { title: "Network Protocols", ideas: ["TCP/IP", "UDP", "HTTP/1.1, HTTP/2, HTTP/3", "WebSockets"] },
        {
          title: "API Design Styles",
          ideas: [
            "REST",
            "gRPC with Protocol Buffers",
            "GraphQL",
            "Webhooks",
            { title: "API versioning and backward compatibility", url: "topics/networking-apis/api-design-styles--rest.html" },
            { title: "Idempotency and retry semantics", url: "topics/networking-apis/api-design-styles--rest.html" },
            { title: "Pagination, filtering, and sorting", url: "topics/networking-apis/api-design-styles--rest.html" },
            { title: "API authentication and authorization patterns", url: "topics/networking-apis/api-design-styles--rest.html" },
            { title: "Rate limiting, quotas, and fairness", url: "topics/networking-apis/api-design-styles--rest.html" },
          ],
        },
        {
          title: "Serialization Formats",
          ideas: ["JSON, XML", "Protocol Buffers, Avro, Thrift, BSON", "Text vs. binary trade-offs"],
        },
        {
          title: "Service Discovery",
          ideas: [
            "Mechanisms for dynamic endpoint resolution",
            "Examples: Consul, Eureka",
            { title: "Health checks and failure detection", url: "topics/networking-apis/service-discovery--mechanisms-for-dynamic-endpoint-resolution.html" },
            { title: "Client-side vs. server-side discovery", url: "topics/networking-apis/service-discovery--mechanisms-for-dynamic-endpoint-resolution.html" },
            { title: "DNS SRV and registry-based discovery patterns", url: "topics/networking-apis/service-discovery--examples-consul-eureka.html" },
          ],
        },
      ],
    },
    {
      title: "Caching & Performance Optimization",
      path: "topics/caching-performance/index.html",
      sections: [
        {
          title: "Caching Layers",
          ideas: [
            "Client/browser cache",
            "CDN/edge cache",
            "Reverse proxy cache",
            "Application cache",
            "Distributed cache (Redis/Memcached)",
            "Database cache",
          ],
        },
        { title: "Caching Strategies", ideas: ["Cache-aside", "Write-through", "Write-around", "Write-back"] },
        { title: "Eviction Policies", ideas: ["LRU", "LFU", "FIFO", "TTL-based expiration"] },
        { title: "Cache Hazards", ideas: ["Cache stampede (thundering herd)", "Cache penetration", "Cache avalanche"] },
      ],
    },
    {
      title: "Data Architecture & Storage Design",
      path: "topics/data-architecture/index.html",
      sections: [
        {
          title: "Database Models",
          ideas: [
            "Relational (SQL)",
            "NoSQL: key-value, document, wide-column, graph",
            { title: "Time-series and search-oriented databases", url: "topics/data-architecture/database-models--nosql-key-value-document-wide-column-graph.html" },
          ],
        },
        {
          title: "Storage Internals",
          ideas: [
            "B-Trees vs. LSM-Trees",
            "Write-Ahead Logging (WAL)",
            { title: "Indexing and query planning fundamentals", url: "topics/data-architecture/storage-internals--b-trees-vs-lsm-trees.html" },
            { title: "Transactions and isolation levels", url: "topics/data-architecture/storage-internals--write-ahead-logging-wal.html" },
          ],
        },
        {
          title: "Scaling Techniques",
          ideas: [
            "Replication: leader-follower, multi-leader, leaderless",
            "Sharding/horizontal partitioning",
            "Consistent hashing",
            { title: "Schema design and zero-downtime migrations", url: "topics/data-architecture/scaling-techniques--sharding-horizontal-partitioning.html" },
            { title: "Outbox pattern and change data capture (CDC)", url: "topics/data-architecture/scaling-techniques--replication-leader-follower-multi-leader-leaderless.html" },
            { title: "Backup, restore, and disaster recovery (DR)", url: "topics/data-architecture/scaling-techniques--replication-leader-follower-multi-leader-leaderless.html" },
          ],
        },
        { title: "Analytics Architecture", ideas: ["OLTP vs. OLAP", "Star and snowflake schemas", "ETL and ELT pipelines"] },
      ],
    },
    {
      title: "System Scale & Infrastructure Design",
      path: "topics/scale-infrastructure/index.html",
      sections: [
        { title: "Traffic Distribution", ideas: ["Load balancing at L4 and L7", "Round robin, least connections, IP hash"] },
        {
          title: "Edge & Entry Points",
          ideas: ["Reverse proxies", "API gateways", "Authentication, SSL termination, and rate limiting"],
        },
        {
          title: "Global Delivery",
          ideas: [
            "Content Delivery Networks (CDNs)",
            { title: "Geo routing and latency-based routing", url: "topics/scale-infrastructure/global-delivery--content-delivery-networks-cdns.html" },
            { title: "Multi-region active-active vs. active-passive", url: "topics/scale-infrastructure/global-delivery--content-delivery-networks-cdns.html" },
            { title: "Edge compute and data locality", url: "topics/scale-infrastructure/global-delivery--content-delivery-networks-cdns.html" },
          ],
        },
        {
          title: "Runtime Platform",
          ideas: [
            "Containers (Docker)",
            { title: "Docker architecture: images, containers, layers, registries", url: "topics/scale-infrastructure/runtime-platform--containers-docker.html" },
            { title: "Dockerfile best practices: multi-stage builds and cache-friendly layers", url: "topics/scale-infrastructure/runtime-platform--containers-docker.html" },
            { title: "Container networking: bridge, host, overlay, and DNS basics", url: "topics/scale-infrastructure/runtime-platform--containers-docker.html" },
            { title: "Volumes and persistence: bind mounts vs. named volumes", url: "topics/scale-infrastructure/runtime-platform--containers-docker.html" },
            { title: "Container security hardening: rootless, capabilities, seccomp/AppArmor", url: "topics/scale-infrastructure/runtime-platform--containers-docker.html" },
            { title: "Image provenance and scanning: SBOM, signing, vulnerability checks", url: "topics/scale-infrastructure/runtime-platform--containers-docker.html" },
            { title: "Resource limits and isolation: CPU/memory controls and cgroups", url: "topics/scale-infrastructure/runtime-platform--containers-docker.html" },
            { title: "Local orchestration with Docker Compose", url: "topics/scale-infrastructure/runtime-platform--containers-docker.html" },
            { title: "Build tooling: buildx and multi-arch images", url: "topics/scale-infrastructure/runtime-platform--containers-docker.html" },
            { title: "Debugging containers: logs, exec, stats, and healthchecks", url: "topics/scale-infrastructure/runtime-platform--containers-docker.html" },
            "Orchestration (Kubernetes)",
            "Service meshes (Istio, Linkerd)",
          ],
        },
      ],
    },
    {
      title: "Delivery, Reliability, & Operations",
      path: "topics/delivery-reliability-operations/index.html",
      sections: [
        {
          title: "CI/CD Foundations",
          ideas: [
            { title: "Pipeline stages: build, test, package, release", url: "topics/observability-security-testing/testing-strategy--integration-testing.html" },
            { title: "Quality gates and automated verification in pipelines", url: "topics/observability-security-testing/testing-strategy--contract-testing.html" },
            { title: "Trunk-based development and release cadence", url: "topics/observability-security-testing/testing-strategy--end-to-end-testing.html" },
          ],
        },
        {
          title: "Deployment Strategies",
          ideas: [
            { title: "Blue/green deployments", url: "topics/distributed-systems/fault-tolerance--circuit-breakers.html" },
            { title: "Canary and progressive rollouts", url: "topics/distributed-systems/fault-tolerance--rate-limiting-throttling.html" },
            { title: "Rolling deployments and rollback planning", url: "topics/distributed-systems/fault-tolerance--retries-with-exponential-backoff-and-jitter.html" },
            { title: "Feature flags and decoupled releases", url: "topics/distributed-systems/fault-tolerance--bulkheads.html" },
          ],
        },
        {
          title: "Reliability Operations",
          ideas: [
            { title: "SLI, SLO, SLA, and error budgets", url: "topics/observability-security-testing/observability--metrics.html" },
            { title: "Incident response lifecycle", url: "topics/observability-security-testing/testing-strategy--chaos-engineering.html" },
            { title: "Blameless postmortems and follow-through actions", url: "topics/observability-security-testing/testing-strategy--chaos-engineering.html" },
            { title: "Runbooks and on-call operations", url: "topics/observability-security-testing/observability--logs.html" },
          ],
        },
        {
          title: "Capacity & Cost Management",
          ideas: [
            { title: "Capacity planning and load forecasting", url: "topics/caching-performance/caching-layers--distributed-cache-redis-memcached.html" },
            { title: "Cost/performance trade-offs (FinOps basics)", url: "topics/caching-performance/caching-layers--application-cache.html" },
          ],
        },
      ],
    },
    {
      title: "Observability, Security, & Testing",
      path: "topics/observability-security-testing/index.html",
      sections: [
        {
          title: "Observability",
          ideas: [
            "Metrics",
            "Logs",
            "Distributed traces",
            { title: "OpenTelemetry foundations", url: "topics/observability-security-testing/observability--distributed-traces.html" },
            { title: "RED/USE methods for metric design", url: "topics/observability-security-testing/observability--metrics.html" },
            { title: "Log correlation and trace IDs", url: "topics/observability-security-testing/observability--logs.html" },
            { title: "Alert design: symptom vs. cause alerts", url: "topics/observability-security-testing/observability--metrics.html" },
            { title: "Golden signals and dashboard design", url: "topics/observability-security-testing/observability--metrics.html" },
          ],
        },
        {
          title: "Security by Design",
          ideas: [
            "Identity and access (OAuth2, OIDC, JWT)",
            "Encryption at rest and in transit (TLS)",
            "Principle of least privilege",
            "OWASP Top 10 awareness",
            { title: "Secrets management and rotation", url: "topics/observability-security-testing/security-by-design--principle-of-least-privilege.html" },
            { title: "Threat modeling basics", url: "topics/observability-security-testing/security-by-design--owasp-top-10-awareness.html" },
            { title: "Software supply chain security (SCA, signed artifacts, SBOM)", url: "topics/observability-security-testing/security-by-design--owasp-top-10-awareness.html" },
            { title: "API security: authorization, abuse prevention, and policy enforcement", url: "topics/observability-security-testing/security-by-design--identity-and-access-oauth2-oidc-jwt.html" },
            { title: "Secure SDLC: SAST, DAST, and policy gates", url: "topics/observability-security-testing/security-by-design--owasp-top-10-awareness.html" },
          ],
        },
        {
          title: "Testing Strategy",
          ideas: ["Unit testing", "Integration testing", "End-to-end testing", "Contract testing", "Chaos engineering"],
        },
      ],
    },
  ];

  const ns = "http://www.w3.org/2000/svg";
  const openBtn = document.getElementById("open-graph-view");
  const closeBtn = document.getElementById("close-graph-view");
  const resetBtn = document.getElementById("reset-graph-view");
  const viewer = document.getElementById("graph-viewer");
  const svg = document.getElementById("graph-canvas");

  if (!openBtn || !closeBtn || !resetBtn || !viewer || !svg) return;

  const state = {
    scale: 1,
    tx: 50,
    ty: 50,
    isDragging: false,
    dragX: 0,
    dragY: 0,
    rootGroup: null,
  };

  const expanded = new Set();
  const nodes = new Map();
  const pathwayOrder = [
    "foundational",
    "systems-architecture",
    "production-excellence",
  ];
  const topicOrder = [
    "low-level-ood",
    "concurrency-parallelism",
    "networking-apis",
    "data-architecture",
    "high-level-architecture",
    "caching-performance",
    "delivery-reliability-operations",
    "distributed-systems",
    "scale-infrastructure",
    "observability-security-testing",
  ];
  const pathways = [
    {
      id: "pathway:foundational",
      key: "foundational",
      title: "Foundational",
      topics: [
        "low-level-ood",
        "concurrency-parallelism",
        "networking-apis",
        "data-architecture",
      ],
    },
    {
      id: "pathway:systems-architecture",
      key: "systems-architecture",
      title: "Systems Architecture",
      topics: [
        "high-level-architecture",
        "distributed-systems",
        "scale-infrastructure",
      ],
    },
    {
      id: "pathway:production-excellence",
      key: "production-excellence",
      title: "Production Excellence",
      topics: [
        "caching-performance",
        "delivery-reliability-operations",
        "observability-security-testing",
      ],
    },
  ];
  if (typeof window !== "undefined") {
    window.__SWE_DATA = { TOPICS, pathways };
  }
  let graphReady = false;

  function slug(value) {
    return value
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function topicKeyFromPath(path) {
    const match = path.match(/^topics\/([^/]+)\/index\.html$/);
    return match ? match[1] : slug(path);
  }

  function isExpanded(nodeId) {
    return expanded.has(nodeId);
  }

  function ensureNode(node) {
    if (!nodes.has(node.id)) {
      nodes.set(node.id, {
        ...node,
        children: new Set(),
        incoming: new Set(),
      });
    }
    return nodes.get(node.id);
  }

  function connect(sourceId, targetId) {
    const source = nodes.get(sourceId);
    const target = nodes.get(targetId);
    if (!source || !target) return;
    source.children.add(targetId);
    target.incoming.add(sourceId);
  }

  function addIdeaNodes({
    topicKey,
    topicDir,
    sectionSlug,
    parentId,
    ideas,
    depth,
    lineage,
  }) {
    ideas.forEach((idea) => {
      const isLeafObject =
        idea &&
        typeof idea === "object" &&
        !Array.isArray(idea) &&
        !Array.isArray(idea.ideas);

      if (typeof idea === "string" || isLeafObject) {
        const ideaTitle = typeof idea === "string" ? idea : idea.title || "Untitled";
        const ideaSlug = slug(ideaTitle);
        const ideaId = `idea:${topicKey}:${sectionSlug}:${lineage.join("-")}${lineage.length ? "-" : ""}${ideaSlug}`;
        ensureNode({
          id: ideaId,
          title: ideaTitle,
          url:
            isLeafObject && idea.url
              ? idea.url
              : `${topicDir}/${sectionSlug}--${lineage.join("--")}${lineage.length ? "--" : ""}${ideaSlug}.html`,
          depth,
          kind: "idea",
          topicKey,
        });
        connect(parentId, ideaId);
        return;
      }

      const groupTitle = idea.title || "Group";
      const groupIdeas = Array.isArray(idea.ideas) ? idea.ideas : [];
      const groupSlug = slug(groupTitle);
      const groupId = `idea-group:${topicKey}:${sectionSlug}:${lineage.join("-")}${lineage.length ? "-" : ""}${groupSlug}`;
      ensureNode({
        id: groupId,
        title: groupTitle,
        url: `${topicDir}/${sectionSlug}--${lineage.join("--")}${lineage.length ? "--" : ""}${groupSlug}.html`,
        depth,
        kind: "idea-group",
        topicKey,
      });
      connect(parentId, groupId);

      addIdeaNodes({
        topicKey,
        topicDir,
        sectionSlug,
        parentId: groupId,
        ideas: groupIdeas,
        depth: depth + 1,
        lineage: [...lineage, groupSlug],
      });
    });
  }

  function initializeGraphModel() {
    if (graphReady) return;

    ensureNode({
      id: "root",
      title: "SWE Learning Roadmap",
      url: "index.html",
      depth: 0,
      kind: "root",
      topicKey: "root",
    });

    const topicToPathway = new Map();
    for (const pathway of pathways) {
      ensureNode({
        id: pathway.id,
        title: pathway.title,
        url: "",
        depth: 1,
        kind: "pathway",
        topicKey: pathway.key,
      });
      connect("root", pathway.id);
      for (const topicKey of pathway.topics) {
        topicToPathway.set(topicKey, pathway.id);
      }
    }

    for (const topic of TOPICS) {
      const topicKey = topicKeyFromPath(topic.path);
      const topicId = `topic:${topicKey}`;
      ensureNode({
        id: topicId,
        title: topic.title,
        url: topic.path,
        depth: 2,
        kind: "topic",
        topicKey,
      });
      connect(topicToPathway.get(topicKey) || "root", topicId);

      topic.sections.forEach((section) => {
        const sectionSlug = slug(section.title);
        const topicDir = topic.path.replace("/index.html", "");
        const sectionId = `subtopic:${topicKey}:${sectionSlug}`;
        ensureNode({
          id: sectionId,
          title: section.title,
          url: `${topicDir}/${sectionSlug}.html`,
          depth: 3,
          kind: "subtopic",
          topicKey,
        });
        connect(topicId, sectionId);

        addIdeaNodes({
          topicKey,
          topicDir,
          sectionSlug,
          parentId: sectionId,
          ideas: section.ideas,
          depth: 4,
          lineage: [],
        });
      });
    }

    graphReady = true;
  }

  function computeVisible() {
    const visible = new Set(["root"]);
    let changed = true;

    while (changed) {
      changed = false;
      for (const nodeId of Array.from(visible)) {
        const node = nodes.get(nodeId);
        if (!node || !isExpanded(nodeId)) continue;
        for (const childId of node.children) {
          if (!visible.has(childId)) {
            visible.add(childId);
            changed = true;
          }
        }
      }
    }
    return visible;
  }

  function layoutVisibleNodes(visibleIds) {
    const depthGroups = new Map();
    for (const id of visibleIds) {
      const node = nodes.get(id);
      if (!node) continue;
      const depth = node.depth || 0;
      if (!depthGroups.has(depth)) depthGroups.set(depth, []);
      depthGroups.get(depth).push(node);
    }

    const maxCount = Math.max(...Array.from(depthGroups.values()).map((g) => g.length), 1);
    const maxDepth = Math.max(...Array.from(depthGroups.keys()), 0);
    const width = Math.max(window.innerWidth, maxCount * 260 + 220);
    const height = Math.max(window.innerHeight - 64, (maxDepth + 1) * 170 + 140);

    for (const [depth, group] of depthGroups.entries()) {
      group.sort((a, b) => {
        const pathOrderA =
          a.kind === "pathway" ? pathwayOrder.indexOf(a.topicKey) : -1;
        const pathOrderB =
          b.kind === "pathway" ? pathwayOrder.indexOf(b.topicKey) : -1;
        if (pathOrderA !== -1 || pathOrderB !== -1) {
          return pathOrderA - pathOrderB;
        }
        const orderA = a.kind === "topic" ? topicOrder.indexOf(a.topicKey) : -1;
        const orderB = b.kind === "topic" ? topicOrder.indexOf(b.topicKey) : -1;
        if (orderA !== -1 || orderB !== -1) return orderA - orderB;
        return a.title.localeCompare(b.title);
      });
      const span = width - 140;
      const step = group.length > 1 ? span / (group.length - 1) : 0;
      group.forEach((node, index) => {
        node.cx = group.length > 1 ? 70 + step * index : width / 2;
        node.y = 30 + depth * 165;
      });
    }

    return { width, height };
  }

  function nodeWidth(title) {
    const estimate = title.length * 7.2 + 30;
    return Math.max(120, Math.min(estimate, 360));
  }

  function nodeLabel(node) {
    if (!node.children.size) return node.title;
    return isExpanded(node.id) ? `${node.title} [-]` : `${node.title} [+]`;
  }

  function applyTransform() {
    if (!state.rootGroup) return;
    state.rootGroup.setAttribute(
      "transform",
      `translate(${state.tx} ${state.ty}) scale(${state.scale})`
    );
  }

  function visibleEdges(visibleIds) {
    const edges = [];
    for (const nodeId of visibleIds) {
      const source = nodes.get(nodeId);
      if (!source || !isExpanded(nodeId)) continue;
      for (const childId of source.children) {
        if (!visibleIds.has(childId)) continue;
        const target = nodes.get(childId);
        if (!target) continue;
        edges.push({ source, target });
      }
    }
    return edges;
  }

  function renderGraph(resetView = false) {
    if (!graphReady) return;
    svg.textContent = "";

    const visibleIds = computeVisible();
    const { width, height } = layoutVisibleNodes(visibleIds);
    const visibleNodes = Array.from(visibleIds).map((id) => nodes.get(id)).filter(Boolean);
    const links = visibleEdges(visibleIds);

    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    const rootGroup = document.createElementNS(ns, "g");
    state.rootGroup = rootGroup;
    svg.appendChild(rootGroup);

    for (const link of links) {
      const path = document.createElementNS(ns, "path");
      const x1 = link.source.cx;
      const y1 = link.source.y + 32;
      const x2 = link.target.cx;
      const y2 = link.target.y;
      const midY = y1 + (y2 - y1) * 0.55;
      path.setAttribute(
        "d",
        `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`
      );
      path.setAttribute("class", "graph-link");
      path.setAttribute("fill", "none");
      rootGroup.appendChild(path);
    }

    for (const node of visibleNodes) {
      const nodeGroup = document.createElementNS(ns, "g");
      const typeClass =
        node.kind === "root"
          ? "graph-node-root"
          : node.kind === "pathway"
            ? "graph-node-pathway"
            :
            node.kind === "topic"
              ? "graph-node-topic"
              : node.kind === "subtopic"
                ? "graph-node-subtopic"
                : node.kind === "idea-group"
                  ? "graph-node-idea-group"
                  : node.kind === "idea"
                    ? "graph-node-idea"
                    : "graph-node-topic";
      nodeGroup.setAttribute("class", `graph-node ${typeClass}`);

      const label = nodeLabel(node);
      const widthForNode = nodeWidth(label);
      const x = node.cx - widthForNode / 2;
      const y = node.y;

      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", String(x));
      rect.setAttribute("y", String(y));
      rect.setAttribute("width", String(widthForNode));
      rect.setAttribute("height", "32");
      rect.setAttribute("class", "graph-node-box graph-node-hit");
      rect.dataset.nodeId = node.id;

      const text = document.createElementNS(ns, "text");
      text.setAttribute("x", String(x + 10));
      text.setAttribute("y", String(y + 21));
      text.setAttribute("class", "graph-node-label graph-node-hit");
      text.dataset.nodeId = node.id;
      text.textContent = label;

      nodeGroup.appendChild(rect);
      nodeGroup.appendChild(text);
      rootGroup.appendChild(nodeGroup);
    }

    if (resetView) {
      const root = nodes.get("root");
      state.scale = 0.72;
      state.tx =
        window.innerWidth / 2 - (root ? root.cx : width / 2) * state.scale;
      state.ty = 30;
    }
    applyTransform();
  }

  function openGraphView() {
    initializeGraphModel();
    expanded.clear();
    expanded.add("root");
    viewer.classList.add("is-open");
    viewer.setAttribute("aria-hidden", "false");
    document.body.classList.add("graph-open");
    renderGraph(true);
  }

  function closeGraphView() {
    viewer.classList.remove("is-open");
    viewer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("graph-open");
  }

  function resetGraphView() {
    expanded.clear();
    expanded.add("root");
    renderGraph(true);
  }

  function handleNodeInteraction(target) {
    const nodeId = target.dataset.nodeId;
    if (!nodeId) return;
    const node = nodes.get(nodeId);
    if (!node) return;

    if (node.children.size) {
      if (expanded.has(node.id)) {
        expanded.delete(node.id);
      } else {
        expanded.add(node.id);
      }
      renderGraph(false);
      return;
    }

    window.location.href = node.url;
  }

  openBtn.addEventListener("click", openGraphView);
  closeBtn.addEventListener("click", closeGraphView);
  resetBtn.addEventListener("click", resetGraphView);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && viewer.classList.contains("is-open")) {
      closeGraphView();
    }
  });

  svg.addEventListener("click", (event) => {
    const nodeTarget = event.target.closest(".graph-node-hit");
    if (!nodeTarget) return;
    handleNodeInteraction(nodeTarget);
  });

  svg.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".graph-node-hit")) return;
    state.isDragging = true;
    state.dragX = event.clientX;
    state.dragY = event.clientY;
    svg.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (event) => {
    if (!state.isDragging) return;
    const dx = event.clientX - state.dragX;
    const dy = event.clientY - state.dragY;
    state.dragX = event.clientX;
    state.dragY = event.clientY;
    state.tx += dx;
    state.ty += dy;
    applyTransform();
  });

  window.addEventListener("pointerup", () => {
    if (!state.isDragging) return;
    state.isDragging = false;
    svg.classList.remove("is-dragging");
  });

  svg.addEventListener("wheel", (event) => {
    event.preventDefault();
    const bounds = svg.getBoundingClientRect();
    const cursorX = event.clientX - bounds.left;
    const cursorY = event.clientY - bounds.top;

    const zoom = event.deltaY < 0 ? 1.08 : 0.92;
    const nextScale = Math.max(0.35, Math.min(2.1, state.scale * zoom));
    const scaleFactor = nextScale / state.scale;

    state.tx = cursorX - (cursorX - state.tx) * scaleFactor;
    state.ty = cursorY - (cursorY - state.ty) * scaleFactor;
    state.scale = nextScale;
    applyTransform();
  });

  window.addEventListener("resize", () => {
    if (viewer.classList.contains("is-open")) {
      renderGraph(false);
    }
  });
})();
