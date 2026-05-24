/*
 * WebexPanel — Cisco Webex pixel-perfect UI
 * Skill rules: bg #1C1C1E, header #2C2C2E, Webex blue #00B2E3
 * Bot avatar: #5856D6, approve button: #30D158
 * Font: system-ui, macOS traffic light dots
 */
import { useEffect, useRef, useState } from "react";

interface WebexPanelProps {
  active: boolean;
  onApproved: () => void;
}

const BOT_MESSAGE = `🚨 FRAUD RING DETECTED — Immediate Action Required

Case ID: FC-2024-0917 | Operation Whiplash
Cluster: 4 of 7 identified rings

SUMMARY
• 14-person organized fraud ring
• 31 staged auto collision claims
• 18-month scheme across 6 counties
• Estimated fraud value: $2,347,800

KEY FINDINGS
• Body shop BS-9821: 22 of 31 claims — highest PageRank influence score
• License suspended 6 months during active claim period
• Attorney ATT-77891: filed for 11 of 14 claimants
• Registered agent address matches body shop — undisclosed relationship
• 3 witnesses cycling across 8 unrelated accidents

RECOMMENDED ACTION
Refer to State Insurance Fraud Bureau (SIFB)
Evidence package: 31 claims, 147 photos, DMV records

[View Live Graph in Omniverse →]`;

function TypewriterText({ text, active, onProgress }: { text: string; active: boolean; onProgress?: (len: number) => void }) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    if (!active) return;
    let i = 0;
    const tick = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      onProgress?.(i);
      if (i >= text.length) clearInterval(tick);
    }, 18);
    return () => clearInterval(tick);
  }, [active]);
  return (
    <span style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
      {displayed}
      {active && displayed.length < text.length && (
        <span style={{ animation: "blink-cursor 0.8s step-end infinite", color: "#00B2E3" }}>|</span>
      )}
    </span>
  );
}

export default function WebexPanel({ active, onApproved }: WebexPanelProps) {
  const [approved, setApproved] = useState(false);
  const [showApproveBtn, setShowApproveBtn] = useState(false);
  const [displayedLength, setDisplayedLength] = useState(0);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => setShowApproveBtn(true), BOT_MESSAGE.length * 18 + 800);
    return () => clearTimeout(t);
  }, [active]);

  // Auto-scroll to bottom whenever content grows
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [displayedLength, showApproveBtn, approved]);

  const handleApprove = () => {
    setApproved(true);
    setTimeout(onApproved, 1200);
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 560,
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: "0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)",
        fontFamily: "-apple-system, 'SF Pro Display', system-ui, sans-serif",
      }}
    >
      {/* macOS window chrome */}
      <div
        style={{
          background: "#2C2C2E",
          padding: "10px 14px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        {/* Traffic light dots */}
        <div style={{ display: "flex", gap: 6 }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FF5F57" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FEBC2E" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28C840" }} />
        </div>
        {/* Webex logo text */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", gap: 6 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill="#00B2E3" />
            <path d="M8 9l4 6 4-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ color: "#00B2E3", fontWeight: 600, fontSize: 13, letterSpacing: "0.01em" }}>
            Cisco Webex — SIU Operations
          </span>
        </div>
      </div>

      {/* Channel header */}
      <div
        style={{
          background: "#1C1C1E",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: "#1C3A5E",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
          }}
        >
          🔍
        </div>
        <div>
          <div style={{ color: "#fff", fontWeight: 600, fontSize: 13 }}>SIU Fraud Alerts</div>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>Special Investigations Unit · 12 members</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 18 }}>📞</span>
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 18 }}>⋯</span>
        </div>
      </div>

      {/* Message area */}
      <div
        ref={messagesRef}
        style={{
          background: "#1C1C1E",
          padding: "16px",
          minHeight: 320,
          maxHeight: 420,
          overflowY: "auto",
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(255,255,255,0.1) transparent",
        }}
      >
        {active && (
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            {/* Bot avatar */}
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: "#5856D6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                fontSize: 16,
              }}
            >
              🤖
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 13 }}>Trace3 AI Investigator</span>
                <span style={{ color: "#5856D6", fontSize: 10, fontWeight: 600 }}>BOT</span>
                <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, marginLeft: "auto" }}>
                  {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
              <div
                style={{
                  background: "#2C2C2E",
                  borderRadius: "4px 12px 12px 12px",
                  padding: "12px 14px",
                  fontSize: 12.5,
                  lineHeight: 1.6,
                  color: "rgba(255,255,255,0.85)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <TypewriterText text={BOT_MESSAGE} active={active} onProgress={setDisplayedLength} />
              </div>

              {/* Approve button */}
              {showApproveBtn && !approved && (
                <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                  <button
                    onClick={handleApprove}
                    style={{
                      background: "#30D158",
                      color: "#000",
                      border: "none",
                      borderRadius: 8,
                      padding: "8px 20px",
                      fontWeight: 700,
                      fontSize: 13,
                      cursor: "pointer",
                      animation: "node-pulse 1.5s ease-in-out infinite",
                      boxShadow: "0 0 16px rgba(48,209,88,0.5)",
                    }}
                  >
                    ✓ Approve Referral
                  </button>
                  <button
                    style={{
                      background: "transparent",
                      color: "rgba(255,255,255,0.4)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      borderRadius: 8,
                      padding: "8px 16px",
                      fontSize: 13,
                      cursor: "pointer",
                    }}
                  >
                    Request Info
                  </button>
                </div>
              )}

              {/* Approved confirmation */}
              {approved && (
                <div
                  style={{
                    marginTop: 10,
                    padding: "10px 14px",
                    background: "rgba(48,209,88,0.1)",
                    border: "1px solid rgba(48,209,88,0.3)",
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <span style={{ fontSize: 16 }}>✅</span>
                  <div>
                    <div style={{ color: "#30D158", fontWeight: 600, fontSize: 12 }}>Referral Approved</div>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>
                      Case FC-2024-0917 filed with State Insurance Fraud Bureau
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {!active && (
          <div style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, textAlign: "center", marginTop: 60 }}>
            Awaiting AI agent dispatch...
          </div>
        )}
      </div>

      {/* Input bar */}
      <div
        style={{
          background: "#2C2C2E",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "10px 14px",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            flex: 1,
            background: "#3A3A3C",
            borderRadius: 20,
            padding: "7px 14px",
            fontSize: 13,
            color: "rgba(255,255,255,0.25)",
          }}
        >
          Message SIU Operations...
        </div>
        <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 18 }}>📎</span>
        <span style={{ color: "#00B2E3", fontSize: 18 }}>➤</span>
      </div>
    </div>
  );
}
