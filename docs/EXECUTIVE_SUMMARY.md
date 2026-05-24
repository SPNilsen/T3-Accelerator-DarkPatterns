# Executive Summary
## Dark Patterns: Find What Rules Miss
### Trace3 | Insurance Fraud Detection Demo

---

**The Problem.** Auto insurance fraud costs the U.S. industry an estimated $40 billion annually. The majority of organized fraud rings — groups of claimants, attorneys, body shops, and witnesses who coordinate staged accidents — are invisible to rules-based detection systems because each individual claim, viewed in isolation, appears legitimate. The connections only become visible when every entity and every relationship across millions of claims is analyzed simultaneously.

**The Demo.** This interactive presentation demonstrates how a Trace3-architected AI infrastructure stack detects seven organized fraud rings — totaling **$14.7 million in fraudulent claims** — from a 4.2-million-record auto insurance dataset in **under four minutes**. The same analysis would take a team of SIU investigators weeks to complete manually, and a CPU-based analytics system days to run.

**The Technology.** The solution runs on a **Cisco AI Pod** (4× NVIDIA H100 HGX GPUs) with Red Hat OpenShift AI orchestration. NVIDIA cuGraph performs GPU-accelerated graph analytics — community detection, PageRank, and link prediction — across hundreds of millions of entity relationships. NVIDIA Omniverse renders the resulting graph as a navigable 3D environment. An NVIDIA NIM-powered agentic AI autonomously compiles evidence dossiers, cross-references external registries, generates investigation narratives, and dispatches findings to investigators via **Cisco Webex**.

**The Business Case.** Trace3 is not selling hardware. The value proposition is the recovery of fraud losses that are currently invisible. A single deployment of this stack, applied to a mid-size carrier's claims portfolio, can identify fraud exposure that exceeds the cost of the entire infrastructure investment in the first operational quarter.

**The Audience.** This demo is designed for a mixed audience: insurance executives, SIU leadership, IT and data architecture teams, and Cisco/NVIDIA partner stakeholders. The narrative arc moves from business problem → live detection → autonomous investigation → measurable outcome, ensuring every audience segment has a clear takeaway.

---

| Metric | Value |
|---|---|
| Dataset size | 4.2M auto insurance claims |
| Fraud rings identified | 7 |
| Total fraudulent exposure | $14.7M |
| Time to complete full analysis | < 4 minutes |
| Compute platform | Cisco AI Pod — 4× NVIDIA H100 HGX |
| Manual equivalent | 3–4 weeks (SIU team) |

---

**Trace3 Value Proposition.** Trace3 designed, validated, and integrated this stack. We bring the infrastructure expertise, the AI/ML practice, and the partner relationships to deploy this capability in a production insurance environment — not as a proof of concept, but as a recoverable business asset.

*Prepared by Trace3 AI Practice. For internal and partner use.*
