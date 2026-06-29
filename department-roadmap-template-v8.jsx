import { useState } from "react";

const TABS = [
  { id: "strategy", label: "Strategy" },
  { id: "roadmap", label: "Roadmap" },
  { id: "serve", label: "Who We Serve" },
  { id: "indicators", label: "Strategic Indicators" },
];

// Now / Next / Later are priority and sequence, NOT calendar quarters.
const HORIZON_META = {
  now: { label: "Now", sub: "In focus", color: "#1a7a4c", bg: "#e8f5ee" },
  next: { label: "Next", sub: "Up next", color: "#b8860b", bg: "#fdf6e3" },
  later: { label: "Later", sub: "Later", color: "#6b7280", bg: "#f3f4f6" },
};

// One colour per customer segment. Each theme on the Roadmap tab tags to a
// segment by index, which must match the segment's colorIndex on the
// Who We Serve tab. Up to four segments.
const SEGMENT_COLORS = [
  { dot: "#2563eb", bg: "#eff6ff", border: "#2563eb22", label: "blue" },
  { dot: "#7c3aed", bg: "#f5f3ff", border: "#7c3aed22", label: "purple" },
  { dot: "#ca8a04", bg: "#fefce8", border: "#ca8a0422", label: "amber" },
  { dot: "#dc2626", bg: "#fef2f2", border: "#dc262622", label: "red" },
];

