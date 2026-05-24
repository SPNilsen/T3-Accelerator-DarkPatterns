# Design Ideas — Dark Patterns: Find What Rules Miss

## Vertical: Insurance (Claims / Fraud) — inherits Finance tokens

---

<response>
<probability>0.07</probability>
<text>

## Idea A — Palantir Gotham Meets Bloomberg Terminal

**Design Movement:** Quantitative Intelligence — dense information architecture, zero decoration, every pixel earns its place.

**Core Principles:**
- Information density as aesthetic: no empty space, every region carries data
- Monochrome base with single-color accent breaks (investigation purple `#8b5cf6`)
- Grid-first: 12-column dense grid, no full-bleed hero imagery
- Typography as hierarchy: weight and size carry all visual structure

**Color Philosophy:** Near-black `#0a0a0f` base. Purple `#8b5cf6` for investigation state. Trace3 blue `#00a3ff` for interactive elements. Amber `#f59e0b` for risk. Red `#ef4444` for fraud confirmed. Green `#00ff88` for nominal/safe. No gradients except subtle radial glows on key data nodes.

**Layout Paradigm:** Split-panel command center. Left 35% = scene navigation + status. Right 65% = primary visualization. No centered hero. Dense telemetry panels flank the 3D graph.

**Signature Elements:**
- Dot-matrix grid texture at 4% opacity on all dark panels
- JetBrains Mono for all data readouts, IDs, scores
- Thin 1px borders in `rgba(139,92,246,0.3)` — purple ghost lines

**Interaction Philosophy:** Keyboard-first. Space/Arrow advance scenes. Every transition is a data state change, not an animation for its own sake.

**Animation:** 250ms ease-out for panel transitions. Numbers roll (counter animation) when metrics appear. Graph nodes pulse at 2s intervals in nominal state, flash at 100ms in alert state.

**Typography System:** `Space Grotesk` 700 for all titles. `JetBrains Mono` for all data. No serif. No decorative fonts.

</text>
</response>

<response>
<probability>0.05</probability>
<text>

## Idea B — Cinematic Ops Center (SELECTED)

**Design Movement:** Trading Floor Command — Bloomberg Terminal meets Palantir Gotham. Full-bleed scenes, cinematic transitions, photographic hero imagery anchoring each scene.

**Core Principles:**
- Each scene is a full-screen cinematic moment, not a dashboard panel
- Photography grounds the fiction: real SIU command center, real investigator
- The 3D graph is the star — it gets maximum real estate in scenes 1-5
- Narrative pacing: scenes feel like a film, not a slideshow

**Color Philosophy:** Deep black `#0a0a0f` canvas. Investigation purple `#8b5cf6` as the signature color of this demo (fraud detection = purple). Trace3 blue `#00a3ff` for UI chrome. NVIDIA green `#76b900` for GPU attribution only. Cisco blue `#00b2e3` for Webex UI. Amber `#f59e0b` for risk state. Red `#ef4444` for confirmed fraud. Dot-matrix texture at 4% opacity throughout.

**Layout Paradigm:** Full-viewport scenes. Scene 0 (INTRO): full-bleed hero panorama with overlay. Scenes 1-2: 70% WebGL graph / 30% telemetry sidebar. Scene 3: 50/50 split — graph left, NIM reasoning terminal right. Scene 4: full Webex panel centered. Scene 5: graph pulls back to show all 7 clusters. Scene 6: full-bleed outcome with Trace3 logo.

**Signature Elements:**
- Floating HUD tags on graph nodes (CSS2D-style, rendered in HTML over canvas)
- Scanline overlay at 2% opacity for CRT/ops-center feel
- Scene progress indicator: 7 dots bottom-center, active dot pulses purple

**Interaction Philosophy:** Space/→/← for scene navigation. F for fullscreen. Hover on graph nodes shows entity detail tooltip. Click on cluster zooms camera.

**Animation:** Scene transitions: 400ms crossfade + slight scale (0.98→1.0). Graph nodes: continuous slow drift in nominal state, snap to cluster positions on trigger. NIM terminal: typewriter effect at 40ms/char. Webex message: types in at 30ms/char then approve button pulses green.

**Typography System:** `Space Grotesk` 700/800 for scene titles and metrics. `JetBrains Mono` 400/500 for all data, IDs, terminal output. No Inter anywhere.

</text>
</response>

<response>
<probability>0.03</probability>
<text>

## Idea C — Neon Noir Investigation

**Design Movement:** Cyberpunk Investigation — Blade Runner 2049 color palette applied to enterprise data visualization.

**Core Principles:**
- High contrast neon on deep black: electric purple, cyan, amber
- Asymmetric layouts with diagonal cuts and overlapping panels
- Data as art: graph visualization treated as generative artwork
- Tension through color: the demo feels dangerous, urgent

**Color Philosophy:** `#0d0014` ultra-dark purple-black base. `#bf00ff` electric purple primary. `#00ffff` cyan for data streams. `#ff6b00` amber-orange for risk. `#ff0040` hot red for fraud. Heavy use of glow effects and bloom.

**Layout Paradigm:** Diagonal panel cuts. No right angles in section boundaries. Overlapping translucent panels with heavy blur (backdrop-filter: blur(20px)). Graph visualization bleeds off-screen edges.

**Signature Elements:**
- Heavy neon glow on all accent elements (multiple drop-shadow layers)
- Noise/grain texture at 8% opacity
- Glitch effect on scene transitions (3-frame RGB split)

**Interaction Philosophy:** Mouse parallax on hero imagery. Drag to rotate graph. Scroll to zoom.

**Animation:** Glitch transitions between scenes. Neon flicker on key metrics. Graph edges animate as flowing particles.

**Typography System:** `Rajdhani` 900 for titles (angular, aggressive). `JetBrains Mono` for data. Occasional `Bebas Neue` for impact numbers.

</text>
</response>

---

## Selected Approach: **Idea B — Cinematic Ops Center**

Rationale: Mixed audience (C-suite + technical + Cisco/NVIDIA execs) requires a demo that is visually stunning for non-technical viewers while carrying enough data density to satisfy architects. Full-bleed cinematic scenes with photographic anchors make the scenario feel real. The 3D WebGL graph is the centerpiece that no rules-based system can replicate. Purple as the investigation signature color differentiates this from standard blue-heavy tech demos.
