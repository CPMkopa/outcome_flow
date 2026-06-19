import { useState } from "react";

const TABS = [
  { id: "strategy", label: "Strategy" },
  { id: "roadmap", label: "Roadmap" },
  { id: "metrics", label: "Metrics & Customers" },
];

// Now / Next / Later are priority and sequence, NOT calendar quarters.
const HORIZON_META = {
  now: { label: "Now", sub: "In focus", color: "#1a7a4c", bg: "#e8f5ee" },
  next: { label: "Next", sub: "Up next", color: "#b8860b", bg: "#fdf6e3" },
  later: { label: "Later", sub: "Later", color: "#6b7280", bg: "#f3f4f6" },
};

const SEGMENT_COLORS = [
  { dot: "#2563eb", bg: "#eff6ff", border: "#2563eb22", label: "blue" },
  { dot: "#dc2626", bg: "#fef2f2", border: "#dc262622", label: "red" },
  { dot: "#ca8a04", bg: "#fefce8", border: "#ca8a0422", label: "amber" },
  { dot: "#7c3aed", bg: "#f5f3ff", border: "#7c3aed22", label: "purple" },
];

const PLACEHOLDER = {
  name: "Department Name",
  lastUpdated: "Month 20__",

  // Tab 1 — Strategy
  diagnosis:
    "[The diagnosis is a clear-eyed analysis of the situation. What's broken, what doesn't exist, what's changing. A good diagnosis simplifies the overwhelming complexity of reality by identifying the critical aspects of the situation. It's not a list of problems — it's an argument about what matters most and why. Write as much or as little as the situation demands.]",
  guidingPolicy:
    "[How we respond to the diagnosis at a high level — the strategic logic that connects everything we do]",
  wontDo: [
    "Customer segment, market, or problem we're choosing not to pursue — and why",
    "Capability or approach we're deliberately not investing in — the trade-off we're making",
    "Adjacent domain we could expand into but won't — to maintain focus",
  ],

  // Tab 2 — Roadmap
  themes: [
    {
      name: "Theme 1 — what the customer can't do today",
      segment: 0,
      now: "Outcome objective in focus now",
      next: "Candidate outcome objective — next",
      later: "Candidate outcome objective — later",
    },
    {
      name: "Theme 2 — what the customer can't do today",
      segment: 1,
      now: "Outcome objective in focus now",
      next: "Candidate outcome objective — next",
      later: "Candidate outcome objective — later",
    },
    {
      name: "Theme 3 — what the customer can't do today",
      segment: 2,
      now: "Outcome objective in focus now",
      next: "Candidate outcome objective — next",
      later: "Candidate outcome objective — later",
    },
  ],
  retro: {
    moved: [
      {
        theme: "Theme name",
        from: "Next",
        to: "Now",
        why: "Brief explanation of why this moved forward",
      },
    ],
    stalled: [
      {
        theme: "Theme name",
        horizon: "Now",
        why: "Brief explanation of why this hasn't advanced",
      },
    ],
    new: [],
    removed: [],
  },

  // Tab 3 — Metrics & Customers
  segments: [
    {
      name: "Customer Segment 1",
      description: "[Who they are and what's at stake if this department fails them]",
      colorIndex: 0,
    },
    {
      name: "Customer Segment 2",
      description: "[Who they are and what's at stake if this department fails them]",
      colorIndex: 1,
    },
    {
      name: "Customer Segment 3",
      description: "[Who they are and what's at stake if this department fails them]",
      colorIndex: 2,
    },
  ],
  strategicMetrics: [
    {
      name: "Strategic Indicator 1",
      description:
        "What this measures and why it tells you the strategy is working",
      current: "—",
      trend: "—",
    },
    {
      name: "Strategic Indicator 2",
      description:
        "What this measures and why it tells you the strategy is working",
      current: "—",
      trend: "—",
    },
    {
      name: "Strategic Indicator 3",
      description:
        "What this measures and why it tells you the strategy is working",
      current: "—",
      trend: "—",
    },
    {
      name: "Strategic Indicator 4",
      description:
        "What this measures and why it tells you the strategy is working",
      current: "—",
      trend: "—",
    },
  ],
};

/* ─── Shared Components ─── */

function Badge({ children, color, bg }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "2px 10px",
        borderRadius: "4px",
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.05em",
        textTransform: "uppercase",
        color,
        backgroundColor: bg,
        border: `1px solid ${color}20`,
      }}
    >
      {children}
    </span>
  );
}

