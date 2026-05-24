/*
 * OutcomeSlide — Scene 6: Trace3 hero logo + $14.7M metric + 3-column vendor grid
 * Styling matches reference: rgba(0,8,18,0.88) card bg, 3px top border, brand box-shadow glow,
 * 5px bullet dots with glow, logo mix-blend-mode screen, brightness(1.2) on Trace3 logo
 * Design: Insurance/Fraud vertical, Cinematic Ops Center
 */

const NVIDIA_COMPONENTS = ["cuGraph 26.04 (RAPIDS)", "NIM Agentic AI", "AI Blueprint: Fraud"];
const CISCO_COMPONENTS  = ["AI Pod · 4× H100 HGX", "Nexus 9000 (400G RoCEv2)", "Cisco Webex"];
const REDHAT_COMPONENTS = ["OpenShift AI", "RHEL 9 (AI workloads)", "OpenShift Pipelines"];

const SUPPORTING_STATS = [
  { label: "Claims Analyzed",   value: "4.2M",   sub: "",            color: "#00a3ff" },
  { label: "Detection",         value: "< 4 min", sub: "GPU graph",  color: "#8b5cf6" },
  { label: "Rings Detected",    value: "7 / 0",  sub: "AI vs Rules", color: "#f59e0b" },
  { label: "Downtime",          value: "0 min",  sub: "Impact",      color: "#00ff88" },
];

interface VendorCardProps {
  logo: string;
  alt: string;
  logoH: number;
  accentColor: string;
  components: string[];
  mixBlend?: boolean;
}

function VendorCard({ logo, alt, logoH, accentColor, components, mixBlend }: VendorCardProps) {
  return (
    <div
      style={{
        background: "rgba(0,8,18,0.88)",
        borderWidth: "3px 1px 1px",
        borderStyle: "solid",
        borderColor: `${accentColor} ${accentColor}59 ${accentColor}59`,
        boxShadow: `${accentColor}26 0px 0px 40px`,
        padding: "20px 16px 16px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      {/* Logo */}
      <img
        src={logo}
        alt={alt}
        style={{
          height: logoH,
          width: "auto",
          objectFit: "contain",
          ...(mixBlend ? { mixBlendMode: "screen" as const } : {}),
          filter: `drop-shadow(${accentColor}b3 0px 0px 10px)`,
        }}
      />
      {/* Divider */}
      <div style={{ width: "100%", height: 1, background: `${accentColor}40` }} />
      {/* Component list */}
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
        {components.map((c) => (
          <div
            key={c}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              color: "rgba(255,255,255,0.75)",
            }}
          >
            <div
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: accentColor,
                boxShadow: `${accentColor} 0px 0px 6px`,
                flexShrink: 0,
              }}
            />
            {c}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OutcomeSlide() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 40px",
        gap: 24,
        position: "relative",
        overflow: "hidden",
        background: "rgb(10,12,16)",
      }}
    >
      {/* Background image — faint hero panorama */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url(/assets/hero-panorama.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.12,
          pointerEvents: "none",
        }}
      />
      {/* Gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(10,12,16,0.7)",
          pointerEvents: "none",
        }}
      />

      {/* Trace3 logo — reference site dark JPG with blue glow */}
      <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <img
          src="/assets/trace3-logo-ref.jpg"
          alt="Trace3"
          style={{
            height: 120,
            width: "auto",
            objectFit: "contain",
            display: "block",
            margin: "0 auto",
            filter: "brightness(1.2) drop-shadow(rgba(0,163,255,0.7) 0px 0px 18px) drop-shadow(rgba(0,163,255,0.35) 0px 0px 40px)",
          }}
        />
        <div
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 400,
            fontSize: 11,
            letterSpacing: "0.18em",
            color: "rgba(255,255,255,0.4)",
            marginTop: 6,
            textTransform: "uppercase",
          }}
        >
          DATA · AI · INFRASTRUCTURE · EXPERIENCE
        </div>
      </div>

      {/* Primary metric */}
      <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <div
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(3rem, 8vw, 6rem)",
            lineHeight: 1,
            color: "#00a3ff",
            textShadow: "rgba(0,163,255,0.5) 0px 0px 40px",
          }}
        >
          $14.7M
        </div>
        <div
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 500,
            fontSize: "clamp(0.85rem, 1.4vw, 1rem)",
            color: "rgba(255,255,255,0.55)",
            marginTop: 4,
          }}
        >
          Fraud Exposure Identified
        </div>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            letterSpacing: "0.12em",
            color: "rgba(255,255,255,0.3)",
            marginTop: 3,
            textTransform: "uppercase",
          }}
        >
          7 ORGANIZED FRAUD RINGS · INVISIBLE TO RULES-BASED SYSTEMS
        </div>
      </div>

      {/* 4 supporting stats */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          gap: 32,
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {SUPPORTING_STATS.map((s) => (
          <div key={s.label} style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)",
                color: s.color,
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 9,
                color: s.color,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginTop: 2,
              }}
            >
              {s.label}
            </div>
            {s.sub && (
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 8,
                  color: "rgba(255,255,255,0.25)",
                }}
              >
                {s.sub}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 3-column vendor grid */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 16,
          width: "100%",
          maxWidth: 720,
        }}
      >
        <VendorCard
          logo="/assets/nvidia-logo-ref.png"
          alt="NVIDIA"
          logoH={36}
          accentColor="#76b900"
          components={NVIDIA_COMPONENTS}
          mixBlend
        />
        <VendorCard
          logo="/assets/cisco-logo-ref.png"
          alt="Cisco"
          logoH={36}
          accentColor="#00a3ff"
          components={CISCO_COMPONENTS}
        />
        <VendorCard
          logo="/assets/redhat-logo-ref.png"
          alt="Red Hat"
          logoH={28}
          accentColor="#ee0000"
          components={REDHAT_COMPONENTS}
        />
      </div>

      {/* Footer */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9,
          color: "rgba(255,255,255,0.18)",
          textAlign: "center",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        TRACE3 · CISCO · NVIDIA · RED HAT — INTELLIGENCE PLATFORM FOR INSURANCE FRAUD DETECTION
      </div>
    </div>
  );
}
