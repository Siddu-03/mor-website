"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* ─── Nav schema ─────────────────────────────────────────────── */
interface NavChild { label: string; href: string; code: string; restricted?: boolean }
interface NavItem  { label: string; href: string; code: string; children?: NavChild[]; accent?: boolean }

const NAV: NavItem[] = [
  {
    label: "Archives", href: "/archives", code: "ARC",
  },
  {
    label: "Departments", href: "/departments", code: "DIV",
    children: [
      { label: "Ritual Analysis Division",     href: "/departments/rituals",          code: "RAD" },
      { label: "Signal Monitoring Unit",        href: "/departments/signals",           code: "SMU" },
      { label: "Archive Recovery Bureau",       href: "/departments/archive-recovery",  code: "ARB" },
      { label: "Entity Observation Dept.",      href: "/departments/entities",          code: "EOD", restricted: true },
    ],
  },
  { label: "Recovered Media",  href: "/media",     code: "MED" },
  { label: "Submit Incident",  href: "/submit",    code: "SUB" },
  { label: "Clearance",        href: "/clearance", code: "CLR" },
  { label: "Classified",       href: "/hidden",    code: "◈",  accent: true },
];

/* ─── MOR Sigil ──────────────────────────────────────────────── */
function MORSigil() {
  return (
    <svg width="40" height="40" viewBox="0 0 42 42" fill="none"
      style={{ flexShrink: 0, animation: "glitch-main 11s infinite" }}>
      <circle cx="21" cy="21" r="20"   stroke="#2a2a2a" strokeWidth="0.5"/>
      <circle cx="21" cy="21" r="14"   stroke="#1e1e1e" strokeWidth="0.5"/>
      <circle cx="21" cy="21" r="3"    fill="#8b0000"   fillOpacity="0.7"/>
      <line x1="21" y1="1"  x2="21" y2="41" stroke="#1e1e1e" strokeWidth="0.5"/>
      <line x1="1"  y1="21" x2="41" y2="21" stroke="#1e1e1e" strokeWidth="0.5"/>
      <line x1="6.5" y1="6.5"  x2="35.5" y2="35.5" stroke="#1a1a1a" strokeWidth="0.5"/>
      <line x1="35.5" y1="6.5" x2="6.5"  y2="35.5" stroke="#1a1a1a" strokeWidth="0.5"/>
      <polygon points="21,5 24.5,15 35,15 26.5,21.5 29.5,32 21,26 12.5,32 15.5,21.5 7,15 17.5,15"
        stroke="#2a0000" fill="none" strokeWidth="0.5"/>
    </svg>
  );
}

/* ─── Dropdown panel ─────────────────────────────────────────── */
function DeptDropdown({ items, visible }: { items: NavChild[]; visible: boolean }) {
  return (
    <div style={{
      position: "absolute",
      top: "calc(100% + 1px)",
      left: 0,
      minWidth: 260,
      background: "#080808",
      border: "1px solid #1e1e1e",
      borderTop: "1px solid #2a0000",
      zIndex: 200,
      opacity: visible ? 1 : 0,
      pointerEvents: visible ? "all" : "none",
      transform: visible ? "translateY(0)" : "translateY(-6px)",
      transition: "opacity 0.18s, transform 0.18s",
    }}>
      {/* dropdown header */}
      <div style={{
        padding: "7px 14px",
        borderBottom: "1px solid #111",
        fontSize: 9,
        color: "#2a2a2a",
        letterSpacing: "0.2em",
        display: "flex",
        justifyContent: "space-between",
      }}>
        <span>MOR DIVISIONS — SELECT</span>
        <span style={{ color: "#1a1a1a" }}>4 UNITS</span>
      </div>
      {items.map((child, i) => (
        <DeptRow key={child.href} child={child} index={i} />
      ))}
      <div style={{
        padding: "6px 14px",
        borderTop: "1px solid #0d0d0d",
        fontSize: 9,
        color: "#1a1a1a",
        letterSpacing: "0.15em",
      }}>
        INTERDEPARTMENTAL ACCESS LOGGED
      </div>
    </div>
  );
}

