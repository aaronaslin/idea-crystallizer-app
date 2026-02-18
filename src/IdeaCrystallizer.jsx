import { useState, useCallback, useEffect, useRef } from "react";

/* ─── CONTENT DEFINITION ─── */

const PHASES = [
  {
    id: "insight",
    label: "THE INSIGHT",
    subtitle: "What you already see",
    color: "#B8860B",
    overview: `Every viable business begins with seeing something others miss — a structural dysfunction, a latent need, a shifting landscape that creates new urgency. You likely already have this. The purpose of this section is not to generate the insight but to pressure-test it: to move it from intuition ("I just know this is a problem") into a falsifiable claim ("This specific person has this specific pain, and they're currently coping with it in this inadequate way"). The quality of everything downstream depends on the precision you achieve here.`,
    fields: [
      {
        id: "metaProblem",
        label: "The Meta-Problem",
        hint: "What's broken at a structural level — not a feature gap, but a systemic dysfunction?",
        placeholder: `e.g., "CPG brands are drowning in data but starving for positioning clarity. They have more market research than ever and less strategic direction than ever."`,
        rows: 4,
      },
      {
        id: "whoHurts",
        label: "Who Feels This Most Acutely",
        hint: "A specific person with a specific pain at a specific moment. Title, company profile, the trigger event that makes this urgent.",
        placeholder: `e.g., "VP Marketing at a $50-200M legacy brand who just lost 3 points of share to a DTC competitor and has a board meeting in 60 days."`,
        rows: 4,
      },
      {
        id: "currentHack",
        label: "How They Cope Today",
        hint: "The expensive, slow, or broken workaround they're currently using. This is your real competitor — not another startup.",
        placeholder: `e.g., "$250K McKinsey engagement that takes 4 months and delivers a PDF nobody executes. Or: the CMO tries to do it themselves with a spreadsheet and 3 AM anxiety."`,
        rows: 4,
      },
    ],
  },
  {
    id: "mechanism",
    label: "THE MECHANISM",
    subtitle: "How it actually works",
    color: "#2E8B82",
    overview: `This is where most prolific thinkers get stuck. You can see that something should exist — you can feel the shape of it — but the mechanism question forces a different kind of thinking: not "what should be true" but "what does the customer literally receive." The gap between insight and mechanism is the gap between a tweet-length observation and an actual product. Force yourself to describe not what your solution "enables" or "empowers" but what it does, what it produces, and why the timing is right.`,
    fields: [
      {
        id: "coreAction",
        label: "The Core Action",
        hint: "In one sentence: what does the product or service DO? Not what it enables — what it literally does.",
        placeholder: `e.g., "Generates a competitive positioning strategy with a 90-day execution playbook in 48 hours, using AI analysis + senior CPG operator review."`,
        rows: 4,
      },
      {
        id: "deliverable",
        label: "The Deliverable",
        hint: "What does the customer actually receive? Be concrete enough that you could put it on an invoice.",
        placeholder: `e.g., "A 20-page positioning document, a 90-day execution roadmap with weekly milestones, and 4 weekly strategy calls over 30 days."`,
        rows: 4,
      },
      {
        id: "whyNow",
        label: "Why This Works Now",
        hint: "What changed — technology, market structure, regulation, behavior — that makes this viable today but not two years ago?",
        placeholder: `e.g., "LLMs can now synthesize competitive intelligence that used to take a junior analyst 6 weeks. Combined with an experienced operator's judgment, the unit economics completely change."`,
        rows: 4,
      },
    ],
  },
  {
    id: "business",
    label: "THE BUSINESS",
    subtitle: "Who pays and why",
    color: "#C23B3B",
    overview: `An insight is not a business. A mechanism is not a business. A business exists when someone pays money for a specific outcome, repeatedly, at a margin that sustains the operation. This section forces you to confront the commercial reality: who actually writes the check (often different from who uses the product), what they're anchoring against in price, what the unit economics look like, and — most importantly — whether you can name three real humans you'd call this week to sell this. If you can't name three people, the idea isn't ready. It might still be good, but it's not yet a business.`,
    fields: [
      {
        id: "buyer",
        label: "The Buyer (Not Necessarily the User)",
        hint: "Who writes the check? What's their title and budget authority? What line item does this come from?",
        placeholder: `e.g., "The CMO or VP Marketing. Budget comes from 'consulting & strategy' — a line they already have. Decision can be made without board approval under $50K."`,
        rows: 4,
      },
      {
        id: "priceAnchor",
        label: "Price Anchor",
        hint: "What do they currently pay for the alternative? Your price should relate to this — either dramatically cheaper, or dramatically better at the same price.",
        placeholder: `e.g., "They pay $250K+ for a Big 4 strategy engagement. I charge $25K for a faster, more operator-informed version. 10x cheaper, 10x faster."`,
        rows: 3,
      },
      {
        id: "revenueModel",
        label: "Revenue Shape",
        hint: "Project-based, subscription, platform? What are the unit economics? Revenue per client × number of clients × your time per client.",
        placeholder: `e.g., "$25K per engagement × 20 clients/year = $500K. Each engagement requires ~40 hours of my time. At scale, AI handles 60% of the analysis."`,
        rows: 3,
      },
      {
        id: "firstDollar",
        label: "Path to First Dollar",
        hint: "Three specific humans — names, not personas — you would call this week to have a real sales conversation.",
        placeholder: `e.g., "[Name], VP Marketing at [Company] — we talked at a conference last quarter. [Name], former colleague now at [Company]. [Name], introduced through [mutual contact]."`,
        rows: 4,
      },
    ],
  },
  {
    id: "leverage",
    label: "THE LEVERAGE",
    subtitle: "What compounds, what's defensible",
    color: "#7B5DAD",
    overview: `Lots of ideas can generate first revenue. Few ideas build into something durable. This section asks you to think about what compounds — what gets better, cheaper, or faster with each customer — and what's defensible — what makes it hard for a better-funded competitor to simply copy you. It also asks the most important question in the entire framework: the kill question. What's the single most likely reason this doesn't work? If you can't articulate this, you haven't thought hard enough. If you can, you have a chance to design around it.`,
    fields: [
      {
        id: "whyYou",
        label: "Founder-Market Fit",
        hint: "What specific experience, relationships, or knowledge makes YOU the person to build this? Not generic skills — specific, hard-to-replicate advantages.",
        placeholder: `e.g., "15 years of CPG operating experience across turnarounds, launches, and category management. A network of 50+ CPG executives built over a career. I've literally done the work that this product automates."`,
        rows: 4,
      },
      {
        id: "compounding",
        label: "What Compounds",
        hint: "What gets better with each customer? Data, reputation, process, relationships? What's the flywheel?",
        placeholder: `e.g., "Each engagement builds my positioning database, making the AI analysis sharper. Each success creates a case study. Each client becomes a referral source into adjacent brands."`,
        rows: 4,
      },
      {
        id: "killQuestion",
        label: "The Kill Question",
        hint: "What's the single biggest reason this fails? Be honest. This is the most important answer in the entire workbook.",
        placeholder: `e.g., "Legacy CPG orgs are too slow and risk-averse to buy from a solo operator. The 4-month McKinsey engagement might be a feature, not a bug — it gives the CMO political cover."`,
        rows: 4,
      },
    ],
  },
  {
    id: "hypothesis",
    label: "THE HYPOTHESIS",
    subtitle: "What must be true",
    color: "#C46B8A",
    overview: `Every new business is a bundle of assumptions. Most founders treat these assumptions as facts and then wonder why reality disagrees. This section asks you to explicitly name the assumptions your concept depends on, rank them by how critical and uncertain they are, and identify which ones — if wrong — would invalidate the entire idea. This becomes your learning plan: you're not "launching a business," you're running a structured experiment to discover whether your most critical assumptions hold up in the real world.`,
    fields: [
      {
        id: "mustBeTrue",
        label: "Critical Assumptions",
        hint: "List the 3-5 things that MUST be true for this concept to work. These are your hypotheses. Be specific and falsifiable.",
        placeholder: `e.g., "1. CPG VPs will pay $25K for a 48-hour positioning sprint from a solo operator.\n2. AI-assisted analysis is good enough that clients can't tell the difference from a Big 4 output.\n3. The sales cycle is under 30 days — if it takes 6 months, the unit economics break.\n4. One successful engagement reliably generates 1-2 warm referrals."`,
        rows: 6,
      },
      {
        id: "mostAtRisk",
        label: "Highest-Risk Assumption",
        hint: "Which single assumption, if wrong, kills the whole concept? This is what you validate FIRST.",
        placeholder: `e.g., "That CPG leaders will buy from a solo operator at all. The deliverable quality might be excellent, but if the buyer needs the 'McKinsey on the cover page' for political cover, this doesn't work regardless of value."`,
        rows: 4,
      },
      {
        id: "sensitivities",
        label: "Key Sensitivities",
        hint: "What variables, if they shift modestly, change the outcome dramatically? Price, sales cycle length, time-per-engagement, retention, referral rate?",
        placeholder: `e.g., "If time-per-engagement exceeds 60 hours instead of 40, I max out at 12 clients/year and the revenue ceiling drops to $300K. If the sales cycle exceeds 60 days, cash flow becomes a problem before month 6."`,
        rows: 4,
      },
      {
        id: "killCriteria",
        label: "Kill Criteria",
        hint: "What specific evidence, gathered within 60-90 days, would tell you to stop? Define this now, before you're emotionally invested.",
        placeholder: `e.g., "If 8 out of 10 qualified conversations end with 'interesting but I need to run this by my team' and never convert, the buyer resistance is structural, not tactical. Walk away."`,
        rows: 4,
      },
    ],
  },
  {
    id: "validation",
    label: "THE VALIDATION PLAYBOOK",
    subtitle: "How you test before you build",
    color: "#3A7BBF",
    overview: `Validation is not "asking people if they like your idea." People are polite. They'll say it sounds interesting. That tells you nothing. Real validation means designing low-cost, fast experiments that generate evidence about your highest-risk assumptions. The goal of this phase is not to prove you're right — it's to discover where you're wrong as cheaply as possible. Work through these steps sequentially. Each one is designed to de-risk the next.`,
    fields: [
      {
        id: "step1",
        label: "Step 1: Problem Interviews (Week 1-2)",
        hint: "Talk to 8-10 potential buyers. Do NOT pitch your solution. Ask about their problem, current approach, what they've tried, what they'd pay to make it go away. Test whether the pain is real and urgent.",
        placeholder: `e.g., "Call 10 CPG marketing leaders. Ask: 'When was the last time you needed a positioning strategy? What did you do? How long did it take? What did it cost? What was frustrating about it?' Listen for energy, specificity, and whether they've already tried to solve this."`,
        rows: 5,
      },
      {
        id: "step2",
        label: "Step 2: Solution Signal (Week 2-3)",
        hint: "Describe your proposed solution to the 3-4 people who showed the most pain. Watch for 'pull' signals: Do they ask when it's available? Do they offer to introduce you to someone? Polite enthusiasm is noise. Concrete next steps are signal.",
        placeholder: `e.g., "To the 4 leaders who described the most acute pain, say: 'What if I could deliver a positioning strategy and 90-day execution plan in 48 hours for $25K?' Watch for: 'Can you do one for us?' vs. 'That's really interesting, keep me posted.'"`,
        rows: 5,
      },
      {
        id: "step3",
        label: "Step 3: Minimum Viable Offer (Week 3-5)",
        hint: "Run 1-2 real engagements at reduced rate or free to prove the deliverable works. The goal is not revenue — it's evidence. Can you produce the thing? Does the client find it valuable?",
        placeholder: `e.g., "Offer 2 pilot engagements at $5K (or free) to the strongest pull signals. Deliver the full positioning sprint. Measure: client satisfaction, whether they execute the playbook, whether they'd pay $25K next time, whether they introduce you to peers."`,
        rows: 5,
      },
      {
        id: "step4",
        label: "Step 4: Revenue Validation (Week 5-8)",
        hint: "Sell the offer at full price to 3-5 new prospects. This is the real test. If you can close 2 of 5, you have a business. If you close 0, revisit your assumptions.",
        placeholder: `e.g., "Using pilot case studies, approach 5 new prospects at $25K. Track: conversion rate, sales cycle length, objections raised. If 2+ close within 30 days, begin scaling. If 0 close, diagnose: is it the price, the channel, the credibility, or the problem urgency?"`,
        rows: 5,
      },
      {
        id: "step5",
        label: "Step 5: Reflect & Decide",
        hint: "After 8 weeks, compare real evidence against your kill criteria. What surprised you? Did the market tell you something different from what you assumed? Go, pivot, or kill?",
        placeholder: `e.g., "Tally: # problem interviews, # showing real pain, # pilots completed, client satisfaction, # full-price attempts, # converted. Compare against kill criteria. Write a one-page 'what I learned' memo."`,
        rows: 5,
      },
    ],
  },
];