function SectionLabel({ children }) {
  return (
    <div
      style={{
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "#9ca3af",
        marginBottom: "10px",
      }}
    >
      {children}
    </div>
  );
}

function SegmentDot({ colorIndex }) {
  const c = SEGMENT_COLORS[colorIndex] || SEGMENT_COLORS[0];
  return (
    <span
      style={{
        display: "inline-block",
        width: "8px",
        height: "8px",
        borderRadius: "50%",
        backgroundColor: c.dot,
        flexShrink: 0,
      }}
    />
  );
}

function TemplateNote({ children }) {
  return (
    <div
      style={{
        fontSize: "11px",
        color: "#a78bfa",
        lineHeight: 1.5,
        padding: "8px 12px",
        borderRadius: "4px",
        backgroundColor: "#f5f3ff",
        border: "1px dashed #c4b5fd",
        marginTop: "8px",
      }}
    >
      {children}
    </div>
  );
}

/* ─── Tab 1: Strategy ─── */

function StrategyTab({ dept }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      {/* Diagnosis */}
      <div>
        <SectionLabel>Problem Diagnosis</SectionLabel>
        <div
          style={{
            fontSize: "13px",
            color: "#374151",
            lineHeight: 1.7,
            padding: "14px 16px",
            borderRadius: "6px",
            backgroundColor: "#fafaf9",
            border: "1px solid #e8e8e6",
            whiteSpace: "pre-wrap",
          }}
        >
          {dept.diagnosis}
        </div>
        <TemplateNote>
          A good diagnosis simplifies the overwhelming complexity of
          reality by identifying the critical aspects of the situation. This
          isn't a list of problems — it's a coherent argument about what
          matters most. Write as much or as little as the situation demands.
          The distinct problems within the diagnosis decompose into themes on
          the Roadmap tab.
        </TemplateNote>
      </div>

      {/* Guiding Policy */}
      <div>
        <SectionLabel>Guiding Policy</SectionLabel>
        <div
          style={{
            fontSize: "14px",
            color: "#374151",
            lineHeight: 1.6,
            borderLeft: "3px solid #1a7a4c",
            paddingLeft: "14px",
            padding: "12px 14px",
            backgroundColor: "#fafaf9",
            borderRadius: "0 6px 6px 0",
          }}
        >
          {dept.guidingPolicy}
        </div>
        <TemplateNote>
          One coherent argument for how you respond to the diagnosis. Keep
          paragraphs to 2–3 sentences. Use bullets where they improve
          scanning. Readability over format purity — the logic should be
          singular, the presentation doesn't have to be.
        </TemplateNote>
      </div>

      {/* What We Choose Not To Do */}
      <div>
        <SectionLabel>What We Choose Not To Do</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {dept.wontDo.map((w, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: "10px",
                alignItems: "flex-start",
                padding: "12px 14px",
                borderRadius: "6px",
                backgroundColor: "#fef2f2",
                border: "1px solid #fecaca",
              }}
            >
              <span
                style={{
                  fontSize: "14px",
                  color: "#dc2626",
                  flexShrink: 0,
                  marginTop: "0px",
                  fontWeight: 700,
                }}
              >
                ×
              </span>
              <span
                style={{
                  fontSize: "13px",
                  color: "#7f1d1d",
                  lineHeight: 1.5,
                }}
              >
                {w}
              </span>
            </div>
          ))}
        </div>
        <TemplateNote>
          Explicit scope boundaries and trade-offs. Customers you won't target,
          problems you won't solve, capabilities you're deliberately not
          building. Makes the strategy sharper by showing what you're saying no
          to.
        </TemplateNote>
      </div>
    </div>
  );
}

/* ─── Tab 2: Roadmap ─── */

