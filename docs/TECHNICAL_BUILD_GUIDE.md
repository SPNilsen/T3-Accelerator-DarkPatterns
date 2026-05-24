# Dark Patterns: Find What Rules Miss — Technical Build Guide
**Trace3 | Insurance Practice**
Version 1.0 | May 2026

---

## 1. Architecture Overview

This demo runs in two modes: **presentation mode** (fully mocked, self-contained React app) and **production mode** (live data pipeline on Cisco AI Pod + OpenShift AI). The architecture below describes the production-grade system that the demo simulates.

### Data Flow Summary

| Layer | Technology | Role |
|---|---|---|
| Claims Ingestion | Apache Kafka on OpenShift | Stream 4.2M claims records into the graph pipeline |
| Graph Database | Neo4j Enterprise | Store and traverse entity-relationship graph (claimants, vehicles, attorneys, body shops, witnesses, phones, addresses) |
| Graph Analytics | NVIDIA cuGraph (RAPIDS) | GPU-accelerated community detection (Louvain), PageRank, shortest path, link prediction |
| GNN Inference | NVIDIA AI Blueprint — Financial Fraud (GraphSAGE + XGBoost) | Node classification: suspicious vs. legitimate |
| Visualization | NVIDIA Omniverse Enterprise | Real-time 3D navigable graph rendering |
| Agentic AI | NVIDIA NIM (llama-3.1-70b-instruct) | Autonomous evidence compilation, external verification, narrative generation |
| Communications | Cisco Webex Bot | Adaptive Card dispatch, investigator approval workflow |
| Orchestration | Red Hat OpenShift AI | Container orchestration for all AI microservices |
| Compute | Cisco AI Pod — 4× NVIDIA H100 HGX | Massively parallel graph analytics and GNN inference |
| Networking | Cisco Nexus 9000 (400G, RoCEv2) | Lossless, low-latency data transfer between storage and compute |
| Storage | VAST Data / NetApp NVMe | High-throughput ingestion of claims data at scale |
| Frontend Dashboard | React + Three.js | Interactive demo UI (this repository) |

---

## 2. Monorepo Structure (Production)

```
services/
├── 01-generator-claims/         # Mock claims data producer (demo mode)
├── 02-generator-graph-events/   # Mock graph analytics event stream
├── 03-ingestion-api/            # FastAPI ingest + validate claims
├── 04-graph-pipeline/           # Neo4j loader + cuGraph job runner
├── 05-nim-investigator/         # NVIDIA NIM agentic reasoning service
├── 06-omniverse-bridge/         # USD scene updater (graph → Omniverse)
├── 07-webex-bot/                # Cisco Webex dispatch bot
├── 08-roi-engine/               # Fraud exposure calculator
├── 09-timescaledb/              # Schema + migrations
└── 10-dashboard/                # React frontend (this repository)
```

**Standards:**
- Daily commits required; `--no-ff` on all merges
- Branch: `feature/`, `fix/`, `release/` prefixes
- Tag pattern: `v{service}-{YYYYMMDD}-{build}`

---

## 3. Mock Data Generator (services/01-generator-claims/)

Produces synthetic auto insurance claims at configurable rates for demo mode.

Kafka topic: `insurance.claims.raw`

Sample payload:
```json
{
  "claim_id": "CLM-2024-{uuid}",
  "timestamp": "ISO8601",
  "claimant_id": "CLM-{uuid}",
  "vehicle_vin": "1HGBH41JXMN{10-digit}",
  "accident_date": "YYYY-MM-DD",
  "body_shop_id": "BS-{4-digit}",
  "attorney_id": "ATT-{5-digit}",
  "phone_numbers": ["primary", "alternate"],
  "claim_amount": 2500.00,
  "cluster_id": null
}
```

**Anomaly injection** (controlled via `demo.env`):
- `ANOMALY_INJECT_ENABLED=true`
- `ANOMALY_CLUSTER_ID=4` — which cluster to highlight in the demo
- `ANOMALY_RING_SIZE=14` — number of claimants in the ring

---

## 4. Graph Pipeline (services/04-graph-pipeline/)

### Neo4j Schema

