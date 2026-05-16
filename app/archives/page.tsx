"use client";
import { useState, useMemo } from "react";
import ArchiveCard from "@/components/archive/ArchiveCard";
import { INCIDENTS } from "@/data/incidents";

const CATEGORIES = ["All", "Signal Anomaly", "Audio", "Folk Horror", "Spatial Anomaly", "Ritual", "Occult", "Entities", "Cursed Location", "Missing Persons", "Psychological"];
const REGIONS = ["All Regions", "Maharashtra", "Rajasthan", "West Bengal", "Kerala", "Uttar Pradesh", "Tamil Nadu", "Assam", "Himachal Pradesh"];
const STATUSES = ["All Status", "Unresolved", "Active", "Closed", "Corrupted", "Pending"];

export default function ArchivePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [region, setRegion] = useState("All Regions");
  const [status, setStatus] = useState("All Status");

  const filtered = useMemo(() => {
    return INCIDENTS.filter(inc => {
      if (inc.redacted) return true;
      const q = search.toLowerCase();
      const matchSearch = !q || inc.title.toLowerCase().includes(q) || inc.id.toLowerCase().includes(q) || inc.excerpt.toLowerCase().includes(q);
      const matchCat = category === "All" || inc.tags.some(t => t === category);
      const matchRegion = region === "All Regions" || inc.region === region;
      const matchStatus = status === "All Status" || inc.status === status;
      return matchSearch && matchCat && matchRegion && matchStatus;
    });
  }, [search, category, region, status]);

  const inputStyle = {
    background: "#0d0d0d", border: "1px solid #1e1e1e", color: "#7d7d7d",
    padding: "8px 12px", fontSize: 11, fontFamily: "var(--font-mono)",
    letterSpacing: "0.05em", outline: "none", width: "100%",
  };

  const selectStyle = { ...inputStyle, width: "auto", minWidth: 160, cursor: "pointer" };

  return (
    <div>
      {/* Page header */}
      <div style={{ padding: "40px 32px 28px", borderBottom: "1px solid #1a1a1a" }}>
        <div style={{ fontSize: 9, letterSpacing: "0.25em", color: "#8b0000", marginBottom: 12 }}>▶ MINISTRY OF OCCULT RESEARCH / ARCHIVE DATABASE</div>
        <h1 style={{ fontFamily: "var(--font-alt)", fontSize: 28, fontWeight: 700, color: "#c8c8c8", marginBottom: 10 }}>
          INCIDENT ARCHIVE
        </h1>
        <p style={{ fontSize: 11, color: "#3d3d3d", maxWidth: 600, lineHeight: 1.7 }}>
          2,847 documented incidents recovered from field operatives, anonymous submissions, and corrupted state archives. 
          Access is logged. Some files require elevated clearance.
        </p>

        <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ flex: "1 1 280px" }}>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#333", fontSize: 11 }}>⌕</span>
              <input
                type="text"
                placeholder="Search incident ID, location, or keyword..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ ...inputStyle, paddingLeft: 28 }}
              />
            </div>
          </div>
          <select value={region} onChange={e => setRegion(e.target.value)} style={selectStyle}>
            {REGIONS.map(r => <option key={r} value={r} style={{ background: "#0d0d0d" }}>{r}</option>)}
          </select>
          <select value={status} onChange={e => setStatus(e.target.value)} style={selectStyle}>
            {STATUSES.map(s => <option key={s} value={s} style={{ background: "#0d0d0d" }}>{s}</option>)}
          </select>
        </div>

        {/* Category chips */}
        <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)} style={{
              fontSize: 9, padding: "3px 10px", letterSpacing: "0.1em",
              background: category === cat ? "#1a0000" : "#0a0a0a",
              border: `1px solid ${category === cat ? "#8b0000" : "#1a1a1a"}`,
              color: category === cat ? "#8b0000" : "#444",
              cursor: "pointer", fontFamily: "var(--font-mono)",
              transition: "all 0.15s",
            }}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results bar */}
      <div style={{ padding: "10px 32px", borderBottom: "1px solid #111", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#080808" }}>
        <span style={{ fontSize: 10, color: "#333", letterSpacing: "0.12em" }}>
          {filtered.length} RECORDS RETURNED
          {search && <span style={{ color: "#555" }}> — QUERY: "{search}"</span>}
        </span>
        <span style={{ fontSize: 10, color: "#222", letterSpacing: "0.1em" }}>SORTED BY: DATE RECOVERED ↓</span>
      </div>

      {/* Grid */}
      <div style={{ padding: "24px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(290px,1fr))", gap: 1, background: "#0d0d0d", border: "1px solid #111" }}>
          {filtered.map(incident => (
            <ArchiveCard key={incident.id} incident={incident} />
          ))}
          {filtered.length === 0 && (
            <div style={{ padding: "40px 20px", color: "#2a2a2a", fontSize: 12, letterSpacing: "0.1em", gridColumn: "1/-1", textAlign: "center" }}>
              NO RECORDS MATCH QUERY — SOME FILES MAY BE INACCESSIBLE AT YOUR CLEARANCE LEVEL
            </div>
          )}
        </div>
      </div>

      {/* Pagination stub */}
      <div style={{ padding: "20px 32px 40px", display: "flex", gap: 8, alignItems: "center" }}>
        <span style={{ fontSize: 9, color: "#2a2a2a", letterSpacing: "0.15em" }}>PAGE 1 OF 47 — SHOWING 9 OF 2,847 RECORDS</span>
        <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
          {[1, 2, 3, "...", 47].map((p, i) => (
            <button key={i} style={{
              fontSize: 10, padding: "4px 10px",
              background: p === 1 ? "#1a0000" : "#0a0a0a",
              border: `1px solid ${p === 1 ? "#8b0000" : "#1a1a1a"}`,
              color: p === 1 ? "#8b0000" : "#333",
              cursor: "pointer", fontFamily: "var(--font-mono)",
            }}>{p}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
