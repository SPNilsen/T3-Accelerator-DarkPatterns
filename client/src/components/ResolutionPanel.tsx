/*
 * ResolutionPanel — "What Else?" moment
 * Shows all 7 fraud rings, $14.7M total, 4-minute runtime
 * Design: Insurance/Fraud vertical, Cinematic Ops Center
 */
import { useEffect, useState } from "react";

const RINGS = [
  { id: 1, name: "Operation Whiplash",   nodes: 47, claims: 31, value: "$2.3M", status: "REFERRED" },
  { id: 2, name: "Ring Alpha-7",          nodes: 38, claims: 24, value: "$1.9M", status: "REFERRED" },
  { id: 3, name: "Ring Bravo-12",         nodes: 32, claims: 19, value: "$1.7M", status: "REFERRED" },
  { id: 4, name: "Ring Charlie-3",        nodes: 29, claims: 17, value: "$1.5M", status: "REFERRED" },
  { id: 5, name: "Ring Delta-9",          nodes: 25, claims: 14, value: "$1.4M", status: "REFERRED" },
  { id: 6, name: "Ring Echo-5",           nodes: 22, claims: 12, value: "$1.1M", status: "REFERRED" },
  { id: 7, name: "Ring Foxtrot-2",        nodes: 19, claims: 11, value: "$0.8M", status: "REFERRED" },
];

function useCountUp(target: number, duration = 2000, active = true) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const tick = () => {
      start = Math.min(start + step, target);
      setVal(parseFloat(start.toFixed(1)));
      if (start < target) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target]);
  return val;
}

export default function ResolutionPanel({ active }: { active: boolean }) {
  const [visibleRings, setVisibleRings] = useState<number[]>([]);
  const totalValue = useCountUp(14.7, 2200, active);
  const runtime = useCountUp(4, 2000, active);

  useEffect(() => {
    if (!active) return;
    RINGS.forEach((_, i) => {
      setTimeout(() => {
        setVisibleRings((prev) => [...prev, i]);
      }, i * 180 + 300);
    });
  }, [active]);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 700,
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      {/* Hero metric */}
      <div style={{ textAlign: "center", marginBottom: 8 }}>
        <div
          className="mono"
          style={{ fontSize: 11, color: "#8b5cf6", letterSpacing: "0.15em", marginBottom: 8 }}
        >
          TOTAL FRAUD EXPOSURE IDENTIFIED
        </div>
        <div
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(3rem, 8vw, 5rem)",
            color: "#ef4444",
            lineHeight: 1,
            textShadow: "0 0 40px rgba(239,68,68,0.4)",
            letterSpacing: "-0.03em",
          }}
        >
          ${totalValue.toFixed(1)}M
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 12 }}>
          <div style={{ textAlign: "center" }}>
            <div className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>RINGS IDENTIFIED</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 24, color: "#f59e0b" }}>7</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>TOTAL CLAIMS</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 24, color: "#00a3ff" }}>128</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>ANALYSIS TIME</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 24, color: "#00ff88" }}>
              {runtime.toFixed(0)}m
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>RULES FLAGGED</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 24, color: "rgba(255,255,255,0.25)" }}>0</div>
          </div>
        </div>
      </div>

      {/* Ring table */}
      <div className="panel" style={{ borderRadius: 8, overflow: "hidden" }}>
        <div className="panel-header" style={{ display: "flex", justifyContent: "space-between" }}>
          <span>Identified Fraud Rings — All 7 Clusters</span>
          <span className="mono" style={{ color: "#00ff88", fontSize: 9 }}>NVIDIA cuGraph · Louvain Community Detection</span>
        </div>
        <div style={{ padding: "0 4px" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(139,92,246,0.15)" }}>
                {["Ring", "Name", "Nodes", "Claims", "Est. Value", "Status"].map((h) => (
                  <th
                    key={h}
                    className="mono"
                    style={{
                      padding: "6px 10px",
                      textAlign: "left",
                      fontSize: 9,
                      color: "rgba(255,255,255,0.3)",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RINGS.map((ring, i) => (
                <tr
                  key={ring.id}
                  style={{
                    borderBottom: "1px solid rgba(255,255,255,0.04)",
                    opacity: visibleRings.includes(i) ? 1 : 0,
                    transform: visibleRings.includes(i) ? "translateX(0)" : "translateX(-12px)",
                    transition: "opacity 0.3s ease, transform 0.3s ease",
                    background: ring.id === 1 ? "rgba(139,92,246,0.06)" : "transparent",
                  }}
                >
                  <td className="mono" style={{ padding: "7px 10px", fontSize: 11, color: "#8b5cf6" }}>
                    #{ring.id}
                  </td>
                  <td style={{ padding: "7px 10px", fontSize: 12, color: "#fff", fontFamily: "'Space Grotesk', sans-serif" }}>
                    {ring.name}
                    {ring.id === 1 && (
                      <span className="mono" style={{ fontSize: 9, color: "#8b5cf6", marginLeft: 6 }}>HERO</span>
                    )}
                  </td>
                  <td className="mono" style={{ padding: "7px 10px", fontSize: 11, color: "rgba(255,255,255,0.6)" }}>
                    {ring.nodes}
                  </td>
                  <td className="mono" style={{ padding: "7px 10px", fontSize: 11, color: "rgba(255,255,255,0.6)" }}>
                    {ring.claims}
                  </td>
                  <td className="mono" style={{ padding: "7px 10px", fontSize: 11, color: "#ef4444", fontWeight: 600 }}>
                    {ring.value}
                  </td>
                  <td style={{ padding: "7px 10px" }}>
                    <span
                      className="mono"
                      style={{
                        fontSize: 9,
                        color: "#000",
                        background: "#00ff88",
                        padding: "2px 6px",
                        borderRadius: 3,
                        fontWeight: 700,
                      }}
                    >
                      {ring.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Comparison callout */}
      <div
        style={{
          display: "flex",
          gap: 12,
          padding: "12px 16px",
          background: "rgba(0,255,136,0.05)",
          border: "1px solid rgba(0,255,136,0.2)",
          borderRadius: 8,
        }}
      >
        <span style={{ fontSize: 20 }}>⚡</span>
        <div>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 13, color: "#00ff88" }}>
            Rules-based system: 0 rings flagged as connected
          </div>
          <div className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>
            Same 36-month dataset · Same 4.2M claims · CPU analysis: 6–8 hours · GPU analysis on Cisco AI Pod: 3m 47s
          </div>
        </div>
      </div>
    </div>
  );
}
