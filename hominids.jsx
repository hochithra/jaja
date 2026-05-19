import { useState, useEffect, useRef } from "react";

const species = [
  {
    id: 1,
    scientific: "Sahelanthropus tchadensis",
    persian: "سهلانتروپوس چادنسیس",
    nickname: "توماي",
    start: -7,
    end: -6,
    brainVol: "320–380",
    height: "~120",
    weight: "~30",
    tools: "ناشناخته",
    diet: "میوه، برگ، دانه‌ها",
    fossils: "چاد (آفریقا)",
    features: ["قدیمی‌ترین هومینید شناخته‌شده", "راه رفتن دو‌پا احتمالی", "ابروی برجسته، صورت کوچک", "دندان نیش کوچک‌تر از شامپانزه"],
    color: "#4a7c59",
    region: [15, 13],
  },
  {
    id: 2,
    scientific: "Australopithecus afarensis",
    persian: "استرالوپیتکوس آفارنسیس",
    nickname: "لوسی",
    start: -3.9,
    end: -2.9,
    brainVol: "380–430",
    height: "105–151",
    weight: "25–45",
    tools: "احتمالاً سنگ‌های خام",
    diet: "میوه، دانه، غده‌های زیرزمینی",
    fossils: "اتیوپی، تانزانیا، کنیا",
    features: ["راه رفتن دو‌پا کامل", "مغز کوچک مثل میمون", "بازوهای بلند (بالارفتن از درخت)", "دیمورفیسم جنسی بالا"],
    color: "#7c6b4a",
    region: [40, 9],
  },
  {
    id: 3,
    scientific: "Homo habilis",
    persian: "هومو هابیلیس",
    nickname: "انسان ماهر",
    start: -2.4,
    end: -1.4,
    brainVol: "510–600",
    height: "100–135",
    weight: "25–37",
    tools: "صنعت اولدووان (تراشه‌های سنگی)",
    diet: "همه‌چیزخوار، احتمالاً گوشت‌خوار",
    fossils: "تانزانیا، کنیا، اتیوپی، آفریقای جنوبی",
    features: ["اولین استفاده از ابزار سنگی", "مغز بزرگ‌تر نسبت به آسترالوپیتکوس", "فک کوچک‌تر", "انگشتان مناسب‌تر برای ابزارسازی"],
    color: "#8b5e3c",
    region: [36, 2],
  },
  {
    id: 4,
    scientific: "Homo erectus",
    persian: "هومو ارکتوس",
    nickname: "انسان راست‌قامت",
    start: -1.9,
    end: -0.11,
    brainVol: "750–1250",
    height: "145–185",
    weight: "40–68",
    tools: "صنعت آشولین (تبرهای دستی)",
    diet: "همه‌چیزخوار، شکارچی",
    fossils: "آفریقا، آسیا، اروپا",
    features: ["اولین خروج از آفریقا", "استفاده از آتش", "ساختار بدنی شبیه انسان مدرن", "مراقبت از بیماران"],
    color: "#c9843c",
    region: [105, 5],
  },
  {
    id: 5,
    scientific: "Homo heidelbergensis",
    persian: "هومو هایدلبرگنسیس",
    nickname: "انسان هایدلبرگ",
    start: -0.7,
    end: -0.2,
    brainVol: "1100–1400",
    height: "160–175",
    weight: "60–80",
    tools: "نیزه‌های چوبی، تراشه‌های پیشرفته",
    diet: "شکارچی بزرگ (اسب، گاو، کرگدن)",
    fossils: "آلمان، اسپانیا، بریتانیا، آفریقا",
    features: ["نیای مشترک نئاندرتال و ساپینس", "شکار حیوانات بزرگ", "ظرفیت زبانی احتمالی", "اولین آیین تدفین احتمالی"],
    color: "#9c7c5e",
    region: [8, 48],
  },
  {
    id: 6,
    scientific: "Homo neanderthalensis",
    persian: "هومو نئاندرتالنسیس",
    nickname: "انسان نئاندرتال",
    start: -0.4,
    end: -0.04,
    brainVol: "1200–1750",
    height: "155–168",
    weight: "55–80",
    tools: "صنعت موستری (ابزارهای پیچیده)",
    diet: "شکارچی، گاهی گیاه‌خوار",
    fossils: "اروپا، خاورمیانه، آسیای مرکزی",
    features: ["مغز بزرگ‌تر از انسان مدرن", "تدفین مردگان، هنر اولیه", "ترکیب ژنتیکی با ساپینس", "سازگاری با سرما"],
    color: "#6b8cba",
    region: [15, 50],
  },
  {
    id: 7,
    scientific: "Homo floresiensis",
    persian: "هومو فلورسینسیس",
    nickname: "انسان فلورس (هابیت)",
    start: -0.1,
    end: -0.05,
    brainVol: "380–417",
    height: "~100",
    weight: "~25",
    tools: "ابزارهای سنگی پیشرفته نسبت به اندازه",
    diet: "شکار پیگمی الفیل، ماهی",
    fossils: "جزیره فلورس، اندونزی",
    features: ["کوچک‌ترین گونه جنس هومو", "کوچک‌شدگی جزیره‌ای", "همزیستی با ساپینس", "ابزارسازی غیرمنتظره"],
    color: "#7a9e7e",
    region: [121, -8],
  },
  {
    id: 8,
    scientific: "Homo sapiens",
    persian: "هومو ساپینس",
    nickname: "انسان خردمند",
    start: -0.3,
    end: 0,
    brainVol: "1200–1600",
    height: "150–190",
    weight: "50–90",
    tools: "همه ابزارها، فناوری پیشرفته",
    diet: "همه‌چیزخوار، کشاورزی",
    fossils: "سراسر جهان",
    features: ["زبان پیشرفته و هنر", "تمدن و کشاورزی", "مهاجرت به تمام قاره‌ها", "بزرگ‌ترین مغز نسبت به جثه"],
    color: "#c9a84c",
    region: [0, 20],
  },
];

