# Creative Brief
## Dark Patterns: Find What Rules Miss
### Trace3 Insurance Fraud Detection Demo — 5-Act Scripted Vision

---

## Demo Identity

| Field | Value |
|---|---|
| **Title** | Dark Patterns: Find What Rules Miss |
| **Vertical** | Insurance — Auto Claims / SIU Fraud Detection |
| **Duration** | 8–12 minutes presenter-led; self-running kiosk mode available |
| **Audience** | Mixed: C-suite, SIU leadership, IT/data architects, Cisco/NVIDIA partners |
| **Hero Metric** | $14.7M in fraudulent claims identified across 7 rings in < 4 minutes |
| **Design Aesthetic** | Cinematic dark ops — deep navy/black, Trace3 blue, amber threat signals |

---

## Narrative Arc

The demo follows a single investigative journey: from a sea of apparently legitimate claims, through the emergence of hidden criminal networks, to autonomous AI action and measurable financial recovery. The audience experiences the demo as a live investigation unfolding in real time.

---

## Act 1 — The Scale of the Problem (Scene: INTRO)

**Setting.** A full-bleed panoramic view of an SIU command center: curved displays, ambient blue light, a sense of controlled intelligence. The Trace3, Cisco, and NVIDIA logos appear as a partner trio above the title.

**Presenter Script.**
> "Every year, organized auto insurance fraud costs this industry $40 billion. Not opportunistic fraud — organized fraud. Rings. Networks. People who have done this before, across multiple carriers, across multiple states. And your rules engine has never connected a single one of them. Today, we're going to show you what that looks like when the rules stop and the graph begins."

**Key Stats on Screen.**
- 4.2M claims records
- 312 entity types tracked
- 7 fraud rings hidden in plain sight

**Design Notes.** Hero panorama image fills the full viewport. Stats appear with a staggered typewriter entrance. Partner logos glow with brand-color drop-shadows. Navigation dot bar visible at bottom.

---

## Act 2 — The Living Graph (Scene: NOMINAL)

**Setting.** The command center fades. The audience is now inside the NVIDIA Omniverse 3D Graph Explorer. Thousands of glowing nodes float in a dark three-dimensional space — blue for claimants, orange for attorneys, green for body shops, red for medical providers, white for phone numbers and addresses. The graph looks like a galaxy.

**Presenter Script.**
> "This is your claims universe. 4.2 million records. Every claimant, every vehicle, every attorney, every body shop, every phone number, every address — rendered as a node. Every documented relationship between them — an edge. NVIDIA cuGraph has pre-computed community detection, PageRank, shortest path, and link prediction across every one of these hundreds of millions of edges. On the Cisco AI Pod's four H100 GPUs."

**Telemetry Panel (right sidebar).**
- Neo4j query rate: live waveform
- cuGraph throughput: GB/s counter
- GPU utilization: 4× H100 bars
- Active edges: 847M+

**Design Notes.** Three.js WebGL force-directed graph. Nodes pulse gently. Edges shimmer. The scene communicates scale and computational power before the threat emerges.

---

## Act 3 — The Rings Emerge (Scene: TRIGGER)

**Setting.** The community detection algorithm runs. The galaxy begins to self-organize. Most nodes remain diffuse — legitimate claims. But seven dense, tightly-wound clusters pull together and begin to pulse with amber warning light.

**Presenter Script.**
> "Community detection complete. Seven clusters. Seven networks of entities that are more connected to each other than to the rest of the claims universe. The algorithm doesn't know they're fraud rings. It just knows they're anomalous. We do the rest."

**Camera behavior.** The graph zooms into Cluster 4 — the largest ring. 47 nodes expand into a web of relationships. The four key connection patterns animate in sequence: phone number hub, body shop anchor, attorney recycler, witness rotation.

**HUD callouts.**
- Cluster 4: 14 claimants, 31 claims, $2.3M estimated exposure
- Body shop BS-9821: license SUSPENDED 2022-03-14
- Attorney ATT-77891: 11 claimants, same registered address as body shop
- Link Prediction confidence: 97.3%

**Design Notes.** Amber cluster glow replaces the calm blue. Warning badges animate onto nodes. The transition from calm to threat is the emotional peak of the demo.

---

## Act 4 — The Agentic Investigator (Scenes: AGENT + COMMS)