```cypher
// Node types
CREATE (c:Claimant {id, name, dob, address_id, phone_ids})
CREATE (v:Vehicle {vin, make, model, year})
CREATE (a:Attorney {id, name, bar_number, office_address_id})
CREATE (b:BodyShop {id, name, license_number, address_id, license_status})
CREATE (w:Witness {id, name, phone_id})
CREATE (p:Phone {number})
CREATE (addr:Address {street, city, state, zip})

// Relationship types
CREATE (c)-[:FILED_CLAIM {claim_id, date, amount}]->(v)
CREATE (c)-[:REPRESENTED_BY]->(a)
CREATE (v)-[:REPAIRED_AT]->(b)
CREATE (c)-[:LISTED_WITNESS]->(w)
CREATE (c)-[:HAS_PHONE]->(p)
CREATE (a)-[:REGISTERED_AT]->(addr)
CREATE (b)-[:REGISTERED_AT]->(addr)
```

### cuGraph Job (GPU-accelerated)

```python
import cugraph
import cudf

# Load adjacency list from Neo4j
edges = cudf.read_csv("edges.csv", names=["src", "dst", "weight"])
G = cugraph.Graph()
G.from_cudf_edgelist(edges, source="src", destination="dst", edge_attr="weight")

# Community detection (Louvain)
parts, modularity = cugraph.louvain(G)

# PageRank
pr = cugraph.pagerank(G)

# Link prediction (Jaccard similarity)
similarity = cugraph.jaccard(G)
```

Runs on 4× H100 via RAPIDS cuGraph. Full 4.2M-record graph completes in < 4 minutes.

---

## 5. NVIDIA NIM Investigator (services/05-nim-investigator/)

| Model | Task | Input | Output |
|---|---|---|---|
| llama-3.1-70b-instruct | Evidence narrative generation | Structured claim dossier JSON | Plain-language fraud investigation summary |
| GraphSAGE (NVIDIA Blueprint) | Node classification | Graph neighborhood features | Fraud probability float 0–1 |
| XGBoost (NVIDIA Blueprint) | Ring membership scoring | Entity feature vector | Cluster confidence score |

Endpoint: `POST /v1/chat/completions` — OpenAI-compatible format.
GPU: NVIDIA H100 ×4 via Cisco AI Pod.
Serving: NVIDIA Triton Inference Server on OpenShift AI.

### Evidence Compilation Prompt Template

```
You are a Senior Insurance Fraud Investigator. You have been provided with a structured evidence dossier for Fraud Case {case_id}.

Dossier contents:
- {claim_count} claims across {date_range}
- {entity_count} entities: {entity_breakdown}
- {relationship_count} documented relationships
- External verification results: {verification_results}

Generate a Fraud Investigation Summary including:
1. Executive summary (2 sentences)
2. Ring anatomy (entities, roles, timeline)
3. Key evidence points (numbered list, max 8)
4. Estimated fraud value: ${amount}
5. Recommended action
6. Confidence level: {confidence}%
```

---

## 6. NVIDIA Omniverse Bridge (services/06-omniverse-bridge/)

Connects live cuGraph output to the USD scene in Omniverse Nucleus.

```python
from pxr import Usd, UsdGeom, Gf

stage = Usd.Stage.Open("omniverse://nucleus/fraud-graph/scene.usd")

def update_cluster(cluster_id: int, state: str):
    prim = stage.GetPrimAtPath(f"/World/Clusters/Cluster_{cluster_id}")
    xform = UsdGeom.Xformable(prim)
    # Set glow color based on state
    color_attr = prim.GetAttribute("primvars:displayColor")
    if state == "anomalous":
        color_attr.Set([(1.0, 0.6, 0.0)])  # amber
    elif state == "resolved":
        color_attr.Set([(0.0, 1.0, 0.3)])  # green
    stage.Save()
```

Coordinate system: graph layout coordinates (force-directed, normalized 0–100) → Omniverse scene units (meters).

---

## 7. Cisco Webex Dispatch Bot (services/07-webex-bot/)

### Bot Registration