function formatTime(val) {
  if (val === 0) return "امروز";
  const abs = Math.abs(val);
  if (abs >= 1) return `${abs} میلیون سال پیش`;
  return `${Math.round(abs * 1000)} هزار سال پیش`;
}

const MIN_TIME = -7;
const MAX_TIME = 0;

function timeToPercent(t) {
  return ((t - MIN_TIME) / (MAX_TIME - MIN_TIME)) * 100;
}

export default function App() {
  const [selected, setSelected] = useState(null);
  const [activeTab, setActiveTab] = useState("timeline");
  const [sortCol, setSortCol] = useState("start");
  const [sortDir, setSortDir] = useState(1);
  const [search, setSearch] = useState("");
  const [filterRange, setFilterRange] = useState([-7, 0]);
  const cardRef = useRef(null);

  const filtered = species.filter(
    (s) =>
      s.start <= filterRange[1] &&
      s.end >= filterRange[0] &&
      (s.persian.includes(search) ||
        s.scientific.toLowerCase().includes(search.toLowerCase()) ||
        s.nickname.includes(search))
  );

  const sorted = [...filtered].sort((a, b) => {
    let av = a[sortCol], bv = b[sortCol];
    if (typeof av === "string") av = av.toLowerCase();
    if (typeof bv === "string") bv = bv.toLowerCase();
    return av < bv ? -sortDir : av > bv ? sortDir : 0;
  });

  useEffect(() => {
    if (selected && cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [selected]);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0906",
      color: "#f0ece0",
      fontFamily: "'Georgia', serif",
      direction: "rtl",
    }}>
      {/* Grain overlay */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
        opacity: 0.4,
      }} />

      {/* Hero */}
      <header style={{
        position: "relative", textAlign: "center", padding: "80px 24px 60px",
        background: "linear-gradient(180deg, #1a1408 0%, #0a0906 100%)",
        borderBottom: "1px solid #3a2e1a",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "3px",
          background: "linear-gradient(90deg, transparent, #c9a84c, transparent)",
        }} />
        <div style={{ fontSize: "11px", letterSpacing: "6px", color: "#c9a84c", marginBottom: "20px", textTransform: "uppercase" }}>
          پروژه میراث انسانی
        </div>
        <h1 style={{
          fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: "400",
          color: "#f0ece0", margin: "0 0 16px",
          textShadow: "0 0 80px rgba(201,168,76,0.3)",
          letterSpacing: "2px",
        }}>
          سفر ۷ میلیون ساله بشر
        </h1>
        <p style={{ color: "#a09070", fontSize: "1rem", maxWidth: "600px", margin: "0 auto", lineHeight: "1.8" }}>
          از اولین هومینیدها در آفریقا تا تمدن انسان مدرن — کاوشی علمی در تاریخ تکامل جنس هومو
        </p>

        {/* Animated timeline line */}
        <div style={{ margin: "40px auto 0", maxWidth: "600px", position: "relative", height: "2px" }}>
          <div style={{
            height: "2px", background: "linear-gradient(90deg, #c9a84c, #8b5e3c, #4a7c59)",
            animation: "expandLine 2s ease-out forwards",
            width: "0%",
          }} />
        </div>

        <style>{`
          @keyframes expandLine { to { width: 100%; } }
          @keyframes fadeUp { from { opacity:0; transform:translateY(20px);} to {opacity:1;transform:translateY(0);}}
          @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.5;} }
          .species-dot:hover { transform: scale(1.4) !important; }
          .card-enter { animation: fadeUp 0.4s ease forwards; }
          .tab-btn { cursor:pointer; border:none; background:none; transition: all 0.2s; }
          .tab-btn:hover { color: #c9a84c !important; }
          .sort-th { cursor:pointer; user-select:none; }
          .sort-th:hover { color: #c9a84c; }
          .row-hover:hover { background: rgba(201,168,76,0.05) !important; }
        `}</style>
      </header>

      {/* Nav Tabs */}
      <nav style={{
        display: "flex", justifyContent: "center", gap: "8px",
        padding: "24px 16px", borderBottom: "1px solid #1e1a12",
        position: "sticky", top: 0, zIndex: 10,
        background: "rgba(10,9,6,0.95)", backdropFilter: "blur(10px)",
      }}>
        {[
          { id: "timeline", label: "خط زمانی" },
          { id: "cards", label: "کارت‌های گونه" },
          { id: "compare", label: "مقایسه" },
          { id: "map", label: "نقشه پراکندگی" },
        ].map(tab => (
          <button key={tab.id} className="tab-btn" onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "10px 24px", borderRadius: "2px",
              color: activeTab === tab.id ? "#c9a84c" : "#807060",
              borderBottom: activeTab === tab.id ? "2px solid #c9a84c" : "2px solid transparent",
              fontSize: "0.9rem", letterSpacing: "1px",
              fontFamily: "'Georgia', serif",
            }}>
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Search + Filter */}
      <div style={{ maxWidth: "1100px", margin: "32px auto 0", padding: "0 24px" }}>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", marginBottom: "8px" }}>
          <input
            placeholder="جستجو..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              background: "#12100a", border: "1px solid #3a2e1a", borderRadius: "2px",
              padding: "10px 16px", color: "#f0ece0", fontFamily: "Georgia,serif",
              fontSize: "0.9rem", outline: "none", minWidth: "200px",
            }}
          />
          <div style={{ color: "#807060", fontSize: "0.8rem", letterSpacing: "1px" }}>
            فیلتر زمانی: {formatTime(filterRange[0])} تا {filterRange[1] === 0 ? "امروز" : formatTime(filterRange[1])}
          </div>
          <input type="range" min={-7} max={0} step={0.1}
            value={filterRange[0]}
            onChange={e => setFilterRange([+e.target.value, filterRange[1]])}
            style={{ accentColor: "#c9a84c", width: "120px" }}
          />
          <input type="range" min={-7} max={0} step={0.1}
            value={filterRange[1]}
            onChange={e => setFilterRange([filterRange[0], +e.target.value])}
            style={{ accentColor: "#c9a84c", width: "120px" }}
          />
        </div>
      </div>

      <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 24px 80px" }}>

        {/* ===== TIMELINE ===== */}
        {activeTab === "timeline" && (
          <section>
            <h2 style={{ fontSize: "0.8rem", letterSpacing: "4px", color: "#c9a84c", marginBottom: "40px", textAlign: "center" }}>
              خط زمانی تکامل هومینیدها
            </h2>
            <div style={{ position: "relative", margin: "0 40px" }}>
              {/* Main line */}
              <div style={{
                height: "2px", background: "linear-gradient(90deg, #4a7c59, #c9a84c)",
                position: "relative", margin: "60px 0",
              }}>
                {/* Time labels */}
                {[-7, -6, -5, -4, -3, -2, -1, 0].map(t => (
                  <div key={t} style={{
                    position: "absolute", left: `${timeToPercent(t)}%`,
                    top: "10px", transform: "translateX(-50%)",
                    fontSize: "0.65rem", color: "#605040", whiteSpace: "nowrap",
                  }}>
                    {t === 0 ? "امروز" : `${Math.abs(t)}M`}
                  </div>
                ))}

                {/* Species dots */}
                {species.map((s, i) => {
                  const startPct = timeToPercent(s.start);
                  const endPct = timeToPercent(s.end);
                  const midPct = (startPct + endPct) / 2;
                  const isSelected = selected?.id === s.id;
                  const row = i % 2 === 0 ? -1 : 1;
                  return (
                    <div key={s.id}>
                      {/* Bar */}
                      <div style={{
                        position: "absolute",
                        left: `${startPct}%`,
                        width: `${endPct - startPct}%`,
                        height: "4px",
                        background: s.color,
                        top: "-1px",
                        opacity: isSelected ? 1 : 0.6,
                        transition: "opacity 0.3s",
                        cursor: "pointer",
                        borderRadius: "2px",
                      }} onClick={() => setSelected(isSelected ? null : s)} />
                      {/* Label */}
                      <div
                        className="species-dot"
                        onClick={() => setSelected(isSelected ? null : s)}
                        style={{
                          position: "absolute",
                          left: `${midPct}%`,
                          top: row === -1 ? "-55px" : "14px",
                          transform: "translateX(-50%)",
                          cursor: "pointer",
                          textAlign: "center",
                          transition: "transform 0.2s",
                        }}
                      >
                        <div style={{
                          width: "10px", height: "10px", borderRadius: "50%",
                          background: s.color,
                          margin: "0 auto 4px",
                          border: isSelected ? `2px solid #f0ece0` : "2px solid transparent",
                          boxShadow: isSelected ? `0 0 12px ${s.color}` : "none",
                          transition: "all 0.3s",
                        }} />
                        <div style={{
                          fontSize: "0.65rem", color: isSelected ? "#f0ece0" : "#a09070",
                          whiteSpace: "nowrap", transition: "color 0.2s",
                          maxWidth: "80px", overflow: "hidden", textOverflow: "ellipsis",
                        }}>
                          {s.nickname}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected card */}
            {selected && (
              <div ref={cardRef} className="card-enter" style={{ marginTop: "60px" }}>
                <SpeciesCard s={selected} onClose={() => setSelected(null)} />
              </div>
            )}
            {!selected && (
              <p style={{ textAlign: "center", color: "#504030", marginTop: "60px", fontSize: "0.85rem", letterSpacing: "2px" }}>
                روی هر گونه کلیک کنید تا اطلاعات کامل را ببینید
              </p>
            )}
          </section>
        )}

        {/* ===== CARDS ===== */}
        {activeTab === "cards" && (
          <section>
            <h2 style={{ fontSize: "0.8rem", letterSpacing: "4px", color: "#c9a84c", marginBottom: "40px", textAlign: "center" }}>
              کارت‌های اطلاعاتی گونه‌ها
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
              {filtered.map((s, i) => (
                <div key={s.id} className="card-enter"
                  style={{ animationDelay: `${i * 0.07}s`, opacity: 0 }}
                  onClick={() => setSelected(selected?.id === s.id ? null : s)}>
                  <MiniCard s={s} selected={selected?.id === s.id} />
                </div>
              ))}
            </div>
            {selected && (
              <div ref={cardRef} className="card-enter" style={{ marginTop: "40px" }}>
                <SpeciesCard s={selected} onClose={() => setSelected(null)} />
              </div>
            )}
          </section>
        )}

        {/* ===== COMPARE ===== */}
        {activeTab === "compare" && (
          <section>
            <h2 style={{ fontSize: "0.8rem", letterSpacing: "4px", color: "#c9a84c", marginBottom: "40px", textAlign: "center" }}>
              جدول مقایسه گونه‌ها
            </h2>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid #3a2e1a" }}>
                    {[
                      { col: "persian", label: "نام فارسی" },
                      { col: "start", label: "شروع (Ma)" },
                      { col: "end", label: "پایان (Ma)" },
                      { col: "brainVol", label: "حجم مغز (cc)" },
                      { col: "height", label: "قد (cm)" },
                      { col: "tools", label: "ابزار" },
                    ].map(h => (
                      <th key={h.col} className="sort-th"
                        onClick={() => { setSortCol(h.col); setSortDir(sortCol === h.col ? -sortDir : 1); }}
                        style={{
                          padding: "12px 16px", textAlign: "right", color: sortCol === h.col ? "#c9a84c" : "#807060",
                          fontWeight: "400", letterSpacing: "1px", whiteSpace: "nowrap",
                        }}>
                        {h.label} {sortCol === h.col ? (sortDir === 1 ? "↑" : "↓") : ""}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((s, i) => (
                    <tr key={s.id} className="row-hover"
                      onClick={() => setSelected(selected?.id === s.id ? null : s)}
                      style={{
                        borderBottom: "1px solid #1e1a12", cursor: "pointer",
                        background: selected?.id === s.id ? "rgba(201,168,76,0.08)" : "transparent",
                        transition: "background 0.2s",
                      }}>
                      <td style={{ padding: "14px 16px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: s.color, flexShrink: 0 }} />
                          <span style={{ color: "#f0ece0" }}>{s.persian}</span>
                        </div>
                        <div style={{ color: "#605040", fontSize: "0.75rem", marginTop: "2px", paddingRight: "18px" }}>{s.scientific}</div>
                      </td>
                      <td style={{ padding: "14px 16px", color: "#a09070" }}>{formatTime(s.start)}</td>
                      <td style={{ padding: "14px 16px", color: "#a09070" }}>{formatTime(s.end)}</td>
                      <td style={{ padding: "14px 16px", color: "#c9a84c" }}>{s.brainVol}</td>
                      <td style={{ padding: "14px 16px", color: "#a09070" }}>{s.height}</td>
                      <td style={{ padding: "14px 16px", color: "#807060", fontSize: "0.8rem" }}>{s.tools}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {selected && (
              <div ref={cardRef} className="card-enter" style={{ marginTop: "40px" }}>
                <SpeciesCard s={selected} onClose={() => setSelected(null)} />
              </div>
            )}
          </section>
        )}

        {/* ===== MAP ===== */}
        {activeTab === "map" && (
          <section>
            <h2 style={{ fontSize: "0.8rem", letterSpacing: "4px", color: "#c9a84c", marginBottom: "20px", textAlign: "center" }}>
              نقشه پراکندگی جغرافیایی
            </h2>
            <p style={{ textAlign: "center", color: "#605040", fontSize: "0.8rem", marginBottom: "32px" }}>
              روی نام هر گونه کلیک کنید تا محل زندگی آن را ببینید
            </p>

            {/* Legend */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center", marginBottom: "24px" }}>
              {species.map(s => (
                <button key={s.id} onClick={() => setSelected(selected?.id === s.id ? null : s)}
                  style={{
                    padding: "6px 14px", borderRadius: "2px", cursor: "pointer", border: "none",
                    background: selected?.id === s.id ? s.color : "#1a1408",
                    color: selected?.id === s.id ? "#0a0906" : s.color,
                    fontSize: "0.8rem", fontFamily: "Georgia,serif",
                    border: `1px solid ${s.color}40`,
                    transition: "all 0.2s",
                  }}>
                  {s.nickname}
                </button>
              ))}
            </div>

            {/* SVG World Map simplified */}
            <div style={{
              background: "#0f0d08", border: "1px solid #1e1a12", borderRadius: "4px",
              padding: "20px", overflow: "hidden",
            }}>
              <svg viewBox="0 0 800 400" style={{ width: "100%", maxHeight: "400px" }}>
                {/* Simple world outline */}
                <rect width="800" height="400" fill="#0a0906" />
                {/* Grid lines */}
                {[0, 100, 200, 300, 400].map(y => (
                  <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="#1a1408" strokeWidth="0.5" />
                ))}
                {[0, 100, 200, 300, 400, 500, 600, 700, 800].map(x => (
                  <line key={x} x1={x} y1="0" x2={x} y2="400" stroke="#1a1408" strokeWidth="0.5" />
                ))}

                {/* Africa */}
                <ellipse cx="420" cy="230" rx="55" ry="80" fill="#1a1810" stroke="#2a2418" strokeWidth="1" />
                <text x="420" y="235" textAnchor="middle" fill="#404030" fontSize="10" fontFamily="Georgia">آفریقا</text>

                {/* Europe */}
                <ellipse cx="390" cy="140" rx="40" ry="35" fill="#1a1810" stroke="#2a2418" strokeWidth="1" />
                <text x="390" y="145" textAnchor="middle" fill="#404030" fontSize="9" fontFamily="Georgia">اروپا</text>

                {/* Asia */}
                <ellipse cx="570" cy="170" rx="100" ry="70" fill="#1a1810" stroke="#2a2418" strokeWidth="1" />
                <text x="570" y="175" textAnchor="middle" fill="#404030" fontSize="10" fontFamily="Georgia">آسیا</text>

                {/* Americas */}
                <ellipse cx="190" cy="200" rx="50" ry="90" fill="#1a1810" stroke="#2a2418" strokeWidth="1" />
                <text x="190" y="205" textAnchor="middle" fill="#404030" fontSize="9" fontFamily="Georgia">آمریکا</text>

                {/* Australia */}
                <ellipse cx="650" cy="300" rx="40" ry="30" fill="#1a1810" stroke="#2a2418" strokeWidth="1" />
                <text x="650" y="305" textAnchor="middle" fill="#404030" fontSize="8" fontFamily="Georgia">استرالیا</text>

                {/* Longitude/lat labels */}
                <text x="420" y="395" textAnchor="middle" fill="#302820" fontSize="8">۰°</text>
                <text x="4" y="205" fill="#302820" fontSize="8">۰°</text>

                {/* Species markers */}
                {species.map(s => {
                  const isActive = selected?.id === s.id;
                  // Convert lon/lat to SVG coords (rough): lon -180..180 -> 0..800, lat -90..90 -> 400..0
                  const [lon, lat] = s.region;
                  const x = ((lon + 180) / 360) * 800;
                  const y = ((90 - lat) / 180) * 400;

                  return (
                    <g key={s.id} onClick={() => setSelected(isActive ? null : s)} style={{ cursor: "pointer" }}>
                      <circle cx={x} cy={y} r={isActive ? 14 : 7}
                        fill={s.color} opacity={isActive ? 0.9 : 0.5}
                        style={{ transition: "all 0.3s" }}
                      />
                      {isActive && (
                        <>
                          <circle cx={x} cy={y} r="20" fill="none" stroke={s.color} strokeWidth="1" opacity="0.4">
                            <animate attributeName="r" values="14;28;14" dur="2s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values="0.4;0;0.4" dur="2s" repeatCount="indefinite" />
                          </circle>
                          <text x={x} y={y - 20} textAnchor="middle" fill={s.color} fontSize="10" fontFamily="Georgia">
                            {s.nickname}
                          </text>
                        </>
                      )}
                      {!isActive && (
                        <title>{s.nickname} — {s.fossils}</title>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {selected && (
              <div ref={cardRef} className="card-enter" style={{ marginTop: "32px" }}>
                <SpeciesCard s={selected} onClose={() => setSelected(null)} />
              </div>
            )}
          </section>
        )}

      </main>

      <footer style={{
        borderTop: "1px solid #1e1a12", padding: "32px 24px", textAlign: "center",
        color: "#403020", fontSize: "0.75rem", letterSpacing: "2px",
      }}>
        پروژه علمی تکامل بشر — بر اساس داده‌های اسمیتسونیان و موزه ملی تاریخ طبیعی
      </footer>
    </div>
  );
}

function MiniCard({ s, selected }) {
  return (
    <div style={{
      background: selected ? "#1a1610" : "#0f0d08",
      border: `1px solid ${selected ? s.color + "80" : "#1e1a12"}`,
      borderRadius: "4px", padding: "20px", cursor: "pointer",
      transition: "all 0.3s",
      borderTop: `3px solid ${s.color}`,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
        <div>
          <div style={{ color: s.color, fontSize: "0.75rem", letterSpacing: "1px", marginBottom: "4px" }}>{s.nickname}</div>
          <div style={{ color: "#f0ece0", fontSize: "1rem" }}>{s.persian}</div>
          <div style={{ color: "#504030", fontSize: "0.7rem", fontStyle: "italic", marginTop: "2px" }}>{s.scientific}</div>
        </div>
        <div style={{
          width: "36px", height: "36px", borderRadius: "50%",
          background: `${s.color}20`, border: `1px solid ${s.color}40`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.2rem",
        }}>
          🦴
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", fontSize: "0.75rem" }}>
        <div>
          <div style={{ color: "#504030" }}>بازه زمانی</div>
          <div style={{ color: "#c9a84c" }}>{formatTime(s.start)}</div>
        </div>
        <div>
          <div style={{ color: "#504030" }}>حجم مغز</div>
          <div style={{ color: "#a09070" }}>{s.brainVol} cc</div>
        </div>
        <div>
          <div style={{ color: "#504030" }}>قد</div>
          <div style={{ color: "#a09070" }}>{s.height} cm</div>
        </div>
        <div>
          <div style={{ color: "#504030" }}>محل کشف</div>
          <div style={{ color: "#a09070", fontSize: "0.7rem" }}>{s.fossils.split("،")[0]}</div>
        </div>
      </div>
    </div>
  );
}

function SpeciesCard({ s, onClose }) {
  return (
    <div style={{
      background: "#0f0d08", border: `1px solid ${s.color}60`,
      borderRadius: "4px", overflow: "hidden",
      boxShadow: `0 0 60px ${s.color}15`,
    }}>
      <div style={{
        background: `linear-gradient(135deg, ${s.color}15, transparent)`,
        padding: "32px", borderBottom: `1px solid ${s.color}30`,
        display: "flex", justifyContent: "space-between", alignItems: "flex-start",
      }}>
        <div>
          <div style={{ color: s.color, fontSize: "0.7rem", letterSpacing: "4px", marginBottom: "8px" }}>
            {formatTime(s.start)} — {formatTime(s.end)}
          </div>
          <h2 style={{ margin: "0 0 6px", fontSize: "clamp(1.2rem, 3vw, 1.8rem)", color: "#f0ece0", fontWeight: "400" }}>
            {s.persian}
          </h2>
          <div style={{ color: "#807060", fontStyle: "italic", fontSize: "1rem" }}>{s.scientific}</div>
          <div style={{ color: s.color, marginTop: "4px", fontSize: "0.9rem" }}>"{s.nickname}"</div>
        </div>
        <button onClick={onClose} style={{
          background: "none", border: "none", color: "#504030", cursor: "pointer",
          fontSize: "1.5rem", lineHeight: 1, padding: "4px",
        }}>✕</button>
      </div>

      <div style={{ padding: "32px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "32px" }}>
        {/* Stats */}
        <div>
          <div style={{ color: s.color, fontSize: "0.7rem", letterSpacing: "3px", marginBottom: "16px" }}>مشخصات فیزیکی</div>
          {[
            { label: "حجم مغز", val: `${s.brainVol} سانتی‌متر مکعب` },
            { label: "قد تخمینی", val: `${s.height} سانتی‌متر` },
            { label: "وزن تخمینی", val: `${s.weight} کیلوگرم` },
          ].map(item => (
            <div key={item.label} style={{ marginBottom: "12px", paddingBottom: "12px", borderBottom: "1px solid #1e1a12" }}>
              <div style={{ color: "#504030", fontSize: "0.75rem" }}>{item.label}</div>
              <div style={{ color: "#f0ece0", marginTop: "2px" }}>{item.val}</div>
            </div>
          ))}
        </div>

        {/* Diet & tools */}
        <div>
          <div style={{ color: s.color, fontSize: "0.7rem", letterSpacing: "3px", marginBottom: "16px" }}>فرهنگ و تغذیه</div>
          {[
            { label: "ابزارها", val: s.tools },
            { label: "رژیم غذایی", val: s.diet },
            { label: "فسیل‌ها در", val: s.fossils },
          ].map(item => (
            <div key={item.label} style={{ marginBottom: "12px", paddingBottom: "12px", borderBottom: "1px solid #1e1a12" }}>
              <div style={{ color: "#504030", fontSize: "0.75rem" }}>{item.label}</div>
              <div style={{ color: "#a09070", marginTop: "2px", fontSize: "0.9rem" }}>{item.val}</div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div>
          <div style={{ color: s.color, fontSize: "0.7rem", letterSpacing: "3px", marginBottom: "16px" }}>ویژگی‌های بارز</div>
          {s.features.map((f, i) => (
            <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "10px", alignItems: "flex-start" }}>
              <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: s.color, marginTop: "7px", flexShrink: 0 }} />
              <div style={{ color: "#c0b090", fontSize: "0.9rem", lineHeight: "1.6" }}>{f}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
