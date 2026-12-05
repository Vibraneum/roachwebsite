"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, TrendingUp, TrendingDown } from "lucide-react";
import ChapterNav from "@/components/ChapterNav/ChapterNav";
import ChapterShell from "@/components/ChapterShell/ChapterShell";

/* ─── Baseline portfolio (enriched with details) ─────────────── */
const SEED_PORTFOLIO = [
  { id: "ideaforge",     name: "IdeaForge Technology",     ticker: "IDEAFORGE", sector: "Defence Tech / Drones",           sector_color: "#0ea5e9", stage: "Public",    florintreeStake: "~6% (post Mar-2025)", investedAmt: "$12.15M",         returnNote: "~600% return at IPO",           highlight: "Sold 4.7% stake (₹70 Cr) Mar 2025. Originally ~11% post-IPO." },
  { id: "mobikwik",     name: "MobiKwik",                  ticker: "MBK",       sector: "Fintech / Digital Payments",       sector_color: "#8b5cf6", stage: "Public",    florintreeStake: "Active (Apr 2026)", investedAmt: "Undisclosed",      returnNote: "IPO Dec 2024; RBI NBFC nod 2026", highlight: "Most recent Florintree deal: Apr 28 2026." },
  { id: "tonbo",        name: "Tonbo Imaging",             ticker: "Pre-IPO",   sector: "Defence / Imaging Systems",         sector_color: "#10b981", stage: "Pre-IPO",   florintreeStake: "Lead — Series D",          investedAmt: "$20.46M (₹175 Cr)", returnNote: "Valued ~₹1,500 Cr at Series D",  highlight: "IPO-bound. FY25 profit ₹73 Cr. Revenue ₹428 Cr FY24." },
  { id: "botlab",       name: "BotLab Dynamics",           ticker: "Private",   sector: "Defence Tech / UAV Light Shows",   sector_color: "#f59e0b", stage: "Private",   florintreeStake: "15%",                      investedAmt: "$2.4M",            returnNote: "Post-ideaForge drone bet",        highlight: "IIT-Delhi incubated. Defence & surveillance UAVs." },
  { id: "blacksoil",   name: "BlackSoil Capital",          ticker: "Private",   sector: "Alternative Lending / NBFC",       sector_color: "#64748b", stage: "Private",   florintreeStake: "Board-level",              investedAmt: "Undisclosed",       returnNote: "AUM +50% YoY; ₹5,000 Cr+ disbursed", highlight: "Raised ₹100 Cr rights issue 2024. Backed by Florintree." },
  { id: "videonetics", name: "Videonetics",                ticker: "Private",   sector: "AI / Video Analytics",             sector_color: "#ec4899", stage: "Private",   florintreeStake: "Undisclosed",              investedAmt: "Undisclosed",       returnNote: "Backed Sep 2023",                highlight: "ANPR, facial recognition, retail video analytics." },
  { id: "indostar",    name: "IndoStar Capital Finance",   ticker: "INDOSTAR",  sector: "Financial Services / NBFC",        sector_color: "#06b6d4", stage: "Public",    florintreeStake: "Warrant holder (Feb 2024)", investedAmt: "Part of ₹450 Cr",  returnNote: "Large-cap NBFC alongside Brookfield", highlight: "Participated in ₹450 Cr preferential warrant allotment." },
  { id: "fantasyakhada", name: "Fantasy Akhada",           ticker: "Private",   sector: "Fantasy Sports / Gaming",          sector_color: "#f97316", stage: "Private",   florintreeStake: "Undisclosed",              investedAmt: "Part of $11M",      returnNote: "Consumer / sports thesis",        highlight: "Harsha Bhogle-backed. Co-invested with GMR Group." },
];