// IMPORTANT — none of the counts in this placeholder are prescriptive.
// Diagnosis paragraphs, guiding-policy facets, "won't do" boundaries, themes,
// segments, and indicators are all arrays: use exactly as many or as few as the
// real situation calls for. The entries below are illustrative examples of the
// shape, not a required number of each.
const PLACEHOLDER = {
  name: "Department Name",
  lastUpdated: "Month 20__",

  // ─── Tab 1 — Strategy ───
  // Diagnosis is an array of paragraphs — add as many or as few as the
  // situation demands. The three below are illustrative, NOT a required count.
  // A clear-eyed analysis of the situation — what's broken, what doesn't
  // exist, what's changing. Not a list of problems: a coherent argument about
  // what matters most. The distinct problems within it decompose into the
  // themes on the Roadmap tab.
  diagnosis: [
    "[Diagnosis paragraph — open with the core of the situation. What is the single most important thing to understand about where this department is today? Add as many paragraphs as the diagnosis needs; there is no fixed number.]",
    "[Diagnosis paragraph — the next critical aspect. What's broken, missing, or changing, and why it matters now.]",
    "[Diagnosis paragraph — keep going for as long, or stop as short, as the situation demands. Each distinct problem here should map to a theme on the Roadmap tab.]",
  ],

  // Guiding policy: one coherent argument for how you respond to the diagnosis.
  // intro paragraphs set out the overall logic; the numbered facets show how
  // that logic resolves each line of the diagnosis; close is the pay-off.
  // intro and facets are both arrays — use as many or as few of each as you
  // need. The counts below are illustrative, NOT prescriptive.
  guidingPolicy: {
    intro: [
      "[Guiding policy opening — the single coherent argument that connects everything this department does. The strategic logic, stated plainly.]",
      "[Optional further paragraph(s) — the discipline or principle that makes the policy hold. Add as many as you need, or cut down to one.]",
      "[Optional lead-in to the facets, e.g. “That principle resolves the diagnosis along the following lines.”]",
    ],
    facets: [
      {
        title: "Facet title.",
        body: "[How the guiding policy applies to one part of the diagnosis — the coherent action it implies. Add a facet per line of your diagnosis; there is no required number.]",
      },
      {
        title: "Facet title.",
        body: "[How the guiding policy applies to another part of the diagnosis.]",
      },
      {
        title: "Facet title.",
        body: "[Add or remove facets freely — one per distinct line of the diagnosis, however many that is.]",
      },
    ],
    close:
      "[Closing line — the by-product or pay-off that falls out when the strategy is built this way.]",
  },

  // What we choose not to do: explicit scope boundaries and trade-offs.
  // As many or as few entries as the strategy warrants.
  wontDo: [
    {
      title: "Boundary.",
      body: "[What you're deliberately not doing, who owns it instead if anyone, and the trade-off you're making. Add as many boundaries as sharpen the strategy.]",
    },
    {
      title: "Boundary.",
      body: "[A capability or approach you're choosing not to invest in this cycle, and why.]",
    },
    {
      title: "Boundary.",
      body: "[An adjacent domain you could expand into but won't — to maintain focus.]",
    },
  ],

  // ─── Tab 2 — Roadmap ───
  // Themes — typically 3–5, but use however many the diagnosis genuinely calls
  // for; the four below are illustrative, not a required count. Each is a
  // problem from the diagnosis, framed as what the customer can't do today.
  // shortName is the internal label; name is the customer-facing inverse
  // framing. segment indexes into SEGMENT_COLORS and the segments array. Leave
  // now/next/later empty until objectives are mapped.
  themes: [
    {
      name: "[Theme — what the customer can't do today]",
      shortName: "Theme Short Name",
      segment: 0,
      now: "",
      next: "",
      later: "",
    },
    {
      name: "[Theme — what the customer can't do today]",
      shortName: "Theme Short Name",
      segment: 1,
      now: "",
      next: "",
      later: "",
    },
    {
      name: "[Theme — what the customer can't do today]",
      shortName: "Theme Short Name",
      segment: 2,
      now: "",
      next: "",
      later: "",
    },
    {
      name: "[Theme — what the customer can't do today. Add or remove themes freely.]",
      shortName: "Theme Short Name",
      segment: 3,
      now: "",
      next: "",
      later: "",
    },
  ],
  retro: { moved: [], stalled: [], new: [], removed: [] },

  // ─── Tab 3 — Who We Serve ───
  serveIntro:
    "[Optional intro — how this department's customers relate. Some departments serve one customer; others serve several. Name how many and what's distinctive about who feels the consequence when this department falls short.]",
  segments: [
    {
      name: "Customer Segment",
      role: "their role in a phrase",
      description:
        "[Who they are and what's at stake if this department fails them — in plain language.]",
      colorIndex: 0,
    },
    {
      name: "Customer Segment",
      role: "their role in a phrase",
      description:
        "[Who they are and what's at stake if this department fails them — in plain language.]",
      colorIndex: 1,
    },
    {
      name: "Customer Segment",
      role: "their role in a phrase",
      description:
        "[Who they are and what's at stake if this department fails them — in plain language. Add as many segments as you genuinely serve, up to four.]",
      colorIndex: 2,
    },
    {
      name: "Customer Segment",
      role: "their role in a phrase",
      description:
        "[Who they are and what's at stake if this department fails them — in plain language.]",
      colorIndex: 3,
    },
  ],

  // ─── Tab 4 — Strategic Indicators ───
  // Typically 4–5 indicators, but use as many or as few as truly signal whether
  // the strategy is resolving the diagnosis; the five below are illustrative.
  indicatorsIntro:
    "The handful of measures that tell us the strategy as a whole is working. Distinct from any single objective's milestone; these persist over time. If one moves the wrong way, it questions the diagnosis, not just a task.",
  strategicMetrics: [
    {
      name: "Strategic Indicator",
      target: "Target value or healthy state",
      body: "[What this measures, what the healthy state looks like, and why a move in the wrong direction signals the diagnosis isn't being resolved.]",
    },
    {
      name: "Strategic Indicator",
      target: "Target value or healthy state",
      body: "[What this measures and why it tells you the strategy is working.]",
    },
    {
      name: "Strategic Indicator",
      target: "Target value or healthy state",
      body: "[What this measures and why it tells you the strategy is working.]",
    },
    {
      name: "Strategic Indicator",
      target: "Target value or healthy state",
      body: "[What this measures and why it tells you the strategy is working.]",
    },
    {
      name: "Strategic Indicator",
      target: "Target value or healthy state",
      body: "[Use as many or as few indicators as truly signal progress — add or remove to suit.]",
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
            padding: "16px 18px",
            borderRadius: "6px",
            backgroundColor: "#fafaf9",
            border: "1px solid #e8e8e6",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {dept.diagnosis.map((para, i) => (
            <p
              key={i}
              style={{
                fontSize: "13px",
                color: "#374151",
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              {para}
            </p>
          ))}
        </div>
        <TemplateNote>
          A good diagnosis simplifies the overwhelming complexity of reality by
          identifying the critical aspects of the situation. This isn't a list of
          problems — it's a coherent argument about what matters most. Write as
          many or as few paragraphs as the situation demands — the count is not
          fixed; the examples here are only illustrative. The distinct problems
          within it decompose into the themes on the Roadmap tab.
        </TemplateNote>
      </div>

      {/* Guiding Policy */}
      <div>
        <SectionLabel>Guiding Policy</SectionLabel>
        <div
          style={{
            borderLeft: "3px solid #1a7a4c",
            padding: "12px 16px",
            backgroundColor: "#fafaf9",
            borderRadius: "0 6px 6px 0",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {dept.guidingPolicy.intro.map((para, i) => (
            <p
              key={i}
              style={{
                fontSize: "14px",
                color: "#374151",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              {para}
            </p>
          ))}

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {dept.guidingPolicy.facets.map((f, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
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
                    backgroundColor: "#1a7a4c",
                    color: "#fff",
                    fontSize: "10px",
                    fontWeight: 700,
                    flexShrink: 0,
                    marginTop: "2px",
                  }}
                >
                  {i + 1}
                </span>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#374151",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  <strong style={{ color: "#1a1a1a" }}>{f.title}</strong>{" "}
                  {f.body}
                </p>
              </div>
            ))}
          </div>

          <p
            style={{
              fontSize: "14px",
              color: "#374151",
              lineHeight: 1.6,
              margin: 0,
              fontStyle: "italic",
            }}
          >
            {dept.guidingPolicy.close}
          </p>
        </div>
        <TemplateNote>
          One coherent argument for how you respond to the diagnosis. The intro
          paragraphs state the overall logic; the numbered facets show how that
          logic resolves each line of the diagnosis; the closing line is the
          pay-off. Use as many or as few intro paragraphs and facets as you need
          — one facet per distinct line of the diagnosis, however many that is.
          The numbers shown are illustrative, not a required count.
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
                  fontWeight: 700,
                  marginTop: "1px",
                }}
              >
                ×
              </span>
              <p
                style={{
                  fontSize: "13px",
                  color: "#7f1d1d",
                  lineHeight: 1.55,
                  margin: 0,
                }}
              >
                <strong>{w.title}</strong> {w.body}
              </p>
            </div>
          ))}
        </div>
        <TemplateNote>
          Explicit scope boundaries and trade-offs. What you won't do, who owns
          it instead, and what you're saying no to. Add as many or as few as
          sharpen the strategy — the count is not fixed.
        </TemplateNote>
      </div>
    </div>
  );
}