1. Go to [developer.webex.com](https://developer.webex.com) → Create a Bot
2. Save `WEBEX_BOT_TOKEN` and `WEBEX_ROOM_ID` to `demo.env`
3. Register webhook: `POST https://webexapis.com/v1/webhooks`
   - `targetUrl`: `https://{BOT_HOST}/webhook`
   - `resource`: `messages`, `event`: `created`

### Adaptive Card Payload

```json
{
  "type": "AdaptiveCard",
  "version": "1.3",
  "body": [
    {"type": "TextBlock", "text": "⚠ Fraud Ring Detected — Case FC-2024-0917", "weight": "Bolder", "color": "Warning"},
    {"type": "FactSet", "facts": [
      {"title": "Cluster", "value": "Cluster 4 — Operation Whiplash"},
      {"title": "Claimants", "value": "14"},
      {"title": "Claims", "value": "31 across 18 months"},
      {"title": "Estimated Exposure", "value": "$2,347,800"},
      {"title": "Confidence", "value": "97.3%"},
      {"title": "Key Evidence", "value": "Body shop license suspended; attorney = registered agent"}
    ]}
  ],
  "actions": [
    {"type": "Action.Submit", "title": "✅ Approve Referral", "data": {"action": "approve", "case_id": "FC-2024-0917"}},
    {"type": "Action.Submit", "title": "⏸ Defer for Review", "data": {"action": "defer"}}
  ]
}
```

---

## 8. ROI Engine (services/08-roi-engine/)

### TimescaleDB Schema

```sql
CREATE TABLE fraud_detections (
  time              TIMESTAMPTZ NOT NULL,
  case_id           TEXT,
  cluster_id        INTEGER,
  ring_size         INTEGER,
  claim_count       INTEGER,
  estimated_exposure DOUBLE PRECISION,
  confidence        DOUBLE PRECISION,
  status            TEXT  -- 'detected', 'approved', 'filed', 'recovered'
);
SELECT create_hypertable('fraud_detections', 'time');

CREATE TABLE roi_summary (
  time                    TIMESTAMPTZ NOT NULL,
  total_rings_detected    INTEGER,
  total_exposure          DOUBLE PRECISION,
  total_claims_flagged    INTEGER,
  analysis_runtime_secs   DOUBLE PRECISION,
  manual_equivalent_days  DOUBLE PRECISION
);
```

### ROI Parameters (all in `demo.env`)

| Variable | Description | Demo Value |
|---|---|---|
| `MANUAL_INVESTIGATION_DAYS` | Days for manual SIU team to complete equivalent analysis | `21` |
| `SIU_INVESTIGATOR_DAILY_COST` | Fully-loaded daily cost per investigator | `850` |
| `INVESTIGATOR_COUNT` | Team size for manual equivalent | `4` |
| `RECOVERY_RATE` | % of identified fraud exposure successfully recovered | `0.68` |

---

## 9. Frontend Live Data Hook

The dashboard switches between mock animation and live WebSocket data based on environment:

```typescript
// client/src/hooks/useLiveData.ts
const WS_URL = import.meta.env.VITE_LIVE_DATA_URL;

export function useLiveData() {
  const [data, setData] = useState(null);
  useEffect(() => {
    if (!WS_URL) return; // falls back to mock animation
    const ws = new WebSocket(WS_URL);
    ws.onmessage = (e) => setData(JSON.parse(e.data));
    return () => ws.close();
  }, []);
  return data;
}
```

When `VITE_LIVE_DATA_URL` is absent, the demo runs in full mock mode (default for presentations).

---

## 10. Three.js Graph — Production Upgrade Path

The current demo uses a Three.js force-directed graph with synthetic node positions. To connect to live Omniverse data:

1. Replace `FraudGraph.tsx` mock node generator with a WebSocket consumer on `wss://{OMNIVERSE_BRIDGE_HOST}/ws/graph`
2. Map Omniverse USD prim paths to Three.js node IDs
3. Use `CSS2DRenderer` for floating HUD labels (already implemented — extend with live data)
4. Respect the stale closure pattern: all live data must flow through `useRef`, not props, inside the animation loop

---

## 11. Container Build & GHCR Pipeline

### Image Naming Convention

```
ghcr.io/{GITHUB_ORG}/trace3-dark-patterns-{SERVICE_NAME}:{TAG}
```

Tag pattern: `v{service}-{YYYYMMDD}-{build}`

### Multi-Stage Dockerfile Pattern

```dockerfile
FROM python:3.11-slim AS builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

FROM python:3.11-slim
WORKDIR /app
COPY --from=builder /usr/local/lib/python3.11/site-packages /usr/local/lib/python3.11/site-packages
COPY . .
CMD ["python", "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## 12. `demo.env` — Complete Settings File

```bash
# ── Deployment ──────────────────────────────────────────────
GITHUB_ORG=your-org
DEMO_SLUG=dark-patterns
OPENSHIFT_NAMESPACE=trace3-fraud-demo
OPENSHIFT_SERVER=https://{cluster-api}:6443
OPENSHIFT_TOKEN={token}
GHCR_TOKEN={ghcr-pat}

# ── Kafka ────────────────────────────────────────────────────
KAFKA_BOOTSTRAP_SERVERS=kafka.trace3-fraud-demo.svc:9092
KAFKA_TOPIC_CLAIMS=insurance.claims.raw
KAFKA_TOPIC_ALERTS=fraud.alerts

# ── Neo4j ────────────────────────────────────────────────────
NEO4J_URI=bolt://neo4j.trace3-fraud-demo.svc:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD={password}

# ── NVIDIA NIM ───────────────────────────────────────────────
NIM_ENDPOINT=http://nim-service.trace3-fraud-demo.svc:8000
NIM_MODEL_INVESTIGATOR=meta/llama-3.1-70b-instruct
NIM_FRAUD_THRESHOLD=0.82

# ── Omniverse ────────────────────────────────────────────────
OMNIVERSE_NUCLEUS_URL=omniverse://{nucleus-host}
OMNIVERSE_SCENE_PATH=/World/FraudGraph/scene.usd
OMNIVERSE_UPDATE_INTERVAL_MS=500

# ── Webex Bot ────────────────────────────────────────────────
WEBEX_BOT_TOKEN={bot-token}
WEBEX_ROOM_ID={siu-ops-room-id}
WEBEX_WEBHOOK_SECRET={webhook-secret}

# ── ROI Engine ───────────────────────────────────────────────
TIMESCALE_URL=postgresql://user:pass@timescaledb.trace3-fraud-demo.svc:5432/fraud_roi
MANUAL_INVESTIGATION_DAYS=21
SIU_INVESTIGATOR_DAILY_COST=850
INVESTIGATOR_COUNT=4
RECOVERY_RATE=0.68

# ── Anomaly Injection ────────────────────────────────────────
ANOMALY_INJECT_ENABLED=true
ANOMALY_CLUSTER_ID=4
ANOMALY_RING_SIZE=14

# ── Frontend ─────────────────────────────────────────────────
VITE_LIVE_DATA_URL=wss://{dashboard-host}/ws/live
```

---

## 13. `deploy.sh` — Single Orchestrated Deployment Script

```bash
#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ENV_FILE="${SCRIPT_DIR}/demo.env"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "ERROR: demo.env not found at $ENV_FILE" >&2; exit 1
fi
set -a; source "$ENV_FILE"; set +a

echo "▶ Deploying Trace3 ${DEMO_SLUG} demo to ${OPENSHIFT_NAMESPACE}"

oc login "$OPENSHIFT_SERVER" --token="$OPENSHIFT_TOKEN" --insecure-skip-tls-verify
oc project "$OPENSHIFT_NAMESPACE" 2>/dev/null || oc new-project "$OPENSHIFT_NAMESPACE"

oc create secret docker-registry ghcr-pull-secret \
  --docker-server=ghcr.io \
  --docker-username="$GITHUB_ORG" \
  --docker-password="$GHCR_TOKEN" \
  --dry-run=client -o yaml | oc apply -f -
oc secrets link default ghcr-pull-secret --for=pull

oc create configmap demo-config \
  --from-env-file="$ENV_FILE" \
  --dry-run=client -o yaml | oc apply -f -

oc create secret generic demo-secrets \
  --from-literal=OPENSHIFT_TOKEN="$OPENSHIFT_TOKEN" \
  --from-literal=GHCR_TOKEN="$GHCR_TOKEN" \
  --from-literal=WEBEX_BOT_TOKEN="$WEBEX_BOT_TOKEN" \
  --from-literal=WEBEX_WEBHOOK_SECRET="$WEBEX_WEBHOOK_SECRET" \
  --from-literal=TIMESCALE_URL="$TIMESCALE_URL" \
  --dry-run=client -o yaml | oc apply -f -

SERVICES=(
  "01-generator-claims"
  "02-generator-graph-events"
  "03-ingestion-api"
  "04-graph-pipeline"
  "05-nim-investigator"
  "06-omniverse-bridge"
  "07-webex-bot"
  "08-roi-engine"
  "10-dashboard"
)

BUILD_TAG="$(date +%Y%m%d)-${GITHUB_SHA:-local}"

for svc in "${SERVICES[@]}"; do
  IMAGE="ghcr.io/${GITHUB_ORG}/trace3-${DEMO_SLUG}-${svc}:${BUILD_TAG}"
  echo "  → Building $IMAGE"
  docker build -t "$IMAGE" "services/$svc/"
  docker push "$IMAGE"
done

for manifest in k8s/[0-9]*.yaml; do
  echo "  → Applying $manifest"
  envsubst < "$manifest" | oc apply -f -
done

for svc in "${SERVICES[@]}"; do
  echo "  → Waiting for $svc"
  oc rollout status deployment/"trace3-${DEMO_SLUG}-${svc}" --timeout=300s
done

echo ""
echo "✅ Deployment complete. Routes:"
oc get routes -n "$OPENSHIFT_NAMESPACE" --no-headers | awk '{print "  " $1 " → https://" $2}'
```

---

## 14. Smoke Tests

Run after deployment to confirm the full pipeline is live:

```bash
# 1. Ingestion API health
curl -sf https://{INGESTION_HOST}/health | jq .

# 2. Inject a test claim
curl -sf -X POST https://{INGESTION_HOST}/ingest/claims \
  -H "Content-Type: application/json" \
  -d '{"claim_id":"TEST-001","claimant_id":"CLM-TEST","timestamp":"2024-01-15T10:00:00Z","claim_amount":5000}'

# 3. Confirm Kafka message received
kafkacat -b $KAFKA_BOOTSTRAP_SERVERS -t insurance.claims.raw -C -e -q | head -1 | jq .

# 4. Confirm NIM inference
curl -sf -X POST https://{NIM_HOST}/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"meta/llama-3.1-70b-instruct","messages":[{"role":"user","content":"Test: summarize a fraud ring with 2 claimants."}]}' | jq .choices[0]

# 5. Confirm Neo4j connectivity
cypher-shell -a bolt://{NEO4J_HOST}:7687 -u neo4j -p {password} "MATCH (n) RETURN count(n) LIMIT 1"

# 6. Confirm dashboard WebSocket
wscat -c wss://{DASHBOARD_HOST}/ws/live --wait 5
```

---

## 15. Known Gaps — Mock vs. Production

| Feature | Demo (Mock) | Production |
|---|---|---|
| Graph data | Synthetic 200-node Three.js simulation | 4.2M-record Neo4j graph via cuGraph |
| Community detection | Pre-scripted cluster reveal animation | Live Louvain algorithm on H100 ×4 |
| NIM reasoning | Typewriter animation of pre-written text | Live llama-3.1-70b-instruct inference |
| Omniverse | Static background image | Live USD scene via Omniverse Nucleus |
| Webex dispatch | Simulated bot message | Live Webex Bot API with real Adaptive Cards |
| External verification | Pre-scripted DMV/registry results | Live API calls to state DMV and business registries |
| ROI counter | Animated count-up to $14.7M | Live TimescaleDB aggregation |

All mock behaviors are controlled by the absence of `VITE_LIVE_DATA_URL` in the environment. Setting this variable switches the frontend to live WebSocket mode with no code changes required.

---

*Trace3 AI Practice — Internal Engineering Reference*
