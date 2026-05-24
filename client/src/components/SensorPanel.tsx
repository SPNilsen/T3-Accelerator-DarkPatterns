/*
 * SensorPanel — graph analytics telemetry readouts
 * Shows: claims ingested, nodes, edges, algorithm status, risk scores
 * Design: Insurance/Fraud vertical, Cinematic Ops Center
 */
import { useEffect, useRef, useState } from "react";

interface SensorPanelProps {
  phase: number;
}

function useCounter(target: number, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const tick = () => {
      start = Math.min(start + step, target);
      setVal(Math.floor(start));
      if (start < target) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target]);
  return val;
}

function MiniWaveform({ color, active }: { color: string; active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let t = 0;
    let animId: number;
    const draw = () => {
      animId = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      for (let x = 0; x < canvas.width; x++) {
        const noise = active ? (Math.random() - 0.5) * 8 : 0;
        const y = canvas.height / 2 + Math.sin((x / canvas.width) * Math.PI * 6 + t) * (active ? 6 : 2) + noise;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      t += active ? 0.15 : 0.04;
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, [active, color]);
  return <canvas ref={canvasRef} width={120} height={28} style={{ display: "block" }} />;
}

export default function SensorPanel({ phase }: SensorPanelProps) {
  const isActive = phase >= 2;
  const ringsFound = phase >= 2 ? 7 : 0;
  const fraudValue = phase >= 2 ? "$14.7M" : "$0";
  const claimsAnalyzed = useCounter(phase >= 1 ? 4200000 : 0, 1500);
  const edgesComputed = useCounter(phase >= 1 ? 847000000 : 0, 2000);

  const algorithms = [
    { name: "Community Detection (Louvain)", status: phase >= 2 ? "COMPLETE" : phase === 1 ? "RUNNING" : "IDLE", color: phase >= 2 ? "#00ff88" : phase === 1 ? "#f59e0b" : "#475569" },
    { name: "PageRank", status: phase >= 2 ? "COMPLETE" : phase === 1 ? "RUNNING" : "IDLE", color: phase >= 2 ? "#00ff88" : phase === 1 ? "#f59e0b" : "#475569" },
    { name: "Link Prediction (GraphSAGE)", status: phase >= 2 ? "COMPLETE" : "IDLE", color: phase >= 2 ? "#00ff88" : "#475569" },
    { name: "Shortest Path", status: phase >= 2 ? "COMPLETE" : "IDLE", color: phase >= 2 ? "#00ff88" : "#475569" },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        height: "100%",
        overflowY: "auto",
      }}
    >
      {/* Graph stats */}
      <div className="panel" style={{ borderRadius: 6, overflow: "hidden" }}>
        <div className="panel-header">Graph Analytics — Cisco AI Pod</div>
        <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>CLAIMS INGESTED</span>
            <span className="mono" style={{ fontSize: 13, color: "#00a3ff", fontWeight: 600 }}>
              {claimsAnalyzed.toLocaleString()}
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>EDGES COMPUTED</span>
            <span className="mono" style={{ fontSize: 13, color: "#00a3ff", fontWeight: 600 }}>
              {edgesComputed >= 1000000 ? (edgesComputed / 1000000).toFixed(0) + "M" : edgesComputed.toLocaleString()}
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>COMPUTE TIME</span>
            <span className="mono" style={{ fontSize: 13, color: "#00ff88", fontWeight: 600 }}>
              {phase >= 2 ? "3m 47s" : "—"}
            </span>
          </div>
        </div>
      </div>

      {/* Algorithm status */}
      <div className="panel" style={{ borderRadius: 6, overflow: "hidden" }}>
        <div className="panel-header">cuGraph Algorithms — 4× H100</div>
        <div style={{ padding: "8px 12px", display: "flex", flexDirection: "column", gap: 6 }}>
          {algorithms.map((alg) => (
            <div key={alg.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <span className="mono" style={{ fontSize: 9, color: "rgba(255,255,255,0.5)", flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {alg.name}
              </span>
              <span className="mono" style={{ fontSize: 9, color: alg.color, fontWeight: 600, flexShrink: 0 }}>
                {alg.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Waveforms */}
      <div className="panel" style={{ borderRadius: 6, overflow: "hidden" }}>
        <div className="panel-header">Signal Activity</div>
        <div style={{ padding: "8px 12px", display: "flex", flexDirection: "column", gap: 6 }}>
          <div>
            <div className="mono" style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", marginBottom: 2 }}>CLAIM VELOCITY</div>
            <MiniWaveform color="#00a3ff" active={phase === 1} />
          </div>
          <div>
            <div className="mono" style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", marginBottom: 2 }}>FRAUD SIGNAL</div>
            <MiniWaveform color="#ef4444" active={phase >= 2} />
          </div>
        </div>
      </div>

      {/* Detection results */}
      <div
        className="panel"
        style={{
          borderRadius: 6,
          overflow: "hidden",
          border: phase >= 2 ? "1px solid rgba(245,158,11,0.5)" : "1px solid rgba(139,92,246,0.2)",
          transition: "border-color 0.4s",
        }}
      >
        <div
          className="panel-header"
          style={{ color: phase >= 2 ? "#f59e0b" : "var(--t3-purple)" }}
        >
          Detection Results
        </div>
        <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>RINGS IDENTIFIED</span>
            <span
              className="mono"
              style={{ fontSize: 16, fontWeight: 700, color: phase >= 2 ? "#f59e0b" : "rgba(255,255,255,0.2)" }}
            >
              {ringsFound}
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>EST. FRAUD VALUE</span>
            <span
              className="mono"
              style={{ fontSize: 16, fontWeight: 700, color: phase >= 2 ? "#ef4444" : "rgba(255,255,255,0.2)" }}
            >
              {fraudValue}
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>RULES FLAGGED</span>
            <span className="mono" style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>0 rings</span>
          </div>
        </div>
      </div>
    </div>
  );
}