const PRIORITY_CRITERIA = [
  { id: "urgency", label: "Market Urgency", desc: "How badly do they need this NOW?" },
  { id: "founderFit", label: "Founder-Market Fit", desc: "How uniquely suited are you?" },
  { id: "revenue", label: "Revenue Speed", desc: "How fast to first dollar?" },
  { id: "leverage", label: "Compounding Leverage", desc: "Does it get better over time?" },
  { id: "energy", label: "Energy & Conviction", desc: "Does this light you up?" },
];

const STORAGE_KEY = "idea-crystallizer-data";

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return null;
}

function saveToStorage(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

/* ─── COMPONENTS ─── */

function TextArea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      style={{
        width: "100%",
        padding: "14px 16px",
        border: "1px solid #ddd",
        borderRadius: "6px",
        background: "#fafaf8",
        color: "#1a1a1a",
        fontSize: "14.5px",
        lineHeight: "1.7",
        fontFamily: "'Newsreader', Georgia, serif",
        resize: "vertical",
        outline: "none",
        transition: "border-color 0.25s, box-shadow 0.25s",
        boxSizing: "border-box",
        letterSpacing: "0.01em",
      }}
      onFocus={(e) => {
        e.target.style.borderColor = "#aaa";
        e.target.style.boxShadow = "0 0 0 3px rgba(0,0,0,0.04)";
      }}
      onBlur={(e) => {
        e.target.style.borderColor = "#ddd";
        e.target.style.boxShadow = "none";
      }}
    />
  );
}

