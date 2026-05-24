/*
 * Home.tsx — Scene orchestrator for Dark Patterns: Find What Rules Miss
 * Design: Cinematic Ops Center, Insurance/Fraud vertical
 *
 * 7-scene arc:
 *   0 = INTRO    — full-bleed hero panorama + partner logos + title
 *   1 = NOMINAL  — live 3D graph (diffuse galaxy) + telemetry sidebar
 *   2 = TRIGGER  — community detection runs, 7 clusters emerge, zoom Cluster 4
 *   3 = AGENT    — NIM 4-step reasoning chain (split: graph left, terminal right)
 *   4 = COMMS    — Cisco Webex alert + approve flow
 *   5 = RESOLVE  — pull back, all 7 rings, $14.7M total
 *   6 = OUTCOME  — Trace3 logo + metric + vendor grid
 *
 * Navigation: Space / → advance, ← back, F fullscreen
 */
import { useCallback, useEffect, useRef, useState } from "react";
import AgentPanel from "../components/AgentPanel";
import FraudGraph from "../components/FraudGraph";
import LoadingScreen from "../components/LoadingScreen";
import OutcomeSlide from "../components/OutcomeSlide";
import ResolutionPanel from "../components/ResolutionPanel";
import SensorPanel from "../components/SensorPanel";
import WebexPanel from "../components/WebexPanel";

const TOTAL_SCENES = 7;

const SCENE_META = [
  { id: 0, label: "INTRO",   title: "Dark Patterns",          sub: "Find What Rules Miss" },
  { id: 1, label: "NOMINAL", title: "The Claims Universe",    sub: "4.2M claims · 847M graph edges" },
  { id: 2, label: "TRIGGER", title: "Patterns Emerge",        sub: "Community detection · 7 rings identified" },
  { id: 3, label: "AGENT",   title: "AI Investigator",        sub: "NVIDIA NIM · Autonomous evidence compilation" },
  { id: 4, label: "COMMS",   title: "Cisco Webex Dispatch",   sub: "Investigator approval workflow" },
  { id: 5, label: "RESOLVE", title: "The Full Picture",       sub: "$14.7M in fraud · 7 rings · 4 minutes" },
  { id: 6, label: "OUTCOME", title: "Trace3 Impact",          sub: "Intelligence platform for fraud detection" },
];

function SceneNav({ scene, total, onPrev, onNext }: { scene: number; total: number; onPrev: () => void; onNext: () => void }) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        alignItems: "center",
        gap: 16,
        zIndex: 100,
        background: "rgba(10,10,15,0.8)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(139,92,246,0.2)",
        borderRadius: 40,
        padding: "8px 16px",
      }}
    >
      <button
        onClick={onPrev}
        disabled={scene === 0}
        style={{
          background: "none",
          border: "none",
          color: scene === 0 ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.6)",
          fontSize: 16,
          cursor: scene === 0 ? "default" : "pointer",
          padding: "2px 6px",
          transition: "color 0.2s",
        }}
      >
        ←
      </button>

      {/* Scene dots */}
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            style={{
              width: i === scene ? 20 : 6,
              height: 6,
              borderRadius: 3,
              background: i === scene ? "var(--t3-purple)" : i < scene ? "rgba(139,92,246,0.4)" : "rgba(255,255,255,0.12)",
              transition: "all 0.3s cubic-bezier(0.23,1,0.32,1)",
              boxShadow: i === scene ? "0 0 8px rgba(139,92,246,0.8)" : "none",
            }}
          />
        ))}
      </div>

      <button
        onClick={onNext}
        disabled={scene === total - 1}
        style={{
          background: "none",
          border: "none",
          color: scene === total - 1 ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.6)",
          fontSize: 16,
          cursor: scene === total - 1 ? "default" : "pointer",
          padding: "2px 6px",
          transition: "color 0.2s",
        }}
      >
        →
      </button>

      {/* Scene label */}
      <div
        className="mono"
        style={{
          fontSize: 9,
          color: "rgba(255,255,255,0.3)",
          letterSpacing: "0.1em",
          marginLeft: 4,
          minWidth: 60,
        }}
      >
        {SCENE_META[scene].label} {scene + 1}/{total}
      </div>
    </div>
  );
}