const STATIC_EXITS = [
  { name: "Data Patterns (India)", year: "Feb 2024", type: "Block Sale",  returns: "21x",   value: "₹1,102 Cr", color: "#10b981", desc: "Sold entire 10.71% stake to Mirae, HDFC, Kotak MFs and Singapore GIC at ₹1,837/share." },
  { name: "IdeaForge Technology",  year: "Mar 2025",  type: "Partial Sale", returns: "~600%", value: "₹70 Cr+",   color: "#0ea5e9", desc: "Sold 4.7% via block deal at ₹344.95/share. Listed Jul 2023 at 94% premium." },
  { name: "MTAR Technologies",     year: "2021-22",   type: "IPO",          returns: "High",  value: "N/D",        color: "#8b5cf6", desc: "Board-level investor during scale-up. Stellar IPO in aerospace/nuclear supply." },
  { name: "Avasarala Technologies",year: "Oct 2022",  type: "Exit",         returns: "Positive", value: "N/D",     color: "#f59e0b", desc: "Part of Florintree's 9 total confirmed exits." },
  { name: "CMS Infosystems",       year: "Pre-2022",  type: "IPO",          returns: "High",  value: "N/D",        color: "#ec4899", desc: "Pioneered control-oriented PE in India. Prepped CMS for IPO." },
];

const SECTOR_ALLOC = [
  { sector: "Defence & Aerospace", pct: 38, color: "#0ea5e9" },
  { sector: "Fintech / Payments",  pct: 22, color: "#8b5cf6" },
  { sector: "Alt. Lending / NBFC", pct: 14, color: "#64748b" },
  { sector: "AI / Video Tech",     pct: 12, color: "#ec4899" },
  { sector: "Consumer / Sports",   pct:  8, color: "#f97316" },
  { sector: "Other",               pct:  6, color: "#10b981" },
];

/* ─── Mock Live Feeds (for offline simulation) ─── */
const MOCK_FIRM_NEWS = [
  { title: "Florintree Advisors marks new deployment phase in Indian deep-tech", summary: "Syndicate outlines core strategy targeting aerospace and advanced communications sectors for H2 2026.", date: "Today", type: "announcement", sentiment: "positive" },
  { title: "Tonbo Imaging progresses with pre-IPO restructuring program", summary: "Florintree-backed defence tech firm aligns board composition ahead of prospective public listing filing.", date: "Yesterday", type: "news", sentiment: "neutral" },
  { title: "MobiKwik registers positive transaction volume growth post NBFC nod", summary: "RBI's regulatory nod accelerates credit book expansion for the payments pioneer.", date: "3 days ago", type: "news", sentiment: "positive" },
  { title: "Florintree exits Data Patterns at 21x multiple in block trade", summary: "Completed block transition to major domestic mutual funds and global sovereign wealth networks.", date: "Feb 2024", type: "exit", sentiment: "positive" }
];