function NavPills({ pages, currentPage, onNavigate, completionMap }) {
  return (
    <div style={{
      display: "flex", gap: "5px", alignItems: "center",
      justifyContent: "center", padding: "16px 0 8px", flexWrap: "wrap",
    }}>
      {pages.map((page, i) => {
        const isActive = i === currentPage;
        const isComplete = completionMap[page.id];
        return (
          <button key={page.id} onClick={() => onNavigate(i)} style={{
            height: "7px",
            width: isActive ? "28px" : "7px",
            borderRadius: "4px",
            border: "none",
            background: isActive ? page.color : isComplete ? page.color + "55" : "#ddd",
            cursor: "pointer",
            transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
            padding: 0,
          }} title={page.label} />
        );
      })}
    </div>
  );
}

function TitlePage() {
  return (
    <div style={{ paddingTop: "20px" }}>
      <div style={{
        fontSize: "11px", fontWeight: 600, letterSpacing: "0.18em",
        color: "#B8860B", fontFamily: "'JetBrains Mono', monospace",
        marginBottom: "24px", textTransform: "uppercase",
      }}>A Workbook for Prolific Thinkers</div>

      <h1 style={{
        fontSize: "clamp(28px, 5vw, 38px)", fontWeight: 700, color: "#1a1a1a",
        fontFamily: "'Newsreader', Georgia, serif", lineHeight: 1.2,
        marginBottom: "32px", letterSpacing: "-0.01em",
      }}>Idea → Business<br />Crystallizer</h1>

      <div style={{
        fontSize: "15.5px", lineHeight: 1.8, color: "#444",
        fontFamily: "'Newsreader', Georgia, serif", marginBottom: "36px",
      }}>
        <p style={{ marginBottom: "18px" }}>
          You see problems clearly. You intuit who's hurting and why. You have more ideas than you can act on. Your bottleneck is not creativity — it's crystallization: translating what's vivid in your head into something structured enough to test, sell, and build.
        </p>
        <p style={{ marginBottom: "18px" }}>
          This workbook walks you from a raw insight through six layers of increasing specificity — from "here's what's broken" to "here's how I'll know if this works in 60 days."
        </p>
        <p>
          The output is not a business plan. It's a{" "}
          <em style={{ color: "#B8860B" }}>leading hypothesis and learning plan</em>{" "}
          — a structured bet about what might be true, paired with a concrete process for finding out.
        </p>
      </div>

      <div style={{ borderTop: "1px solid #eee", paddingTop: "28px" }}>
        <div style={{
          fontSize: "11px", fontWeight: 600, letterSpacing: "0.15em", color: "#555",
          fontFamily: "'JetBrains Mono', monospace", marginBottom: "20px", textTransform: "uppercase",
        }}>The Six Layers</div>
        {PHASES.map((p, i) => (
          <div key={p.id} style={{ display: "flex", gap: "14px", alignItems: "baseline", marginBottom: "14px" }}>
            <span style={{
              fontSize: "11px", fontFamily: "'JetBrains Mono', monospace",
              color: p.color, fontWeight: 700, minWidth: "18px",
            }}>{String(i + 1).padStart(2, "0")}</span>
            <div>
              <span style={{ fontSize: "14px", fontWeight: 600, color: "#333" }}>{p.label}</span>
              <span style={{ fontSize: "13px", color: "#555", marginLeft: "10px" }}>{p.subtitle}</span>
            </div>
          </div>
        ))}
        <div style={{ display: "flex", gap: "14px", alignItems: "baseline", marginBottom: "14px" }}>
          <span style={{
            fontSize: "11px", fontFamily: "'JetBrains Mono', monospace",
            color: "#B8860B", fontWeight: 700, minWidth: "18px",
          }}>07</span>
          <div>
            <span style={{ fontSize: "14px", fontWeight: 600, color: "#333" }}>PRIORITY SCORING</span>
            <span style={{ fontSize: "13px", color: "#555", marginLeft: "10px" }}>Compare across your portfolio</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryView({ data, scores }) {
  const totalScore = PRIORITY_CRITERIA.reduce((s, c) => s + (scores[c.id] || 5), 0);
  const maxScore = PRIORITY_CRITERIA.length * 10;
  const pct = Math.round((totalScore / maxScore) * 100);

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: "44px", paddingTop: "12px" }}>
        <div style={{
          fontSize: "56px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace",
          color: "#B8860B", lineHeight: 1,
        }}>
          {totalScore}<span style={{ fontSize: "28px", color: "#777" }}>/{maxScore}</span>
        </div>
        <div style={{
          color: "#555", fontSize: "11px", marginTop: "10px",
          fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.12em",
        }}>
          {pct >= 75 ? "HIGH PRIORITY — TEST IMMEDIATELY" : pct >= 50 ? "WORTH TESTING — VALIDATE KEY RISKS" : "NEEDS WORK — REVISIT ASSUMPTIONS"}
        </div>
      </div>

      {PHASES.map((phase) => {
        const phaseData = data[phase.id] || {};
        const hasContent = phase.fields.some((f) => phaseData[f.id]?.trim());
        if (!hasContent) return null;
        return (
          <div key={phase.id} style={{ marginBottom: "36px" }}>
            <div style={{
              fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em",
              color: phase.color, marginBottom: "16px",
              fontFamily: "'JetBrains Mono', monospace", paddingBottom: "8px",
              borderBottom: `1px solid ${phase.color}20`,
            }}>{phase.label}</div>
            {phase.fields.map((field) => {
              const val = phaseData[field.id]?.trim();
              if (!val) return null;
              return (
                <div key={field.id} style={{ marginBottom: "16px" }}>
                  <div style={{ fontSize: "12px", color: "#555", marginBottom: "5px", fontWeight: 600 }}>{field.label}</div>
                  <div style={{
                    fontSize: "14px", color: "#444", lineHeight: 1.7,
                    fontFamily: "'Newsreader', Georgia, serif", whiteSpace: "pre-wrap",
                  }}>{val}</div>
                </div>
              );
            })}
          </div>
        );
      })}

      <div style={{ marginTop: "36px" }}>
        <div style={{
          fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", color: "#B8860B",
          marginBottom: "18px", fontFamily: "'JetBrains Mono', monospace",
          paddingBottom: "8px", borderBottom: "1px solid rgba(184,134,11,0.15)",
        }}>PRIORITY SCORES</div>
        {PRIORITY_CRITERIA.map((c) => (
          <div key={c.id} style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "center", marginBottom: "10px",
          }}>
            <span style={{ fontSize: "13px", color: "#555" }}>{c.label}</span>
            <div style={{ display: "flex", gap: "3px" }}>
              {Array.from({ length: 10 }, (_, i) => (
                <div key={i} style={{
                  width: "7px", height: "18px", borderRadius: "2px",
                  background: i < (scores[c.id] || 5) ? "#B8860B" : "#eee",
                }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── MAIN APP ─── */

const TITLE_PAGE = { id: "title", label: "START", color: "#B8860B" };
const ALL_PAGES = [TITLE_PAGE, ...PHASES];

export default function IdeaCrystallizer() {
  const [currentPage, setCurrentPage] = useState(0);
  const [ideaName, setIdeaName] = useState("");
  const [data, setData] = useState({});
  const [scores, setScores] = useState({});
  const [showSummary, setShowSummary] = useState(false);
  const [showScoring, setShowScoring] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");
  const fileInputRef = useRef(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = loadFromStorage();
    if (saved) {
      setIdeaName(saved.ideaName || "");
      setData(saved.data || {});
      setScores(saved.scores || {});
    }
  }, []);

  // Auto-save to localStorage on every change
  useEffect(() => {
    const timeout = setTimeout(() => {
      saveToStorage({ ideaName, data, scores, lastSaved: new Date().toISOString() });
    }, 500);
    return () => clearTimeout(timeout);
  }, [ideaName, data, scores]);

  const updateField = useCallback((phaseId, fieldId, value) => {
    setData((prev) => ({ ...prev, [phaseId]: { ...prev[phaseId], [fieldId]: value } }));
  }, []);

  const updateScore = useCallback((id, val) => {
    setScores((prev) => ({ ...prev, [id]: val }));
  }, []);

  const handleExport = () => {
    const exportData = {
      ideaName,
      data,
      scores,
      exportedAt: new Date().toISOString(),
      version: "1.0",
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(ideaName || "idea").replace(/[^a-z0-9]/gi, "-").toLowerCase()}-crystallizer.json`;
    a.click();
    URL.revokeObjectURL(url);
    setSaveStatus("Exported ✓");
    setTimeout(() => setSaveStatus(""), 2000);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (imported.data) {
          setIdeaName(imported.ideaName || "");
          setData(imported.data);
          setScores(imported.scores || {});
          setSaveStatus("Imported ✓");
          setTimeout(() => setSaveStatus(""), 2000);
        }
      } catch (err) {
        setSaveStatus("Import failed");
        setTimeout(() => setSaveStatus(""), 2000);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleReset = () => {
    if (window.confirm("Clear all data and start fresh? (Export first to save your work)")) {
      setIdeaName("");
      setData({});
      setScores({});
      setCurrentPage(0);
      setShowSummary(false);
      setShowScoring(false);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const isTitle = currentPage === 0;
  const phaseIndex = currentPage - 1;
  const phase = PHASES[phaseIndex];

  const completionMap = { title: true };
  PHASES.forEach((p) => {
    const pd = data[p.id] || {};
    completionMap[p.id] = p.fields.some((f) => pd[f.id]?.trim());
  });

  const filledFields = PHASES.reduce((count, p) => {
    const pd = data[p.id] || {};
    return count + p.fields.filter((f) => pd[f.id]?.trim()).length;
  }, 0);
  const totalFields = PHASES.reduce((c, p) => c + p.fields.length, 0);

  const btnBase = {
    padding: "14px", borderRadius: "6px", fontSize: "14px",
    fontWeight: 600, cursor: "pointer", fontFamily: "'Newsreader', Georgia, serif",
    transition: "opacity 0.2s",
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#FFFFFF", color: "#1a1a1a",
      fontFamily: "'Newsreader', Georgia, serif",
    }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Newsreader:ital,wght@0,400;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        ::selection { background: rgba(184,134,11,0.2); }
        textarea::placeholder { color: #bbb; }
        input::placeholder { color: #bbb; }
      `}</style>

      <input type="file" ref={fileInputRef} accept=".json" style={{ display: "none" }} onChange={handleImport} />

      {/* Header */}
      <div style={{ padding: "24px 24px 0", maxWidth: "900px", margin: "0 auto" }}>
        {/* Toolbar */}
        <div style={{
          display: "flex", justifyContent: "flex-end", alignItems: "center",
          gap: "8px", marginBottom: "8px",
        }}>
          {saveStatus && (
            <span style={{
              fontSize: "11px", color: "#B8860B",
              fontFamily: "'JetBrains Mono', monospace",
            }}>{saveStatus}</span>
          )}
          <button onClick={handleExport} style={{
            padding: "6px 12px", fontSize: "11px", border: "1px solid #ddd",
            borderRadius: "4px", background: "transparent", color: "#555",
            cursor: "pointer", fontFamily: "'JetBrains Mono', monospace",
          }}>Export JSON</button>
          <button onClick={() => fileInputRef.current?.click()} style={{
            padding: "6px 12px", fontSize: "11px", border: "1px solid #ddd",
            borderRadius: "4px", background: "transparent", color: "#555",
            cursor: "pointer", fontFamily: "'JetBrains Mono', monospace",
          }}>Import</button>
          <button onClick={handleReset} style={{
            padding: "6px 12px", fontSize: "11px", border: "1px solid #ddd",
            borderRadius: "4px", background: "transparent", color: "#777",
            cursor: "pointer", fontFamily: "'JetBrains Mono', monospace",
          }}>Reset</button>
        </div>

        {!isTitle && (
          <div style={{ marginBottom: "4px" }}>
            <input
              type="text"
              value={ideaName}
              onChange={(e) => setIdeaName(e.target.value)}
              placeholder="Name this idea..."
              style={{
                width: "100%", background: "transparent", border: "none",
                fontSize: "22px", fontWeight: 700, color: "#1a1a1a",
                outline: "none", padding: "0",
                fontFamily: "'Newsreader', Georgia, serif",
                boxSizing: "border-box", letterSpacing: "-0.01em",
              }}
            />
            <div style={{
              marginTop: "8px", fontSize: "11px", color: "#777",
              fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em",
            }}>
              {filledFields}/{totalFields} fields · Leading hypothesis & learning plan · Auto-saved
            </div>
          </div>
        )}

        <NavPills
          pages={ALL_PAGES}
          currentPage={showSummary || showScoring ? -1 : currentPage}
          onNavigate={(i) => { setCurrentPage(i); setShowSummary(false); setShowScoring(false); }}
          completionMap={completionMap}
        />
      </div>

      {/* Content */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "12px 24px 140px" }}>
        {showSummary ? (
          <SummaryView data={data} scores={scores} />
        ) : showScoring ? (
          <div>
            <div style={{
              fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em",
              color: "#B8860B", fontFamily: "'JetBrains Mono', monospace", marginBottom: "8px",
            }}>PRIORITY SCORING</div>
            <div style={{
              fontSize: "15px", color: "#555", marginBottom: "36px", lineHeight: 1.7,
            }}>
              Score each dimension 1–10. This is for your own prioritization across a portfolio of ideas — not for investors. Be honest.
            </div>
            {PRIORITY_CRITERIA.map((c) => (
              <div key={c.id} style={{ marginBottom: "30px" }}>
                <div style={{ fontSize: "15px", fontWeight: 600, color: "#333", marginBottom: "3px" }}>{c.label}</div>
                <div style={{ fontSize: "12.5px", color: "#555", marginBottom: "12px" }}>{c.desc}</div>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <input type="range" min="1" max="10" value={scores[c.id] || 5}
                    onChange={(e) => updateScore(c.id, parseInt(e.target.value))}
                    style={{ flex: 1, accentColor: "#B8860B" }} />
                  <span style={{
                    color: "#B8860B", fontWeight: 700, fontSize: "18px",
                    fontFamily: "'JetBrains Mono', monospace", minWidth: "28px", textAlign: "right",
                  }}>{scores[c.id] || 5}</span>
                </div>
              </div>
            ))}
          </div>
        ) : isTitle ? (
          <TitlePage />
        ) : (
          <div>
            <div style={{
              fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em",
              color: phase.color, fontFamily: "'JetBrains Mono', monospace", marginBottom: "4px",
            }}>{phase.label}</div>
            <div style={{
              fontSize: "13px", color: "#555", marginBottom: "20px",
              fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.02em",
            }}>{phase.subtitle}</div>

            <div style={{
              fontSize: "14.5px", lineHeight: 1.75, color: "#555",
              marginBottom: "36px", paddingBottom: "24px", borderBottom: "1px solid #eee",
            }}>{phase.overview}</div>

            {phase.fields.map((field) => (
              <div key={field.id} style={{ marginBottom: "32px" }}>
                <label style={{
                  display: "block", fontSize: "15px", fontWeight: 600, color: "#333", marginBottom: "5px",
                }}>{field.label}</label>
                <div style={{
                  fontSize: "12.5px", color: "#555", marginBottom: "10px", lineHeight: 1.5,
                }}>{field.hint}</div>
                <TextArea
                  value={(data[phase.id] || {})[field.id] || ""}
                  onChange={(v) => updateField(phase.id, field.id, v)}
                  placeholder={field.placeholder}
                  rows={field.rows || 3}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Nav */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: "linear-gradient(transparent, #fff 35%)",
        padding: "48px 24px 24px",
      }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", gap: "10px" }}>
          {showSummary ? (
            <button
              onClick={() => { setShowSummary(false); setShowScoring(false); setCurrentPage(0); }}
              style={{ ...btnBase, flex: 1, border: "1px solid #ddd", background: "transparent", color: "#555" }}
            >← Edit Responses</button>
          ) : showScoring ? (
            <>
              <button
                onClick={() => { setShowScoring(false); setCurrentPage(ALL_PAGES.length - 1); }}
                style={{ ...btnBase, padding: "14px 20px", border: "1px solid #ddd", background: "transparent", color: "#555" }}
              >←</button>
              <button
                onClick={() => { setShowScoring(false); setShowSummary(true); }}
                style={{ ...btnBase, flex: 1, border: "none", background: "#B8860B", color: "#fff" }}
              >View Summary →</button>
            </>
          ) : (
            <>
              {currentPage > 0 && (
                <button
                  onClick={() => setCurrentPage((p) => p - 1)}
                  style={{ ...btnBase, padding: "14px 20px", border: "1px solid #ddd", background: "transparent", color: "#555" }}
                >←</button>
              )}
              <button
                onClick={() => {
                  if (currentPage < ALL_PAGES.length - 1) setCurrentPage((p) => p + 1);
                  else setShowScoring(true);
                }}
                style={{
                  ...btnBase, flex: 1, border: "none",
                  background: isTitle ? "#B8860B" : (phase?.color || "#B8860B"),
                  color: "#fff",
                }}
              >
                {isTitle ? "Begin →" : currentPage < ALL_PAGES.length - 1 ? "Continue →" : "Score & Prioritize →"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