function DeptRow({ child, index }: { child: NavChild; index: number }) {
  const [hovered, setHovered] = useState(false);
  const path = usePathname();
  const active = path.startsWith(child.href);

  return (
    <Link href={child.href} style={{ textDecoration: "none" }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "9px 14px",
          borderBottom: "1px solid #0d0d0d",
          background: hovered ? "rgba(139,0,0,0.05)" : active ? "rgba(139,0,0,0.03)" : "transparent",
          transition: "background 0.15s",
          cursor: "pointer",
          position: "relative",
        }}
      >
        {/* left accent bar */}
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: 2,
          background: active || hovered ? "#8b0000" : "transparent",
          transition: "background 0.15s",
        }} />
        <span style={{
          fontSize: 8,
          fontFamily: "var(--font-alt)",
          color: child.restricted ? "#4a0000" : active ? "#8b0000" : "#2a2a2a",
          letterSpacing: "0.15em",
          minWidth: 28,
        }}>{child.code}</span>
        <span style={{
          fontSize: 11,
          color: child.restricted ? "#3a1010" : active ? "#8b0000" : hovered ? "#666" : "#3a3a3a",
          letterSpacing: "0.08em",
          transition: "color 0.15s",
          flex: 1,
        }}>{child.label}</span>
        {child.restricted && (
          <span style={{ fontSize: 8, color: "#2a0000", letterSpacing: "0.12em", border: "1px solid #1a0000", padding: "1px 5px" }}>
            RESTRICTED
          </span>
        )}
        {hovered && (
          <span style={{ fontSize: 8, color: "#2a2a2a" }}>→</span>
        )}
      </div>
    </Link>
  );
}

/* ─── Mobile drawer ──────────────────────────────────────────── */
function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const path = usePathname();

  useEffect(() => { onClose(); }, [path]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, zIndex: 150,
          background: "rgba(0,0,0,0.8)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "all" : "none",
          transition: "opacity 0.25s",
        }}
      />
      {/* Drawer */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0,
        width: 280,
        background: "#050505",
        borderLeft: "1px solid #1e1e1e",
        zIndex: 160,
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)",
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
      }}>
        {/* Drawer header */}
        <div style={{
          padding: "14px 16px",
          borderBottom: "1px solid #1a1a1a",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "#080808",
        }}>
          <span style={{ fontSize: 9, color: "#8b0000", letterSpacing: "0.2em" }}>ARCHIVE NAVIGATION</span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#3d3d3d", cursor: "pointer", fontSize: 16, lineHeight: 1 }}>✕</button>
        </div>

        {/* Session info */}
        <div style={{ padding: "10px 16px", borderBottom: "1px solid #0d0d0d", fontSize: 9, color: "#1e1e1e", lineHeight: 2 }}>
          <div>SESSION <span style={{ color: "#2a2a2a" }}>#4419</span></div>
          <div>NODE <span style={{ color: "#2a2a2a" }}>ARCHIVE-7 / ONLINE</span></div>
        </div>

        {/* Nav items */}
        <div style={{ flex: 1 }}>
          {NAV.map(item => (
            <DrawerItem key={item.href} item={item} />
          ))}
        </div>

        <div style={{ padding: "14px 16px", borderTop: "1px solid #0d0d0d", fontSize: 9, color: "#111", letterSpacing: "0.12em" }}>
          THIS SESSION IS BEING MONITORED
        </div>
      </div>
    </>
  );
}

