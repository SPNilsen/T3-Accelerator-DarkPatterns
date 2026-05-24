/*
 * LoadingScreen — partner logo trio + progress bar
 * Design: Cinematic Ops Center, Insurance/Fraud vertical
 * Colors: --t3-purple, --t3-blue, --nvidia-green, --cisco-blue
 */
import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Initializing graph engine...");

  const steps = [
    { pct: 15, text: "Connecting to Neo4j cluster..." },
    { pct: 30, text: "Loading 4.2M claims dataset..." },
    { pct: 48, text: "Initializing NVIDIA cuGraph engine..." },
    { pct: 62, text: "Running community detection (Louvain)..." },
    { pct: 75, text: "Computing PageRank across 847M edges..." },
    { pct: 88, text: "Activating NVIDIA NIM agent..." },
    { pct: 96, text: "Rendering Omniverse graph explorer..." },
    { pct: 100, text: "System ready." },
  ];

  useEffect(() => {
    let idx = 0;
    const tick = () => {
      if (idx >= steps.length) {
        setTimeout(onComplete, 400);
        return;
      }
      setProgress(steps[idx].pct);
      setStatusText(steps[idx].text);
      idx++;
      setTimeout(tick, idx === steps.length ? 600 : 380);
    };
    const t = setTimeout(tick, 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center dot-matrix"
      style={{ background: "var(--bg-base)", zIndex: 9999 }}
    >
      {/* Partner logo trio */}
      <div className="flex items-center gap-10 mb-16">
        {/* Trace3 */}
        <div className="flex flex-col items-center gap-2">
          <img
            src="/assets/trace3-logo-ref.jpg"
            alt="Trace3"
            style={{ height: 36, objectFit: "contain" }}
          />
        </div>
        <div style={{ width: 1, height: 40, background: "rgba(139,92,246,0.3)" }} />
        {/* Cisco */}
        <div className="flex flex-col items-center gap-2">
          <img
            src="/assets/cisco-logo-ref.png"
            alt="Cisco"
            style={{ height: 28, objectFit: "contain" }}
          />
        </div>
        <div style={{ width: 1, height: 40, background: "rgba(139,92,246,0.3)" }} />
        {/* NVIDIA */}
        <div className="flex flex-col items-center gap-2">
          <img
            src="/assets/nvidia-logo-ref.png"
            alt="NVIDIA"
            style={{ height: 28, objectFit: "contain" }}
          />
        </div>
      </div>

      {/* Title */}
      <div className="text-center mb-12">
        <div
          className="mono text-xs tracking-widest mb-3"
          style={{ color: "var(--t3-purple)" }}
        >
          TRACE3 INTELLIGENCE PLATFORM
        </div>
        <h1
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
            color: "#fff",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          Dark Patterns
        </h1>
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 500,
            fontSize: "clamp(0.9rem, 1.5vw, 1.1rem)",
            color: "rgba(255,255,255,0.5)",
            marginTop: 4,
          }}
        >
          Find What Rules Miss
        </p>
      </div>

      {/* Progress bar */}
      <div style={{ width: 360, maxWidth: "80vw" }}>
        <div
          className="mono text-xs mb-2"
          style={{ color: "rgba(139,92,246,0.8)" }}
        >
          {statusText}
        </div>
        <div
          style={{
            height: 2,
            background: "rgba(139,92,246,0.15)",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background: "linear-gradient(90deg, var(--t3-purple), var(--t3-blue))",
              transition: "width 0.35s cubic-bezier(0.23,1,0.32,1)",
              borderRadius: 2,
            }}
          />
        </div>
        <div
          className="mono text-xs mt-1 text-right"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          {progress}%
        </div>
      </div>
    </div>
  );
}