function KeyHint() {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 100,
        display: "flex",
        gap: 8,
        alignItems: "center",
      }}
    >
      {[["Space / →", "Next"], ["←", "Back"], ["F", "Fullscreen"]].map(([key, label]) => (
        <div
          key={key}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            background: "rgba(10,10,15,0.7)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 4,
            padding: "3px 7px",
          }}
        >
          <span className="mono" style={{ fontSize: 9, color: "rgba(255,255,255,0.5)" }}>{key}</span>
          <span className="mono" style={{ fontSize: 9, color: "rgba(255,255,255,0.25)" }}>{label}</span>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [scene, setScene] = useState(0);
  const [webexApproved, setWebexApproved] = useState(false);
  const sceneRef = useRef(scene);
  sceneRef.current = scene;

  const advance = useCallback(() => {
    setScene((s) => Math.min(s + 1, TOTAL_SCENES - 1));
  }, []);

  const retreat = useCallback(() => {
    setScene((s) => Math.max(s - 1, 0));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "ArrowRight") { e.preventDefault(); advance(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); retreat(); }
      if (e.key === "f" || e.key === "F") {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
        else document.exitFullscreen?.();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance, retreat]);

  if (!loaded) return <LoadingScreen onComplete={() => setLoaded(true)} />;

  const meta = SCENE_META[scene];

  return (
    <div
      className="scanlines"
      style={{
        width: "100vw",
        height: "100vh",
        background: "var(--bg-base)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dot-matrix background */}
      <div
        className="dot-matrix"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}
      />

      {/* ===== SCENE 0: INTRO ===== */}
      {scene === 0 && (
        <div
          className="scene-enter"
          style={{ position: "absolute", inset: 0, zIndex: 10 }}
        >
          {/* Hero panorama */}
          <img
            src="/assets/hero-panorama.jpg"
            alt="SIU Command Center"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.55,
            }}
          />
          {/* Gradient overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, rgba(10,10,15,0.85) 0%, rgba(10,10,15,0.5) 50%, rgba(10,10,15,0.8) 100%)",
            }}
          />

          {/* Content */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              justifyContent: "center",
              padding: "0 8vw",
            }}
          >
            {/* Partner logos */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                marginBottom: 40,
                animation: "slide-up 0.6s cubic-bezier(0.23,1,0.32,1) both",
              }}
            >
              <img src="/assets/trace3-logo-ref.jpg" alt="Trace3"
                style={{ height: 28, objectFit: "contain" }} />
              <div style={{ width: 1, height: 24, background: "rgba(255,255,255,0.2)" }} />
              <img src="/assets/cisco-logo-ref.png" alt="Cisco"
                style={{ height: 22, objectFit: "contain" }} />
              <div style={{ width: 1, height: 24, background: "rgba(255,255,255,0.2)" }} />
              <img src="/assets/nvidia-logo-ref.png" alt="NVIDIA"
                style={{ height: 20, objectFit: "contain" }} />
            </div>

            {/* Title */}
            <div style={{ animation: "slide-up 0.6s 0.1s cubic-bezier(0.23,1,0.32,1) both" }}>
              <div className="mono" style={{ fontSize: 11, color: "#8b5cf6", letterSpacing: "0.2em", marginBottom: 12 }}>
                INSURANCE FRAUD INTELLIGENCE PLATFORM
              </div>
              <h1
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(2.5rem, 6vw, 5rem)",
                  color: "#fff",
                  lineHeight: 1.0,
                  letterSpacing: "-0.03em",
                  margin: 0,
                }}
              >
                Dark Patterns
              </h1>
              <h2
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 500,
                  fontSize: "clamp(1.1rem, 2.5vw, 1.8rem)",
                  color: "rgba(255,255,255,0.45)",
                  margin: "8px 0 0 0",
                  letterSpacing: "-0.01em",
                }}
              >
                Find What Rules Miss
              </h2>
            </div>

            {/* Stats row */}
            <div
              style={{
                display: "flex",
                gap: 32,
                marginTop: 40,
                animation: "slide-up 0.6s 0.25s cubic-bezier(0.23,1,0.32,1) both",
              }}
            >
              {[
                { v: "4.2M", l: "Auto Claims" },
                { v: "$80B", l: "Annual US Insurance Fraud" },
                { v: "7", l: "Rings Identified" },
                { v: "$14.7M", l: "Fraud Recovered" },
              ].map((s) => (
                <div key={s.l}>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      fontSize: "clamp(1.2rem, 2.5vw, 1.75rem)",
                      color: "#00a3ff",
                    }}
                  >
                    {s.v}
                  </div>
                  <div className="mono" style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>
                    {s.l}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={advance}
              style={{
                marginTop: 40,
                background: "rgba(139,92,246,0.15)",
                border: "1px solid rgba(139,92,246,0.5)",
                borderRadius: 6,
                padding: "10px 24px",
                color: "#fff",
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
                animation: "slide-up 0.6s 0.4s cubic-bezier(0.23,1,0.32,1) both",
                transition: "background 0.2s, border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(139,92,246,0.3)";
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(139,92,246,0.8)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(139,92,246,0.15)";
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(139,92,246,0.5)";
              }}
            >
              Begin Demo <span style={{ opacity: 0.6 }}>→</span>
            </button>
          </div>

          {/* Bottom right: context */}
          <div
            style={{
              position: "absolute",
              bottom: 80,
              right: 40,
              textAlign: "right",
              animation: "float-in-right 0.6s 0.5s cubic-bezier(0.23,1,0.32,1) both",
            }}
          >
            <div className="mono" style={{ fontSize: 9, color: "rgba(255,255,255,0.25)", lineHeight: 1.8 }}>
              Neo4j Enterprise · NVIDIA cuGraph 26.04<br />
              NVIDIA NIM · Red Hat OpenShift AI<br />
              Cisco AI Pod · Cisco Webex
            </div>
          </div>
        </div>
      )}

      {/* ===== SCENES 1–5: Graph + panels ===== */}
      {scene >= 1 && scene <= 5 && (
        <div
          className="scene-enter"
          style={{ position: "absolute", inset: 0, zIndex: 10, display: "flex", flexDirection: "column" }}
        >
          {/* Top bar */}
          <div
            style={{
              height: 44,
              background: "rgba(10,10,15,0.9)",
              borderBottom: "1px solid rgba(139,92,246,0.15)",
              display: "flex",
              alignItems: "center",
              padding: "0 16px",
              gap: 12,
              flexShrink: 0,
              zIndex: 20,
            }}
          >
            <img src="/assets/trace3-logo-ref.jpg" alt="Trace3"
              style={{ height: 18, objectFit: "contain", opacity: 0.8 }} />
            <div style={{ width: 1, height: 16, background: "rgba(255,255,255,0.1)" }} />
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: 12,
                color: "#fff",
                letterSpacing: "0.02em",
              }}
            >
              {meta.title}
            </span>
            <span className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,0.3)" }}>
              — {meta.sub}
            </span>

            {/* Right side: status indicators */}
            <div style={{ marginLeft: "auto", display: "flex", gap: 16, alignItems: "center" }}>
              {[
                { label: "Neo4j", color: "#00ff88", dot: true },
                { label: "cuGraph", color: "#76b900", dot: true },
                { label: "NIM", color: scene >= 3 ? "#00ff88" : "#475569", dot: true },
                { label: "Webex", color: scene >= 4 ? "#00b2e3" : "#475569", dot: true },
              ].map((s) => (
                <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: s.color,
                      boxShadow: `0 0 6px ${s.color}`,
                    }}
                  />
                  <span className="mono" style={{ fontSize: 9, color: "rgba(255,255,255,0.4)" }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Main content area */}
          <div style={{ flex: 1, display: "flex", overflow: "hidden", position: "relative" }}>

            {/* ===== SCENE 4: Webex full center ===== */}
            {scene === 4 && (
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 24,
                  position: "relative",
                }}
              >
                {/* Background: blurred graph */}
                <div style={{ position: "absolute", inset: 0, opacity: 0.15 }}>
                  <FraudGraph phase={3} />
                </div>
                <div style={{ position: "relative", zIndex: 10, width: "100%", display: "flex", justifyContent: "center" }}>
                  <WebexPanel active={true} onApproved={() => setWebexApproved(true)} />
                </div>
                {webexApproved && (
                  <div
                    style={{
                      position: "absolute",
                      top: 16,
                      right: 16,
                      background: "rgba(48,209,88,0.1)",
                      border: "1px solid rgba(48,209,88,0.4)",
                      borderRadius: 8,
                      padding: "8px 14px",
                      zIndex: 20,
                    }}
                  >
                    <span className="mono" style={{ fontSize: 11, color: "#30D158" }}>
                      ✓ Case FC-2024-0917 filed with State Fraud Bureau
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* ===== SCENE 5: Resolve — graph + resolution panel ===== */}
            {scene === 5 && (
              <>
                {/* Graph background */}
                <div style={{ position: "absolute", inset: 0, opacity: 0.6 }}>
                  <FraudGraph phase={5} />
                </div>
                {/* Omniverse HUD overlay */}
                <img
                  src="/assets/omniverse-hud.jpg"
                  alt="Omniverse HUD"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    opacity: 0.12,
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    zIndex: 10,
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 24,
                  }}
                >
                  <ResolutionPanel active={true} />
                </div>
              </>
            )}

            {/* ===== SCENES 1–3: Graph + sidebar ===== */}
            {scene >= 1 && scene <= 3 && (
              <>
                {/* 3D Graph — main area */}
                <div
                  style={{
                    flex: scene === 3 ? "0 0 55%" : "0 0 68%",
                    position: "relative",
                    transition: "flex 0.4s ease",
                    overflow: "hidden",
                  }}
                >
                  <FraudGraph phase={scene} />
                  {/* Right-edge hard mask — blocks any node bleed toward the panel */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      width: 80,
                      height: "100%",
                      background: "linear-gradient(to right, transparent, rgb(6,6,12))",
                      pointerEvents: "none",
                      zIndex: 5,
                    }}
                  />

                  {/* Omniverse HUD overlay (scenes 2+) */}
                  {scene >= 2 && (
                    <img
                      src="/assets/omniverse-hud.jpg"
                      alt="Omniverse HUD"
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        opacity: 0.08,
                        pointerEvents: "none",
                        mixBlendMode: "screen",
                      }}
                    />
                  )}

                  {/* Scene 2: Cluster 4 callout */}
                  {scene === 2 && (
                    <div
                      style={{
                        position: "absolute",
                        top: 16,
                        left: 16,
                        background: "rgba(10,10,15,0.85)",
                        border: "1px solid rgba(245,158,11,0.5)",
                        borderRadius: 8,
                        padding: "10px 14px",
                        animation: "float-in-left 0.4s ease both",
                      }}
                    >
                      <div className="mono" style={{ fontSize: 9, color: "#f59e0b", marginBottom: 4 }}>⚠ CLUSTER 4 — OPERATION WHIPLASH</div>
                      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 13, color: "#fff" }}>
                        47 nodes · 31 claims · $2.3M
                      </div>
                      <div className="mono" style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>
                        14-person fraud ring · 18-month scheme
                      </div>
                    </div>
                  )}

                  {/* Graph legend */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 16,
                      left: 16,
                      background: "rgba(10,10,15,0.8)",
                      border: "1px solid rgba(139,92,246,0.15)",
                      borderRadius: 6,
                      padding: "8px 12px",
                      display: "flex",
                      gap: 12,
                      flexWrap: "wrap",
                    }}
                  >
                    {[
                      { color: "#3b82f6", label: "Claimant" },
                      { color: "#f97316", label: "Attorney" },
                      { color: "#22c55e", label: "Body Shop" },
                      { color: "#ef4444", label: "Medical" },
                      { color: "#e2e8f0", label: "Phone/Addr" },
                      { color: "#a78bfa", label: "Witness" },
                    ].map((n) => (
                      <div key={n.label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: n.color }} />
                        <span className="mono" style={{ fontSize: 9, color: "rgba(255,255,255,0.5)" }}>{n.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right sidebar */}
                <div
                  style={{
                    flex: scene === 3 ? "0 0 45%" : "0 0 32%",
                    borderLeft: "1px solid rgba(139,92,246,0.15)",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                    transition: "flex 0.4s ease",
                    background: scene === 3 ? "rgb(6,6,12)" : "transparent",
                  }}
                >
                  {scene <= 2 ? (
                    <div style={{ flex: 1, padding: 12, overflow: "hidden" }}>
                      <SensorPanel phase={scene} />
                    </div>
                  ) : (
                    <AgentPanel active={scene === 3} />
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ===== SCENE 6: OUTCOME ===== */}
      {scene === 6 && (
        <div
          className="scene-enter"
          style={{ position: "absolute", inset: 0, zIndex: 10, overflow: "auto" }}
        >
          <OutcomeSlide />
        </div>
      )}

      {/* Scene navigation */}
      <SceneNav scene={scene} total={TOTAL_SCENES} onPrev={retreat} onNext={advance} />
      <KeyHint />
    </div>
  );
}
