/*
 * AgentPanel — NVIDIA NIM 4-step agentic reasoning chain
 * Terminal-style typewriter output
 * Design: Insurance/Fraud vertical, Cinematic Ops Center
 */
import { useEffect, useRef, useState } from "react";

interface AgentPanelProps {
  active: boolean;
}

interface AgentStep {
  step: number;
  title: string;
  lines: string[];
  duration: number; // ms before next step starts
}

const AGENT_STEPS: AgentStep[] = [
  {
    step: 1,
    title: "Evidence Compilation",
    lines: [
      "> Querying Neo4j: MATCH (c:Claim)-[*1..3]-(e) WHERE c.cluster_id = 4",
      "> Retrieved 31 claims, 47 entities, 256 relationships",
      "> Packaging evidence dossier: FC-2024-0917",
      "> Documents: 31 claim forms, 18 police reports, 9 repair estimates",
      "> Photos: 147 vehicle damage images indexed",
      "✓ Evidence dossier compiled — 3.2GB structured package",
    ],
    duration: 3200,
  },
  {
    step: 2,
    title: "External Verification",
    lines: [
      "> Cross-referencing DMV API: body shop license BS-9821...",
      "> License status: SUSPENDED (2022-03-14 to 2022-09-08)",
      "> 7 claims filed during suspension period — flagged",
      "> Querying state business registry: registered agent address...",
      "> MATCH: Body shop registered agent = attorney ATT-77891 office",
      "> Link Prediction confidence: 97.3% — undisclosed relationship",
      "✓ External verification complete — 3 critical discrepancies found",
    ],
    duration: 3400,
  },
  {
    step: 3,
    title: "Narrative Generation",
    lines: [
      "> Activating NIM LLM: llama-3.1-70b-instruct",
      "> Generating Fraud Investigation Summary...",
      "> Timeline: 18-month scheme, 31 staged collisions",
      "> Ring anatomy: 14 claimants, 1 attorney, 1 body shop, 3 witnesses",
      "> Estimated fraud value: $2,347,800",
      "> Recommended action: Refer to State Insurance Fraud Bureau",
      "✓ Summary generated in 87 seconds (vs. 3-4 days manual)",
    ],
    duration: 3600,
  },
  {
    step: 4,
    title: "Cisco Webex Dispatch",
    lines: [
      "> Composing Cisco Webex alert: SIU Lead + Legal Team",
      "> Attaching: fraud_summary_FC-2024-0917.pdf",
      "> Attaching: omniverse_graph_link.url",
      "> Requesting approval: [Approve Referral] to State Fraud Bureau",
      "> Message delivered — awaiting investigator response...",
      "✓ Workflow dispatched via Cisco Webex",
    ],
    duration: 2800,
  },
];

function TypewriterLine({ text, delay, onDone }: { text: string; delay: number; onDone?: () => void }) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    let i = 0;
    const t = setTimeout(() => {
      const tick = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(tick);
          onDone?.();
        }
      }, 22);
      return () => clearInterval(tick);
    }, delay);
    return () => clearTimeout(t);
  }, [text, delay]);
  return (
    <div
      className="mono"
      style={{
        fontSize: 11,
        lineHeight: 1.6,
        color: text.startsWith("✓") ? "#00ff88" : text.startsWith(">") ? "rgba(255,255,255,0.75)" : "#00a3ff",
        whiteSpace: "pre-wrap",
        wordBreak: "break-all",
      }}
    >
      {displayed}
      {displayed.length < text.length && (
        <span style={{ animation: "blink-cursor 0.8s step-end infinite", color: "#8b5cf6" }}>█</span>
      )}
    </div>
  );
}

export default function AgentPanel({ active }: AgentPanelProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    let stepIdx = 0;
    const advance = () => {
      if (stepIdx >= AGENT_STEPS.length) return;
      setCurrentStep(stepIdx);
      const s = AGENT_STEPS[stepIdx];
      stepIdx++;
      setTimeout(() => {
        setCompletedSteps((prev) => [...prev, s.step]);
        advance();
      }, s.duration + s.lines.length * 25);
    };
    const t = setTimeout(advance, 400);
    return () => clearTimeout(t);
  }, [active]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentStep, completedSteps]);

  const renderStep = (step: AgentStep, isActive: boolean, isDone: boolean) => {
    const statusColor = isDone ? "#00ff88" : isActive ? "#f59e0b" : "rgba(255,255,255,0.2)";
    const statusLabel = isDone ? "DONE" : isActive ? "RUNNING" : "PENDING";

    return (
      <div
        key={step.step}
        style={{
          marginBottom: 12,
          paddingBottom: 12,
          borderBottom: "1px solid rgba(139,92,246,0.1)",
        }}
      >
        {/* Step header */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: "50%",
              background: isDone ? "#00ff88" : isActive ? "#f59e0b" : "rgba(255,255,255,0.08)",
              border: `1px solid ${statusColor}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span className="mono" style={{ fontSize: 9, color: isDone ? "#000" : statusColor, fontWeight: 700 }}>
              {step.step}
            </span>
          </div>
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: 11,
              color: isActive || isDone ? "#fff" : "rgba(255,255,255,0.3)",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {step.title}
          </span>
          <span className="mono" style={{ fontSize: 9, color: statusColor, marginLeft: "auto" }}>
            {statusLabel}
          </span>
        </div>

        {/* Terminal output */}
        {(isActive || isDone) && (
          <div
            style={{
              background: "rgb(0,0,0)",
              border: "1px solid rgba(139,92,246,0.25)",
              borderRadius: 4,
              padding: "8px 10px",
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            {step.lines.map((line, i) => (
              <TypewriterLine
                key={i}
                text={line}
                delay={i * 320}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 14px",
          borderBottom: "1px solid rgba(139,92,246,0.2)",
          background: "rgb(6,6,12)",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: active ? "#00ff88" : "#475569",
            boxShadow: active ? "0 0 8px #00ff88" : "none",
          }}
        />
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: 11,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#8b5cf6",
          }}
        >
          NVIDIA NIM — Agentic Investigator
        </span>
        <span className="mono" style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", marginLeft: "auto" }}>
          llama-3.1-70b · OpenShift AI
        </span>
      </div>

      {/* Steps */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "12px 14px",
          background: "rgb(6,6,12)",
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(139,92,246,0.3) transparent",
        }}
      >
        {!active ? (
          <div
            className="mono"
            style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", textAlign: "center", marginTop: 40 }}
          >
            Awaiting fraud ring detection trigger...
          </div>
        ) : (
          AGENT_STEPS.map((step) =>
            renderStep(
              step,
              step.step === currentStep + 1,
              completedSteps.includes(step.step)
            )
          )
        )}
      </div>
    </div>
  );
}