function ThemeRow({ theme, index }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "230px 1fr 1fr 1fr",
        gap: "1px",
        backgroundColor: "#e5e5e3",
      }}
    >
      <div
        style={{
          padding: "14px 16px",
          backgroundColor: "#fafaf9",
          display: "flex",
          alignItems: "flex-start",
          gap: "8px",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            backgroundColor: "#1a1a1a",
            color: "#fff",
            fontSize: "10px",
            fontWeight: 700,
            flexShrink: 0,
            marginTop: "1px",
          }}
        >
          {index + 1}
        </span>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <span
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: "#1a1a1a",
              lineHeight: 1.4,
            }}
          >
            {theme.name}
          </span>
          {theme.segment !== undefined && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <SegmentDot colorIndex={theme.segment} />
              <span style={{ fontSize: "10px", color: "#9ca3af" }}>
                Segment {theme.segment + 1}
              </span>
            </div>
          )}
        </div>
      </div>

      {["now", "next", "later"].map((horizon) => {
        const meta = HORIZON_META[horizon];
        return (
          <div
            key={horizon}
            style={{
              padding: "14px 16px",
              backgroundColor: "#fff",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            <Badge color={meta.color} bg={meta.bg}>
              {meta.label}
            </Badge>
            <div
              style={{ fontSize: "13px", color: "#374151", lineHeight: 1.5 }}
            >
              {theme[horizon]}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function RetroSection({ retro }) {
  const hasContent =
    retro.moved.length > 0 ||
    retro.stalled.length > 0 ||
    retro.new.length > 0 ||
    retro.removed.length > 0;
  if (!hasContent) return null;

  return (
    <div style={{ marginTop: "28px" }}>
      <SectionLabel>Movement</SectionLabel>
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {retro.moved.map((item, i) => (
          <div
            key={`m-${i}`}
            style={{
              padding: "10px 14px",
              borderRadius: "6px",
              backgroundColor: "#e8f5ee",
              border: "1px solid #1a7a4c22",
              fontSize: "13px",
              color: "#1a7a4c",
              lineHeight: 1.5,
            }}
          >
            <strong>{item.theme}</strong> moved {item.from} → {item.to}
            {item.why && (
              <span style={{ color: "#4b7a5c" }}> — {item.why}</span>
            )}
          </div>
        ))}
        {retro.stalled.map((item, i) => (
          <div
            key={`s-${i}`}
            style={{
              padding: "10px 14px",
              borderRadius: "6px",
              backgroundColor: "#fef3cd",
              border: "1px solid #b8860b22",
              fontSize: "13px",
              color: "#92400e",
              lineHeight: 1.5,
            }}
          >
            <strong>{item.theme}</strong> — still in {item.horizon}.{" "}
            {item.why}
          </div>
        ))}
      </div>
    </div>
  );
}

function RoadmapTab({ dept }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Themes Grid */}
      <div>
        <SectionLabel>Themes & Horizons</SectionLabel>

        {/* Column headers */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "230px 1fr 1fr 1fr",
            gap: "1px",
            marginBottom: "1px",
          }}
        >
          <div style={{ padding: "8px 16px" }}>
            <span
              style={{ fontSize: "10px", fontWeight: 600, color: "#9ca3af" }}
            >
              Theme
            </span>
          </div>
          {Object.values(HORIZON_META).map((h) => (
            <div key={h.label} style={{ padding: "8px 16px" }}>
              <span
                style={{ fontSize: "10px", fontWeight: 600, color: h.color }}
              >
                {h.label}
              </span>
              <span
                style={{
                  fontSize: "10px",
                  color: "#9ca3af",
                  marginLeft: "6px",
                }}
              >
                {h.sub}
              </span>
            </div>
          ))}
        </div>

        {/* Rows */}
        <div
          style={{
            borderRadius: "8px",
            overflow: "hidden",
            border: "1px solid #e5e5e3",
          }}
        >
          {dept.themes.map((theme, i) => (
            <ThemeRow key={i} theme={theme} index={i} />
          ))}
        </div>

        <TemplateNote>
          Each theme is a problem from the diagnosis, framed as what the
          customer can't do today. The inverse framing makes urgency obvious.
          The colour dot links to a customer segment on the Metrics &
          Customers tab. Now / Next / Later are priority and sequence, not
          quarters — "Now" is the outcome objective in focus; "Next" and
          "Later" are candidates.
        </TemplateNote>
      </div>

      {/* Movement */}
      <RetroSection retro={dept.retro} />
    </div>
  );
}

/* ─── Tab 3: Metrics & Customers ─── */

function MetricsTab({ dept }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      {/* Customer Segments */}
      <div>
        <SectionLabel>Customer Segments</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {dept.segments.map((seg, i) => {
            const c = SEGMENT_COLORS[seg.colorIndex] || SEGMENT_COLORS[0];
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  padding: "12px 14px",
                  borderRadius: "6px",
                  backgroundColor: c.bg,
                  border: `1px solid ${c.border}`,
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    backgroundColor: c.dot,
                    flexShrink: 0,
                    marginTop: "4px",
                  }}
                />
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#1a1a1a",
                      marginBottom: "2px",
                    }}
                  >
                    {seg.name}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#6b7280",
                      lineHeight: 1.4,
                    }}
                  >
                    {seg.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <TemplateNote>
          No formulas or fill-in-the-blank. Just say who they are and what's
          at stake if this department fails them — in plain language. The
          colour dot links each segment to themes on the Roadmap tab.
        </TemplateNote>
      </div>

      {/* Strategic Metrics */}
      <div>
        <SectionLabel>Strategic Indicators</SectionLabel>
        <div
          style={{
            borderRadius: "8px",
            overflow: "hidden",
            border: "1px solid #e5e5e3",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 2fr 100px 80px",
              gap: "1px",
              backgroundColor: "#e5e5e3",
            }}
          >
            {["Indicator", "Why it matters", "Current", "Trend"].map((h) => (
              <div
                key={h}
                style={{
                  padding: "8px 14px",
                  backgroundColor: "#fafaf9",
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  color: "#9ca3af",
                }}
              >
                {h}
              </div>
            ))}
          </div>

          {/* Rows */}
          {dept.strategicMetrics.map((m, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 2fr 100px 80px",
                gap: "1px",
                backgroundColor: "#e5e5e3",
              }}
            >
              <div
                style={{
                  padding: "12px 14px",
                  backgroundColor: "#fff",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#1a1a1a",
                  lineHeight: 1.4,
                }}
              >
                {m.name}
              </div>
              <div
                style={{
                  padding: "12px 14px",
                  backgroundColor: "#fff",
                  fontSize: "12px",
                  color: "#6b7280",
                  lineHeight: 1.5,
                }}
              >
                {m.description}
              </div>
              <div
                style={{
                  padding: "12px 14px",
                  backgroundColor: "#fff",
                  fontSize: "13px",
                  color: "#374151",
                  fontWeight: 600,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {m.current}
              </div>
              <div
                style={{
                  padding: "12px 14px",
                  backgroundColor: "#fff",
                  fontSize: "13px",
                  color: "#374151",
                }}
              >
                {m.trend}
              </div>
            </div>
          ))}
        </div>
        <TemplateNote>
          4–5 indicators that persist over time. These tell you whether the
          strategy as a whole is resolving the diagnosis — not whether an
          individual outcome objective was delivered. Objective completion is
          the owner's call, recorded when the O- issue closes. These are the
          measures that matter regardless of which specific objective is in
          focus right now.
        </TemplateNote>
      </div>
    </div>
  );
}

