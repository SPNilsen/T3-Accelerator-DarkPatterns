# Tech Stack Validation — Dark Patterns: Find What Rules Miss
**Demo:** Fraud-Ring Graph Explorer | **Vertical:** Insurance (Claims / Fraud)
**Validated:** 2026-05-23

---

## Validated Stack

| Layer | Component | Verified Name | API / Simulation | Notes |
|---|---|---|---|---|
| Compute | Cisco AI Pod | Cisco UCS C885A M8 Rack Server | Public API available | Script says "4x H100 HGX" — current product ships with 8x H100/H200. Demo copy will say "H100-accelerated AI Pod" without specifying GPU count. |
| Networking | Cisco Nexus 9000 | Cisco Nexus 9000 (400G, RoCEv2) | Simulate with mock | No public API surface; rendered as infrastructure layer card only. |
| Storage | VAST Data / NetApp NVMe | VAST Data / NetApp NVMe | Simulate with mock | No public API; rendered as infrastructure layer card only. |
| Orchestration | Red Hat OpenShift AI | Red Hat OpenShift AI | Public API available | Confirmed NVIDIA + Neo4j integrations. |
| Graph Database | Neo4j Enterprise | Neo4j Graph Database (Enterprise Edition) | Public API available | Confirmed Red Hat OpenShift, NVIDIA integrations. |
| Graph Analytics | NVIDIA cuGraph (RAPIDS) | NVIDIA cuGraph 26.04.00 | Public API available | No direct Neo4j connector — data flows via RAPIDS DataFrame bridge. Simulated in demo. |
| GNN Model | NVIDIA AI Blueprint for Financial Fraud | NVIDIA AI Blueprint for Financial Fraud | Public API available | GraphSAGE + XGBoost confirmed. Shapley explainability confirmed. |
| Visualization | NVIDIA Omniverse Enterprise | NVIDIA Omniverse Enterprise | **Simulate with mock** | No confirmed public API for graph-data-driven 3D fraud visualization. Demo renders a WebGL force-directed graph styled as an Omniverse HUD. This is a realistic simulation — confirm with user. |
| Agentic AI | NVIDIA NIM | NVIDIA NIM (NeMo Inference Microservices) | Public API available | Confirmed Red Hat OpenShift integration. Used for 4-step agent workflow. |
| Communications | Cisco Webex | Cisco Webex | Public API available | Pixel-perfect Webex UI per skill rules. |

---

## Gaps Flagged

1. **NVIDIA Omniverse for graph fraud visualization** — No public documentation confirms Omniverse is used as a fraud-ring graph explorer. The demo will simulate this with a WebGL force-directed graph rendered in an Omniverse-styled HUD. Clearly labeled as a simulated visualization.
2. **Cisco AI Pod GPU count** — Script specifies "4x H100 HGX"; current product is 8x. Demo copy uses "H100-accelerated AI Pod" to remain accurate.
3. **cuGraph ↔ Neo4j direct connector** — No confirmed direct integration. Data pipeline modeled as Neo4j → RAPIDS DataFrame → cuGraph, which is a standard and documented pattern.

---

## Design System Applied

**Vertical:** Insurance (Claims / Fraud) — inherits Finance tokens.

| Token | Value |
|---|---|
| Primary accent | `#8b5cf6` (investigation purple) |
| Secondary accent | `#00a3ff` (Trace3 blue) |
| Warning | `#f59e0b` (amber) |
| Fraud alert | `#ef4444` (red) |
| Safe/nominal | `#00ff88` (quantitative green) |
| Background | `#0a0a0f` (near-black) |
| Dot-matrix texture | 4% opacity overlay |
| Display font | `Space Grotesk` 700 |
| Data font | `JetBrains Mono` |
| 3D scene | Force-directed WebGL graph (not Three.js terrain) |