/* ─── Tab 2: Roadmap ─── */

function HorizonCell({ horizon, value }) {
  const meta = HORIZON_META[horizon];
  return (
    <div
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
      {value ? (
        <div style={{ fontSize: "13px", color: "#374151", lineHeight: 1.5 }}>
          {value}
        </div>
      ) : (
        <div
          style={{
            fontSize: "12px",
            color: "#c4c4c2",
            fontStyle: "italic",
            lineHeight: 1.5,
          }}
        >
          Objectives to be mapped
        </div>
      )}
    </div>
  );
}

function ThemeRow({ theme, index, segments }) {
  const seg = segments[theme.segment];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "260px 1fr 1fr 1fr",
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
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 700,
              color: "#1a1a1a",
              letterSpacing: "0.02em",
            }}
          >
            {theme.shortName}
          </span>
          <span
            style={{
              fontSize: "12px",
              fontWeight: 400,
              color: "#6b7280",
              lineHeight: 1.45,
            }}
          >
            {theme.name}
          </span>
          {seg && (
            <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <SegmentDot colorIndex={theme.segment} />
              <span style={{ fontSize: "10px", color: "#9ca3af" }}>
                {seg.name}
              </span>
            </div>
          )}
        </div>
      </div>

      {["now", "next", "later"].map((h) => (
        <HorizonCell key={h} horizon={h} value={theme[h]} />
      ))}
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
    <div style={{ marginTop: "4px" }}>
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
            {item.why && <span style={{ color: "#4b7a5c" }}> — {item.why}</span>}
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
            <strong>{item.theme}</strong> — still in {item.horizon}. {item.why}
          </div>
        ))}
      </div>
    </div>
  );
}