const MOCK_COMPANY_NEWS: Record<string, Array<{ title: string; summary: string; date: string; sentiment: "positive" | "neutral" | "negative" }>> = {
  ideaforge: [
    { title: "IdeaForge expands contract pipeline with defense forces", summary: "Secures new orders for tactical surveillance UAVs to be deployed in border operations.", date: "2 days ago", sentiment: "positive" },
    { title: "IdeaForge Q3 margin margins remain resilient despite supply chain pressures", summary: "Stellar performance driven by high-margin software integrations and services.", date: "1 week ago", sentiment: "positive" }
  ],
  mobikwik: [
    { title: "MobiKwik launches ZIP credit cards targeting tier-2 users", summary: "Co-branded credit product aims to capture emerging digital payment demographics.", date: "Yesterday", sentiment: "positive" },
    { title: "MobiKwik witnesses 14% growth in active user wallets", summary: "User retention metrics climb following updated interface deployment.", date: "5 days ago", sentiment: "neutral" }
  ],
  tonbo: [
    { title: "Tonbo Imaging secures local electro-optics manufacturing mandate", summary: "Selected for key surveillance upgrades under defense modernization directives.", date: "Today", sentiment: "positive" },
    { title: "Tonbo closes Series D valuation benchmarking at ₹1,500 Cr", summary: "Pre-IPO round positions company as high-growth deep-tech champion.", date: "1 month ago", sentiment: "positive" }
  ],
  botlab: [
    { title: "BotLab Dynamics hosts spectacular swarm light display", summary: "Executes coordinated 1,500 drone light show utilizing proprietary validation algorithms.", date: "Yesterday", sentiment: "positive" },
    { title: "BotLab enters surveillance drone sector with defense prototypes", summary: "Launches compact, high-endurance UAVs engineered for tactical military scout tasks.", date: "4 days ago", sentiment: "positive" }
  ],
  blacksoil: [
    { title: "BlackSoil Capital disburses record ₹5,000 Cr+ in venture debt", summary: "AUM increases 50% year-on-year marking institutional scale milestones.", date: "Today", sentiment: "positive" },
    { title: "BlackSoil secures credit rating upgrades from CRISIL", summary: "CRISIL upgrades debt instruments rating citing robust capital structure and low NPAs.", date: "3 weeks ago", sentiment: "positive" }
  ],
  videonetics: [
    { title: "Videonetics deploys advanced AI traffic solutions in 5 smart cities", summary: "Facial recognition and license plate identification suites demonstrate high precision.", date: "Yesterday", sentiment: "positive" },
    { title: "Videonetics showcases retail optimization video tools", summary: "AI cameras track buyer heatmap patterns to optimize store visual marketing.", date: "2 weeks ago", sentiment: "neutral" }
  ],
  indostar: [
    { title: "IndoStar Capital Finance reports asset quality stabilization", summary: "Net interest margins improve as retail vehicle loan portfolio recovers.", date: "5 days ago", sentiment: "positive" },
    { title: "IndoStar completes ₹450 Cr preferential allotment warrants", summary: "Brookfield Asset Management and Florintree participate in equity capitalization.", date: "Feb 2024", sentiment: "neutral" }
  ],
  fantasyakhada: [
    { title: "Fantasy Akhada records user growth surge during cricket season", summary: "Active fantasy league participations grow 24% month-on-month.", date: "Today", sentiment: "positive" },
    { title: "Fantasy Akhada secures partnership with major sports figures", summary: "Harsha Bhogle continues strategic association for premium fan outreach.", date: "1 month ago", sentiment: "neutral" }
  ]
};

const REFRESH_INTERVAL_MS = 30 * 60 * 1000;

/* ─── UI Helper Components ─── */
function Spinner({ color = "#0ea5e9", size = 16 }) {
  return (
    <div 
      className="rounded-full animate-spin border-2"
      style={{
        width: size,
        height: size,
        borderColor: "rgba(255,255,255,0.1)",
        borderTopColor: color
      }}
    />
  );
}