function DrawerItem({ item }: { item: NavItem }) {
  const [expanded, setExpanded] = useState(false);
  const path = usePathname();
  const active = path.startsWith(item.href);

  return (
    <div style={{ borderBottom: "1px solid #0d0d0d" }}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <Link href={item.href} style={{ textDecoration: "none", flex: 1 }}>
          <div style={{
            padding: "12px 16px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: active ? "rgba(139,0,0,0.04)" : "transparent",
          }}>
            <span style={{ fontSize: 8, fontFamily: "var(--font-alt)", color: item.accent ? "#8b0000" : "#2a2a2a", letterSpacing: "0.15em", minWidth: 28 }}>{item.code}</span>
            <span style={{ fontSize: 11, color: item.accent ? "#8b0000" : active ? "#8b0000" : "#555", letterSpacing: "0.1em" }}>{item.label}</span>
          </div>
        </Link>
        {item.children && (
          <button
            onClick={() => setExpanded(e => !e)}
            style={{ background: "none", border: "none", color: "#2a2a2a", cursor: "pointer", padding: "12px 16px", fontSize: 10 }}
          >
            {expanded ? "▲" : "▼"}
          </button>
        )}
      </div>
      {item.children && expanded && (
        <div style={{ background: "#080808", borderTop: "1px solid #0d0d0d" }}>
          {item.children.map(child => (
            <Link key={child.href} href={child.href} style={{ textDecoration: "none" }}>
              <div style={{ padding: "9px 16px 9px 40px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid #0a0a0a" }}>
                <span style={{ fontSize: 8, color: "#1e1e1e", fontFamily: "var(--font-alt)", minWidth: 28 }}>{child.code}</span>
                <span style={{ fontSize: 10, color: child.restricted ? "#2a0000" : "#3a3a3a", letterSpacing: "0.08em" }}>{child.label}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Desktop nav item ───────────────────────────────────────── */
function NavItem({ item }: { item: NavItem }) {
  const [dropOpen, setDropOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const active = path === item.href || path.startsWith(item.href + "/") || (item.children?.some(c => path.startsWith(c.href)) ?? false);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setDropOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const baseColor = item.accent ? "#8b0000" : active ? "#8b0000" : hovered ? "#666" : "#3d3d3d";

  return (
    <div
      ref={ref}
      style={{ position: "relative" }}
      onMouseEnter={() => { setHovered(true); if (item.children) setDropOpen(true); }}
      onMouseLeave={() => { setHovered(false); if (item.children) setDropOpen(false); }}
    >
      <Link
        href={item.href}
        style={{ textDecoration: "none" }}
        onClick={() => item.children && setDropOpen(false)}
      >
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "4px 0",
          cursor: "pointer",
          borderBottom: active ? "1px solid #8b0000" : "1px solid transparent",
          transition: "border-color 0.15s",
        }}>
          {/* Code prefix */}
          <span style={{
            fontSize: 8,
            fontFamily: "var(--font-alt)",
            color: active ? "#8b0000" : "#1e1e1e",
            letterSpacing: "0.15em",
            transition: "color 0.15s",
          }}>{item.code}</span>

          <span style={{
            fontSize: 10,
            color: baseColor,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            transition: "color 0.15s",
          }}>
            {item.label}
          </span>

          {item.children && (
            <span style={{ fontSize: 7, color: hovered ? "#555" : "#1e1e1e", transition: "color 0.15s", marginLeft: 1 }}>
              {dropOpen ? "▲" : "▼"}
            </span>
          )}
        </div>
      </Link>

      {item.children && (
        <DeptDropdown items={item.children} visible={dropOpen} />
      )}
    </div>
  );
}

/* ─── Main header ────────────────────────────────────────────── */
export default function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [glitching, setGlitching] = useState(false);

  // Occasional header glitch
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.3) {
        setGlitching(true);
        setTimeout(() => setGlitching(false), 120);
      }
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <header style={{
        borderBottom: "1px solid #1a1a1a",
        background: "rgba(5,5,5,0.97)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        filter: glitching ? "brightness(1.08) hue-rotate(5deg)" : "none",
        transition: "filter 0.06s",
        backdropFilter: "blur(8px)",
      }}>
        {/* Top bar — identity + status */}
        <div style={{
          padding: "10px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #0d0d0d",
        }}>
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 14, textDecoration: "none" }}>
            <MORSigil />
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <span style={{
                fontFamily: "var(--font-alt)",
                fontSize: 13, fontWeight: 700,
                letterSpacing: "0.18em",
                color: "#c8c8c8",
              }}>M.O.R.</span>
              <span style={{ fontSize: 8, color: "#2a2a2a", letterSpacing: "0.22em", textTransform: "uppercase" }}>
                Ministry of Occult Research
              </span>
            </div>
          </Link>

          {/* Status strip — desktop only */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            fontSize: 9,
            color: "#1e1e1e",
            letterSpacing: "0.14em",
          }}
            className="hide-mobile"
          >
            <span>NODE: <span style={{ color: "#2a2a2a" }}>ARCHIVE-7</span></span>
            <span style={{ color: "#111" }}>|</span>
            <span>SESSION: <span style={{ color: "#2a2a2a" }}>#4419</span></span>
            <span style={{ color: "#111" }}>|</span>
            <span>INTEGRITY: <span style={{ color: "#4a3a00" }}>67%</span></span>
            <span style={{ color: "#111" }}>|</span>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span className="status-dot" />
              <span style={{ color: "#3a3a3a" }}>ONLINE</span>
            </div>
          </div>

          {/* Hamburger — mobile */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="show-mobile"
            style={{
              background: "none", border: "1px solid #1a1a1a",
              color: "#3d3d3d", cursor: "pointer",
              padding: "6px 10px", fontSize: 13,
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.1em",
            }}
          >
            ≡ NAV
          </button>
        </div>

        {/* Nav bar — desktop */}
        <div
          className="hide-mobile"
          style={{
            padding: "0 32px",
            display: "flex",
            alignItems: "center",
            gap: 28,
            height: 38,
            borderBottom: "none",
          }}
        >
          {/* Left label */}
          <div style={{
            fontSize: 8,
            color: "#1a1a1a",
            letterSpacing: "0.2em",
            borderRight: "1px solid #111",
            paddingRight: 20,
            height: "100%",
            display: "flex",
            alignItems: "center",
            flexShrink: 0,
          }}>
            ARCHIVE INDEX
          </div>

          {NAV.map(item => (
            <NavItem key={item.href} item={item} />
          ))}

          {/* Right label */}
          <div style={{
            marginLeft: "auto",
            fontSize: 8,
            color: "#111",
            letterSpacing: "0.14em",
            borderLeft: "1px solid #0d0d0d",
            paddingLeft: 20,
            height: "100%",
            display: "flex",
            alignItems: "center",
            flexShrink: 0,
          }}>
            ACCESS LOGGED
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* Responsive CSS injected here so we avoid a separate stylesheet */}
      <style>{`
        .hide-mobile { display: flex; }
        .show-mobile { display: none; }
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </>
  );
}