function RoadmapTab({ dept }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div>
        <SectionLabel>Themes & Horizons</SectionLabel>

        {/* Column headers */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "260px 1fr 1fr 1fr",
            gap: "1px",
            marginBottom: "1px",
          }}
        >
          <div style={{ padding: "8px 16px" }}>
            <span style={{ fontSize: "10px", fontWeight: 600, color: "#9ca3af" }}>
              Theme
            </span>
          </div>
          {Object.values(HORIZON_META).map((h) => (
            <div key={h.label} style={{ padding: "8px 16px" }}>
              <span style={{ fontSize: "10px", fontWeight: 600, color: h.color }}>
                {h.label}
              </span>
              <span
                style={{ fontSize: "10px", color: "#9ca3af", marginLeft: "6px" }}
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
            <ThemeRow
              key={i}
              theme={theme}
              index={i}
              segments={dept.segments}
            />
          ))}
        </div>

        <TemplateNote>
          Each theme is a problem from the diagnosis, framed as what the customer
          can't do today. The inverse framing makes urgency obvious. The colour
          dot links to a customer segment on the Who We Serve tab. Now / Next /
          Later are priority and sequence, not quarters — "Now" is the outcome
          objective in focus; "Next" and "Later" are candidates. Use however many
          themes the diagnosis calls for — the count shown is illustrative, not
          required. Cells read "Objectives to be mapped" until you fill them.
        </TemplateNote>
      </div>

      {/* Movement (renders only when retro has content) */}
      <RetroSection retro={dept.retro} />
    </div>
  );
}

/* ─── Tab 3: Who We Serve ─── */

function WhoWeServeTab({ dept }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <p
        style={{
          fontSize: "13px",
          color: "#374151",
          lineHeight: 1.7,
          margin: 0,
          maxWidth: "760px",
        }}
      >
        {dept.serveIntro}
      </p>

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
                padding: "14px 16px",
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
                  marginTop: "5px",
                }}
              />
              <div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#1a1a1a",
                    marginBottom: "3px",
                  }}
                >
                  {seg.name}{" "}
                  <span style={{ fontWeight: 400, color: "#9ca3af" }}>
                    · {seg.role}
                  </span>
                </div>
                <div
                  style={{ fontSize: "12.5px", color: "#6b7280", lineHeight: 1.55 }}
                >
                  {seg.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <TemplateNote>
        No formulas or fill-in-the-blank. Say who each customer is and what's at
        stake if this department fails them — in plain language. The colour dot
        links each segment to its themes on the Roadmap tab; keep colorIndex in
        sync with the theme's segment index. Use as many segments as you
        genuinely serve — one is fine — up to four.
      </TemplateNote>
    </div>
  );
}

/* ─── Tab 4: Strategic Indicators ─── */

function StrategicIndicatorsTab({ dept }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <p
        style={{
          fontSize: "13px",
          color: "#374151",
          lineHeight: 1.7,
          margin: 0,
          maxWidth: "760px",
        }}
      >
        {dept.indicatorsIntro}
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {dept.strategicMetrics.map((m, i) => (
          <div
            key={i}
            style={{
              padding: "16px 18px",
              borderRadius: "8px",
              backgroundColor: "#fafaf9",
              border: "1px solid #e8e8e6",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: "12px",
                flexWrap: "wrap",
                marginBottom: "8px",
              }}
            >
              <span
                style={{ fontSize: "14px", fontWeight: 700, color: "#1a1a1a" }}
              >
                {m.name}
              </span>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#1a7a4c",
                  backgroundColor: "#e8f5ee",
                  border: "1px solid #1a7a4c20",
                  borderRadius: "4px",
                  padding: "3px 10px",
                }}
              >
                Target · {m.target}
              </span>
            </div>
            <p
              style={{
                fontSize: "12.5px",
                color: "#4b5563",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              {m.body}
            </p>
          </div>
        ))}
      </div>

      <TemplateNote>
        Indicators that persist over time. These tell you whether the strategy as
        a whole is resolving the diagnosis — not whether an individual outcome
        objective was delivered. Objective completion is the owner's call,
        recorded when the O- issue closes. Use as many or as few as truly signal
        progress (typically a handful); targets are drafts to confirm.
      </TemplateNote>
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
          This strategy and roadmap is a statement of intent, not a commitment.
          The diagnosis, priorities, themes, and timelines may all change as we
          learn more. It reflects our current best thinking about where we're
          heading and why.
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
        {activeTab === "serve" && <WhoWeServeTab dept={dept} />}
        {activeTab === "indicators" && <StrategicIndicatorsTab dept={dept} />}
      </div>
    </div>
  );
}