function Countdown({ nextRefreshAt }: { nextRefreshAt: number | null }) {
  const [remaining, setRemaining] = useState("");
  useEffect(() => {
    if (!nextRefreshAt) return;
    const tick = () => {
      const diff = nextRefreshAt - Date.now();
      if (diff <= 0) { setRemaining("refreshing…"); return; }
      const m = Math.floor(diff / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setRemaining(`${m}m ${s.toString().padStart(2, "0")}s`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [nextRefreshAt]);
  return <span>{remaining}</span>;
}

function DonutChart({ data }: { data: typeof SECTOR_ALLOC }) {
  const total = data.reduce((s, d) => s + d.pct, 0);
  let cum = 0;
  const r = 52, cx = 66, cy = 66;
  const slices = data.map(d => {
    const a1 = (cum / total) * 2 * Math.PI - Math.PI / 2;
    cum += d.pct;
    const a2 = (cum / total) * 2 * Math.PI - Math.PI / 2;
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    return { ...d, path: `M${cx},${cy} L${x1},${y1} A${r},${r},0,${d.pct / total > 0.5 ? 1 : 0},1,${x2},${y2} Z` };
  });

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <svg width={132} height={132} viewBox="0 0 132 132" className="flex-shrink-0">
        {slices.map((s, i) => <path key={i} d={s.path} fill={s.color} opacity={0.88} />)}
        <circle cx={cx} cy={cy} r={30} fill="#0a1f35" />
        <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="middle" fill="#94a3b8" fontSize="8" fontWeight="700">SECTORS</text>
      </svg>
      <div className="flex-1 w-full space-y-2">
        {data.map((d, i) => (
          <div key={i} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: d.color }} />
              <span className="text-slate-400">{d.sector}</span>
            </div>
            <span className="font-semibold text-slate-200">{d.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Main Markets Dashboard ─── */
export default function MarketsChapter() {
  const [tab, setTab] = useState("portfolio");
  const [filter, setFilter] = useState("all");

  // Live data simulation states
  const [firmNews, setFirmNews] = useState<typeof MOCK_FIRM_NEWS>([]);
  const [companyNews, setCompanyNews] = useState<typeof MOCK_COMPANY_NEWS>({});
  const [activityFeed, setActivityFeed] = useState<Array<{ date: string; company: string; action: string; type: string; color: string; detail: string }>>([]);

  // Loader / progress states
  const [globalLoading, setGlobalLoading] = useState(false);
  const [loadingSteps, setLoadingSteps] = useState<Array<{ msg: string; done: boolean }>>([]);
  const [lastRefreshed, setLastRefreshed] = useState<Date | null>(null);
  const [nextRefreshAt, setNextRefreshAt] = useState<number | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<typeof SEED_PORTFOLIO[0] | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // ── High-Fidelity Refresh Simulation ──
  const refresh = useCallback(async () => {
    setGlobalLoading(true);
    setLoadingSteps([]);

    const addStep = (msg: string) => {
      setLoadingSteps(prev => {
        const next = prev.map(s => ({ ...s, done: true }));
        return [...next, { msg, done: false }];
      });
    };

    const sleep = (ms: number) => new Promise(res => setTimeout(res, ms));

    try {
      addStep("Searching for latest Florintree Advisors news & deals…");
      await sleep(1000);
      setFirmNews(MOCK_FIRM_NEWS);

      addStep("Checking for new portfolio deals or stake changes…");
      await sleep(1000);
      setActivityFeed([
        { date: "Apr 2026", company: "MobiKwik", action: "Follow-on investment", type: "BUY", color: "#10b981", detail: "Active capital support alongside digital wallet licensing nods." }
      ]);

      addStep("Fetching live portfolio updates for Defence Tech holdings…");
      await sleep(800);
      addStep("Fetching news for Fintech & Alternative Lending positions…");
      await sleep(800);
      setCompanyNews(MOCK_COMPANY_NEWS);

      setLoadingSteps(prev => prev.map(s => ({ ...s, done: true })));
    } catch (err) {
      console.error(err);
    } finally {
      const now = Date.now();
      setLastRefreshed(new Date(now));
      setNextRefreshAt(now + REFRESH_INTERVAL_MS);
      setGlobalLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    timerRef.current = setInterval(refresh, REFRESH_INTERVAL_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [refresh]);

  const handleManualRefresh = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    refresh();
    timerRef.current = setInterval(refresh, REFRESH_INTERVAL_MS);
  };

  const filteredPortfolio = SEED_PORTFOLIO.filter(c => {
    if (filter === "public") return c.stage === "Public";
    if (filter === "private") return c.stage !== "Public";
    return true;
  });

  const sentColor = { positive: "text-green-400 border-green-500/20", neutral: "text-slate-400 border-slate-500/20", negative: "text-red-400 border-red-500/20" };
  const typeColor: Record<string, string> = { BUY: "#10b981", SELL: "#ef4444", EXIT: "#f59e0b", announcement: "#2d8cf0", news: "#94a3b8", exit: "#f59e0b" };

  return (
    <>
      <ChapterNav />
      <ChapterShell theme="dark" className="font-sans text-slate-100 bg-[#0D2741]">
        
        {/* Integrated Professional Back Button */}
        <div className="col-wide pt-4 pb-2">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:text-white text-slate-300 transition-all shadow-sm"
          >
            ← BACK TO PORTFOLIO
          </Link>
        </div>

        {/* ─── Chapter Header ─── */}
        <header className="col-wide pt-6 pb-8 border-b border-white/10">
          <div className="flex items-center gap-2 px-3 py-1 mb-4 border border-[#2D8CF0]/30 bg-[#2D8CF0]/10 rounded-full inline-flex">
            <span className="w-2 h-2 rounded-full bg-[#2D8CF0] animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#2D8CF0]">Chapter 01</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2">
            Markets
          </h1>
          <p className="text-sm text-slate-300 max-w-xl">
            A professional macro dashboard tracking VC holdings, news updates, personal positions and investment theses.
          </p>
        </header>

        {/* ─── Macro Thesis Section ─── */}
        <section className="col-wide py-10">
          <div className="bg-[#0a1f35] border border-white/5 p-6 md:p-8 rounded-2xl relative shadow-md">
            <div className="absolute -top-3 left-6 bg-[#2D8CF0] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              MARKET ESSAY &amp; THESIS
            </div>
            
            <div className="mt-4 space-y-4">
              <h2 className="text-xl md:text-2xl font-bold text-white">
                The Asymmetry Principle: How to Bet on What Everyone Ignores
              </h2>
              <div className="text-sm text-slate-300 leading-relaxed space-y-4">
                <p>
                  Markets are not perfectly efficient. They are networks of human psychology, and humans are notoriously prone to groupthink. My core thesis revolves around asymmetric risk: identifying setups where the downside is strictly capped, while the upside is multiples of the capital risked.
                </p>
                <p>
                  Most retail investors focus on probability—they ask, &quot;Is this stock going to go up tomorrow?&quot; A professional trader asks, &quot;If I am wrong, how much do I lose? If I am right, how much do I make?&quot; This structural difference in framing is what separates long-term compounders from speculative gamblers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── VC Dashboard & Live Feed ─── */}
        <section className="col-wide py-10">
          
          {/* Dashboard Header Bar */}
          <div className="bg-[#0a1f35] border border-white/5 p-6 rounded-2xl mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2d8cf0] to-[#8b5cf6] flex items-center justify-center font-bold text-white text-lg">
                F
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Florintree Advisors</h3>
                <p className="text-xs text-slate-400">Live Portfolio Intelligence · Updates every 30 min</p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4 flex-wrap">
              {lastRefreshed && !globalLoading && (
                <div className="text-right text-xs text-slate-400">
                  <div>Last updated: {lastRefreshed.toLocaleTimeString()}</div>
                  <div className="text-slate-500 font-mono text-[10px]">
                    Next refresh: <Countdown nextRefreshAt={nextRefreshAt} />
                  </div>
                </div>
              )}
              <button
                onClick={handleManualRefresh}
                disabled={globalLoading}
                className="bg-[#2D8CF0] hover:bg-[#2D8CF0]/90 text-white font-bold text-xs uppercase px-4 py-2.5 rounded-xl shadow-md transition-all disabled:opacity-50 flex items-center gap-2 cursor-pointer"
              >
                {globalLoading ? <Spinner size={12} color="#ffffff" /> : "↻"}
                {globalLoading ? "Refreshing…" : "Refresh Now"}
              </button>
            </div>
          </div>

          {/* Loading Steps Console */}
          {globalLoading && loadingSteps.length > 0 && (
            <div className="bg-[#051424] border border-white/5 rounded-2xl p-4 mb-8 space-y-2">
              {loadingSteps.map((step, i) => (
                <div key={i} className="flex items-center gap-3 text-xs text-slate-300">
                  {step.done ? (
                    <span className="text-green-400 font-bold">✓</span>
                  ) : (
                    <Spinner size={12} color="#2D8CF0" />
                  )}
                  <span className={step.done ? "text-slate-500" : "text-slate-300"}>{step.msg}</span>
                </div>
              ))}
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Active Holdings", value: "8+",  sub: "Confirmed portfolio",      color: "#0ea5e9" },
              { label: "Total Investments", value: "18+", sub: "Per PitchBook Jun 2026", color: "#8b5cf6" },
              { label: "Total Exits", value: "9",       sub: "Latest: Avasarala 2022",   color: "#10b981" },
              { label: "Team",         value: "25",      sub: "9 partners · Mumbai HQ",  color: "#f59e0b" },
            ].map((s) => (
              <div 
                key={s.label} 
                className="bg-[#0a1f35] border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-colors"
                style={{ borderTop: `2px solid ${s.color}` }}
              >
                <div className="text-3xl font-black tracking-tight" style={{ color: s.color }}>{s.value}</div>
                <div className="text-sm font-bold text-slate-200 mt-2">{s.label}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Tabs Bar */}
          <div className="bg-[#0a1f35]/50 border-b border-white/10 flex overflow-x-auto mb-6">
            {[
              { id: "portfolio", label: "Portfolio" },
              { id: "firmnews", label: "Firm News" },
              { id: "activity", label: "Activity Feed" },
              { id: "allocation", label: "Allocation" },
              { id: "exits", label: "Exits" }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-5 py-4 border-b-2 text-xs uppercase tracking-wider font-semibold cursor-pointer transition-colors whitespace-nowrap ${tab === t.id ? "border-[#2D8CF0] text-[#2D8CF0]" : "border-transparent text-slate-500 hover:text-slate-300"}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* ── TAB PANELS ── */}
          <div className="min-h-[400px]">
            
            {/* PORTFOLIO TAB */}
            {tab === "portfolio" && (
              <div className="space-y-6">
                <div className="flex items-center gap-2 flex-wrap">
                  {["all", "public", "private"].map(f => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`text-xs font-semibold px-4 py-2 rounded-xl uppercase tracking-wider cursor-pointer border transition-all ${filter === f ? "bg-[#2D8CF0]/10 border-[#2D8CF0] text-[#2D8CF0]" : "bg-[#0a1f35] border-white/5 text-slate-500"}`}
                    >
                      {f}
                    </button>
                  ))}
                  <span className="ml-auto text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Click a holding to view recent coverage
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                  {filteredPortfolio.map(company => {
                    const isSelected = selectedCompany?.id === company.id;
                    const news = companyNews[company.id];

                    return (
                      <div
                        key={company.id}
                        onClick={() => setSelectedCompany(isSelected ? null : company)}
                        className={`bg-[#0a1f35] border rounded-2xl p-6 cursor-pointer hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ${isSelected ? "border-[#2D8CF0]" : "border-white/5"}`}
                        style={{ borderLeft: `3px solid ${company.sector_color}` }}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-bold text-white text-base">{company.name}</h4>
                            <span className="text-[10px] font-mono text-slate-500">{company.ticker}</span>
                          </div>
                          <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 border rounded-full ${company.stage === "Public" ? "bg-green-500/10 border-green-500/20 text-green-400" : "bg-purple-500/10 border-purple-500/20 text-purple-400"}`}>
                            {company.stage}
                          </span>
                        </div>

                        <span 
                          className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md mb-4 inline-block"
                          style={{ background: `${company.sector_color}15`, color: company.sector_color }}
                        >
                          {company.sector}
                        </span>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="bg-[#051424] rounded-xl p-3">
                            <span className="block text-[8px] font-bold uppercase tracking-wider text-slate-500 mb-1">Florintree Stake</span>
                            <span className="text-xs font-semibold text-slate-200">{company.florintreeStake}</span>
                          </div>
                          <div className="bg-[#051424] rounded-xl p-3">
                            <span className="block text-[8px] font-bold uppercase tracking-wider text-slate-500 mb-1">Invested</span>
                            <span className="text-xs font-semibold text-slate-200">{company.investedAmt}</span>
                          </div>
                        </div>

                        <p className="text-slate-400 text-xs leading-relaxed mb-4">{company.highlight}</p>
                        <div className="border-t border-white/5 pt-3 text-[10px] font-bold text-green-400 flex items-center justify-between">
                          <span>↗ {company.returnNote}</span>
                        </div>

                        {/* Expandable Company News */}
                        {isSelected && (
                          <div className="mt-4 pt-4 border-t border-white/5 space-y-3" onClick={e => e.stopPropagation()}>
                            <span className="text-[9px] font-bold tracking-wider text-slate-500 uppercase block">Latest Coverage</span>
                            {!news ? (
                              <div className="flex items-center gap-2 py-2">
                                <Spinner size={12} color={company.sector_color} />
                                <span className="text-xs text-slate-500">Loading coverage…</span>
                              </div>
                            ) : news.length === 0 ? (
                              <p className="text-xs text-slate-500">No recent updates found.</p>
                            ) : (
                              news.map((item, idx) => (
                                <div key={idx} className="bg-[#051424] rounded-xl p-3 border-l-2 border-slate-500">
                                  <p className="text-xs font-bold text-slate-200 leading-snug">{item.title}</p>
                                  <p className="text-[11px] text-slate-400 leading-normal mt-1">{item.summary}</p>
                                  <div className="flex justify-between items-center mt-2 text-[9px]">
                                    <span className="font-semibold text-slate-500">{item.date}</span>
                                    <span className="font-bold uppercase tracking-wider text-slate-400">{item.sentiment}</span>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* FIRM NEWS TAB */}
            {tab === "firmnews" && (
              <div className="space-y-4">
                {firmNews.length === 0 && !globalLoading ? (
                  <div className="text-center py-16 text-slate-500">
                    <span className="text-3xl block mb-2">📡</span>
                    <p className="text-xs font-bold uppercase tracking-wider">No firm news loaded yet — click Refresh Now.</p>
                  </div>
                ) : (
                  firmNews.map((item, idx) => (
                    <div 
                      key={idx}
                      className="bg-[#0a1f35] border border-white/5 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      style={{ borderLeft: `3px solid ${typeColor[item.type] || "#64748b"}` }}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <span 
                            className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md"
                            style={{ background: `${typeColor[item.type]}15`, color: typeColor[item.type] }}
                          >
                            {item.type}
                          </span>
                          <span className="text-xs text-slate-500">{item.date}</span>
                        </div>
                        <h4 className="text-base font-bold text-white leading-snug">{item.title}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">{item.summary}</p>
                      </div>
                      <span className="self-start md:self-center text-[10px] font-bold uppercase tracking-wider text-green-400 bg-green-500/10 px-2.5 py-1 rounded-full border border-green-500/20">
                        {item.sentiment}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* ACTIVITY FEED TAB */}
            {tab === "activity" && (
              <div className="relative pl-6 space-y-6">
                <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-white/5" />
                {(() => {
                  const staticFeed = [
                    { date: "Apr 2026", company: "MobiKwik",              action: "Follow-on investment",          type: "BUY",  color: "#10b981", detail: "Most recent Florintree deal (PitchBook Apr 28 2026). MobiKwik got RBI NBFC licence same period." },
                    { date: "Apr 2025", company: "Tonbo Imaging",          action: "Led ₹175 Cr Series D",          type: "BUY",  color: "#10b981", detail: "Co-invested with EXIM Bank + Tenacity Ventures. Company valued ~₹1,500 Cr. Pre-IPO." },
                    { date: "Mar 2025", company: "IdeaForge Technology",   action: "Block sale of 4.7% stake",      type: "SELL", color: "#ef4444", detail: "Offloaded 20.18L shares (₹69.62 Cr) at ₹344.95/share. Buyer: Blue Diamond Properties." },
                    { date: "Feb 2024", company: "Data Patterns (India)",  action: "Full exit — sold 10.71%",       type: "EXIT", color: "#f59e0b", detail: "Block deal ₹1,102 Cr. 21x return. Buyers: Mirae, HDFC, Kotak MFs, Singapore GIC." },
                    { date: "Mar 2024", company: "BlackSoil Capital",      action: "Rights issue participation",    type: "BUY",  color: "#10b981", detail: "BlackSoil raised ₹100 Cr rights issue. Florintree among existing investors." },
                    { date: "Feb 2024", company: "IndoStar Capital",       action: "₹450 Cr warrant round",        type: "BUY",  color: "#10b981", detail: "Preferential allotment alongside Brookfield Asset Management." },
                    { date: "Sep 2023", company: "Videonetics",            action: "PE investment",                 type: "BUY",  color: "#10b981", detail: "AI video analytics. Co-invested with GenNext Hub." },
                    { date: "Aug 2023", company: "BotLab Dynamics",        action: "Bought 15% for $2.4M",         type: "BUY",  color: "#10b981", detail: "IIT-Delhi drone startup. Post-IdeaForge bet on defence UAVs." },
                    { date: "Mar 2023", company: "Fantasy Akhada",         action: "Series A — $11M round",        type: "BUY",  color: "#10b981", detail: "Fantasy gaming. Co-invested alongside GMR Group." },
                  ];
                  return staticFeed.map((item, idx) => (
                    <div key={idx} className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 bg-[#0a1f35] border border-white/5 rounded-2xl shadow-sm">
                      {/* Timeline dot */}
                      <span className="absolute -left-7 top-6 w-3.5 h-3.5 rounded-full bg-[#0D2741] border-2 flex items-center justify-center" style={{ borderColor: item.color }} />
                      
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border" style={{ borderColor: `${item.color}30`, color: item.color, background: `${item.color}10` }}>
                            {item.type}
                          </span>
                          <span className="text-xs text-slate-500 font-mono">{item.date}</span>
                        </div>
                        <h4 className="text-base font-bold text-white">{item.company}</h4>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                          <strong className="text-slate-200">{item.action}</strong> — {item.detail}
                        </p>
                      </div>
                    </div>
                  ));
                })()}
              </div>
            )}

            {/* ALLOCATION TAB */}
            {tab === "allocation" && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Sectors */}
                  <div className="bg-[#0a1f35] border border-white/5 rounded-2xl p-6 shadow-sm">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-6">Estimated Sector Weights</span>
                    <DonutChart data={SECTOR_ALLOC} />
                  </div>

                  {/* Stage */}
                  <div className="bg-[#0a1f35] border border-white/5 rounded-2xl p-6 shadow-sm space-y-5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-2">Portfolio Stage Split</span>
                    {[
                      { label: "Public / Listed", pct: 38, color: "#10b981" },
                      { label: "Pre-IPO / Series D", pct: 28, color: "#0ea5e9" },
                      { label: "Growth (Private)", pct: 34, color: "#8b5cf6" },
                    ].map((d, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-400">{d.label}</span>
                          <span style={{ color: d.color }}>{d.pct}%</span>
                        </div>
                        <div className="h-1.5 bg-[#051424] rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${d.pct}%`, background: d.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Investment Thesis */}
                <div className="bg-[#0a1f35] border border-white/5 rounded-2xl p-6 shadow-sm">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-4">Syndicate Thesis Blocks</span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { icon: "🛡️", title: "Defence Deep-Tech", body: "IdeaForge, Tonbo Imaging, BotLab, Data Patterns (exited). India's defence indigenisation (Make in India) is Florintree's core macro bet." },
                      { icon: "💳", title: "India Fintech & NBFC", body: "MobiKwik, IndoStar, BlackSoil, IARC. Riding India's financial inclusion wave — credit growth, digital payments, alternative lending." },
                      { icon: "🎯", title: "Control PE Strategy", body: "Active board involvement: IdeaForge, Data Patterns, MTAR, CMS IT. Managing partners drive structural and operational efficiency pre-IPO." },
                    ].map((t, i) => (
                      <div key={i} className="bg-[#051424] rounded-2xl p-5 space-y-2 border border-white/5">
                        <span className="text-3xl block mb-2">{t.icon}</span>
                        <h4 className="text-sm font-bold text-white">{t.title}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">{t.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* EXITS TAB */}
            {tab === "exits" && (
              <div className="space-y-4">
                {STATIC_EXITS.map((e, idx) => (
                  <div 
                    key={idx}
                    className="bg-[#0a1f35] border border-white/5 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-6"
                    style={{ borderLeft: `3px solid ${e.color}` }}
                  >
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-3">
                        <h4 className="text-base font-bold text-white">{e.name}</h4>
                        <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 bg-white/5 text-slate-400 rounded">
                          {e.type}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{e.desc}</p>
                    </div>

                    <div className="flex gap-10">
                      <div>
                        <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Return</span>
                        <span className="text-sm font-bold" style={{ color: e.color }}>{e.returns}</span>
                      </div>
                      <div>
                        <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Value</span>
                        <span className="text-sm font-bold text-slate-200">{e.value}</span>
                      </div>
                      <div>
                        <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Year</span>
                        <span className="text-sm font-bold text-slate-400 font-mono">{e.year}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </section>

        {/* ── FOOTER ── */}
        <footer className="col-wide py-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <Link href="/" className="text-sm text-slate-400 hover:text-[#2D8CF0] transition-colors">
              ← Back to Portfolio
            </Link>
            <Link href="/irise" className="text-sm text-[#2D8CF0] hover:underline">
              Visit iRise Capital →
            </Link>
          </div>
        </footer>

      </ChapterShell>
    </>
  );
}