**Setting.** Split screen: Omniverse graph on the left, NVIDIA NIM reasoning chain on the right. The AI takes over without human instruction.

**Agent Step 1 — Evidence Compilation.**
> Querying Neo4j: MATCH (c:Claim)-[*1..3]-(e) WHERE c.cluster_id = 4
> Retrieved 31 claims, 47 entities, 256 relationships
> Packaging evidence dossier: FC-2024-0917
> Documents: 31 claim forms, 18 police reports, 9 repair estimates
> Photos: 147 vehicle damage images indexed
> ✓ Evidence dossier compiled — 3.2GB structured package

**Agent Step 2 — External Verification.**
> Cross-referencing DMV API: body shop license BS-9821...
> License status: SUSPENDED (2022-03-14 to 2022-09-08)
> 7 claims filed during suspension period — flagged
> Querying state business registry: registered agent address...
> MATCH: Body shop registered agent = attorney ATT-77891 office
> Link Prediction confidence: 97.3% — undisclosed relationship
> ✓ External verification complete — 3 critical discrepancies found

**Agent Step 3 — Narrative Generation.**
> Activating NIM LLM: llama-3.1-70b-instruct
> Generating Fraud Investigation Summary...
> Timeline: 18-month scheme, 31 staged collisions
> Ring anatomy: 14 claimants, 1 attorney, 1 body shop, 3 witnesses
> Estimated fraud value: $2,347,800
> Recommended action: Refer to State Insurance Fraud Bureau
> ✓ Summary generated in 87 seconds (vs. 3-4 days manual)

**Agent Step 4 — Cisco Webex Dispatch.**
> Composing Cisco Webex alert: SIU Lead + Legal Team
> Attaching: fraud_summary_FC-2024-0917.pdf
> Attaching: omniverse_graph_link.url
> Requesting approval: [Approve Referral] to State Fraud Bureau
> Message delivered — awaiting investigator response...
> ✓ Workflow dispatched via Cisco Webex

**Cisco Webex Scene.** The interface transitions to a Cisco Webex channel: SIU Operations. The AI bot (NIM Investigator) types the fraud summary as a formatted message. The investigator taps [Approve Referral]. A green confirmation appears: "Referral FC-2024-0917 filed with State Insurance Fraud Bureau."

**Design Notes.** Typewriter animation for all agent output. Each step completes with a green checkmark. The Webex scene uses authentic macOS-style window chrome, Webex purple/blue color scheme, and auto-scrolls to the latest message.

---

## Act 5 — The Showstopper (Scene: RESOLVE + OUTCOME)

**Setting.** The camera pulls back in Omniverse to show all seven amber clusters simultaneously.

**Presenter Script.**
> "We found one ring. But the AI didn't stop there. In the same 36-month dataset, the system identified seven organized fraud rings totaling an estimated $14.7 million in fraudulent claims. Our rules-based system had flagged none of them as connected. The entire analysis — ingestion, graph construction, community detection, and evidence compilation — ran in under four minutes on the Cisco AI Pod."

**Resolution Panel.**
- All 7 clusters visible with ring names and exposure values
- $14.7M total counter animates up
- 4-minute runtime displayed
- Rules-based vs. graph-AI comparison table

**Outcome Slide.**
- Trace3 logo with blue ambient glow
- $14.7M primary metric, large and centered
- Supporting stats: 7 rings, 4 minutes, 4.2M records
- Three vendor cards: NVIDIA (green), Cisco (blue), Red Hat (red)
- Each card lists 3 specific technology contributions

---

## Presenter Notes

**Opening hook.** Do not start with the technology. Start with the $40B number and the word "invisible." The audience needs to feel the problem before they see the solution.

**At the graph scene.** Pause on the galaxy state for 5–10 seconds before triggering community detection. Let the audience absorb the scale. The silence before the clusters emerge is intentional.

**At the agent scene.** Read the agent steps aloud as they type. The audience is watching an AI do in 90 seconds what their best investigator takes 3 days to do. Do not rush this.

**At the Webex scene.** Point out that the investigator approved the referral without leaving their messaging app. No portal login, no case management system, no manual data entry. One tap.

**Closing.** The $14.7M number is the exit line. Everything else is context for that number.

---

*Trace3 AI Practice — Internal Use and Partner Presentations*