/* ─── Main Layout ─── */

export default function DepartmentRoadmapTemplate() {
  const [activeTab, setActiveTab] = useState("strategy");
  const dept = PLACEHOLDER;

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        padding: "32px 24px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
      }}
    >
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "8px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "4px",
            }}
          >
            <div
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#9ca3af",
              }}
            >
              M-KOPA · Department Strategy & Roadmap
            </div>
            <div style={{ fontSize: "11px", color: "#9ca3af" }}>
              Updated {dept.lastUpdated}
            </div>
          </div>
          <h1
            style={{
              fontSize: "26px",
              fontWeight: 800,
              color: "#1a1a1a",
              margin: "0 0 4px 0",
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
            }}
          >
            {dept.name}
          </h1>
        </div>

        {/* Disclaimer */}
        <div
          style={{
            fontSize: "11px",
            color: "#9ca3af",
            lineHeight: 1.5,
            fontStyle: "italic",
            maxWidth: "720px",
            marginBottom: "20px",
          }}
        >
          This strategy and roadmap is a statement of intent, not a
          commitment. The diagnosis, priorities, themes, and timelines may
          all change as we learn more. It reflects our current best thinking
          about where we're heading and why.
        </div>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            gap: "0px",
            borderBottom: "1px solid #e5e5e3",
            marginBottom: "24px",
          }}
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: "10px 20px",
                  fontSize: "13px",
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? "#1a1a1a" : "#9ca3af",
                  backgroundColor: "transparent",
                  border: "none",
                  borderBottom: isActive
                    ? "2px solid #1a1a1a"
                    : "2px solid transparent",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                  marginBottom: "-1px",
                  fontFamily: "inherit",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === "strategy" && <StrategyTab dept={dept} />}
        {activeTab === "roadmap" && <RoadmapTab dept={dept} />}
        {activeTab === "metrics" && <MetricsTab dept={dept} />}
      </div>
    </div>
  );
}
