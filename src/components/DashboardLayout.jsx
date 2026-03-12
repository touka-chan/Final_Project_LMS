// src/components/DashboardLayout.jsx
import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
    LayoutDashboard, Layers,
    CreditCard, Bell, Search,
    ChevronRight, Clock, Menu, X,
    Calendar, LogOut,
    Wallet, UserCheck,
    ArrowUpRight, Shield,
    CheckCircle, Clock3, ArrowRight,
    User, TrendingUp, FileText, Zap
} from "lucide-react";
import Swal from "sweetalert2";
import ezLoanLogo from "../assets/logo.jpg";

export const API = "http://localhost:5000/api/auth";

export const NAV_ITEMS = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/home", id: "dashboard" },
    { icon: FileText, label: "My Loans", path: "/my-loans", id: "my-loans" },
    { icon: Wallet, label: "My Payments", path: "/my-payments", id: "my-payments" },
    { icon: Layers, label: "Loan Types", path: "/loan-types", id: "loan-types" },
];

export const USER_LOANS = [
    { id: "LN-2026-001", type: "Personal Loan", amount: "₱50,000", status: "Active", dateApplied: "Mar 01, 2026", nextPayment: "Apr 01, 2026", remainingBalance: "₱35,000", interestRate: "5.5%", term: "12 months", progress: 42 },
    { id: "LN-2026-002", type: "Business Loan", amount: "₱200,000", status: "Pending", dateApplied: "Feb 28, 2026", nextPayment: "—", remainingBalance: "₱200,000", interestRate: "7.2%", term: "24 months", progress: 0 },
];

export const PAYMENT_SCHEDULE = [
    { dueDate: "Apr 01, 2026", amount: "₱4,850", status: "Upcoming" },
    { dueDate: "May 01, 2026", amount: "₱4,850", status: "Scheduled" },
    { dueDate: "Jun 01, 2026", amount: "₱4,850", status: "Scheduled" },
];

export const TRANSACTIONS = [
    { date: "Mar 01, 2026", description: "Loan Disbursement", amount: "+₱50,000", type: "credit", status: "Completed" },
    { date: "Feb 15, 2026", description: "Monthly Payment", amount: "-₱4,850", type: "debit", status: "Completed" },
    { date: "Jan 15, 2026", description: "Monthly Payment", amount: "-₱4,850", type: "debit", status: "Completed" },
    { date: "Dec 15, 2025", description: "Monthly Payment", amount: "-₱4,850", type: "debit", status: "Completed" },
    { date: "Nov 15, 2025", description: "Monthly Payment", amount: "-₱4,850", type: "debit", status: "Completed" },
];

export const C = {
    bg: "#f4f6f5",
    sidebar: "#152515",
    sidebarAccent: "#1e3a1e",
    green: "#2d7a2d",
    greenLight: "#4a9e4a",
    greenSoft: "rgba(45,122,45,.1)",
    greenBorder: "rgba(45,122,45,.22)",
    white: "#ffffff",
    border: "#e8ede8",
    text: "#1a2e1a",
    muted: "#7a9a7a",
    label: "#3a5a3a",
    warning: "#c47a00",
    danger: "#c42d2d",
    card: "#ffffff",
    info: "#2563eb",
    infoLight: "#eff4ff",
    heroStart: "#152515",
    heroEnd: "#2a4a2a",
};

/* ─── BADGE ─── */
export function Badge({ status }) {
    const map = {
        Active: { bg: "#e6f4e6", color: "#2d7a2d", icon: CheckCircle },
        Pending: { bg: "#fff8e1", color: "#b36b00", icon: Clock3 },
        Completed: { bg: "#e6f4e6", color: "#2d7a2d", icon: CheckCircle },
        Upcoming: { bg: "#eff4ff", color: "#2563eb", icon: Clock3 },
        Scheduled: { bg: "#f3f4f6", color: "#6b7280", icon: Clock },
        credit: { bg: "#e6f4e6", color: "#2d7a2d", icon: ArrowUpRight },
        debit: { bg: "#fde8e8", color: "#c42d2d", icon: ArrowRight },
    };
    const s = map[status] || { bg: "#f3f4f6", color: "#6b7280", icon: Clock };
    const Icon = s.icon;
    return (
        <span style={{ fontSize: ".68rem", fontWeight: 700, color: s.color, background: s.bg, padding: "3px 10px", borderRadius: 20, whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: 4, letterSpacing: ".01em" }}>
            <Icon size={10} />{status}
        </span>
    );
}

/* ─── PROGRESS BAR ─── */
export function ProgressBar({ progress, color = C.green }) {
    return (
        <div style={{ width: "100%", height: 6, background: "#dceadc", borderRadius: 99, overflow: "hidden" }}>
            <div style={{ width: `${progress}%`, height: "100%", background: `linear-gradient(90deg, ${color}, ${color}cc)`, borderRadius: 99, transition: "width .8s cubic-bezier(.16,1,.3,1)", boxShadow: `0 0 8px ${color}44` }} />
        </div>
    );
}

/* ─── STAT CARD ─── */
export function StatCard({ icon: Icon, label, value, sub, color, trend }) {
    const [hovered, setHovered] = useState(false);
    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{ background: C.card, borderRadius: 16, border: `1px solid ${hovered ? color + "44" : C.border}`, padding: "1.3rem 1.4rem", display: "flex", flexDirection: "column", gap: ".9rem", boxShadow: hovered ? `0 6px 20px ${color}14` : "0 1px 4px rgba(0,0,0,.04)", transition: "all .22s ease", cursor: "default" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ width: 40, height: 40, borderRadius: 11, background: `${color}12`, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${color}20` }}>
                    <Icon size={18} color={color} />
                </div>
                {trend && (
                    <span style={{ fontSize: ".67rem", fontWeight: 700, color: "#2d7a2d", background: "rgba(45,122,45,.1)", padding: "3px 9px", borderRadius: 20, display: "flex", alignItems: "center", gap: 3 }}>
                        <TrendingUp size={9} />{trend}
                    </span>
                )}
            </div>
            <div>
                <p style={{ fontSize: "1.6rem", fontWeight: 800, color: C.text, lineHeight: 1, fontFamily: "'DM Sans',sans-serif", letterSpacing: "-.03em" }}>{value}</p>
                <p style={{ fontSize: ".77rem", fontWeight: 600, color: C.label, marginTop: 5 }}>{label}</p>
                {sub && <p style={{ fontSize: ".69rem", color: C.muted, marginTop: 2 }}>{sub}</p>}
            </div>
        </div>
    );
}

/* ─── DARK CARD HEADER ─── */
export function DarkCardHeader({ icon: Icon, tag, title, subtitle, action }) {
    return (
        <div style={{
            background: `linear-gradient(135deg, ${C.heroStart} 0%, ${C.heroEnd} 100%)`,
            borderRadius: "14px 14px 0 0",
            padding: "1.25rem 1.5rem",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
        }}>
            <div style={{ position: "absolute", top: -18, right: -18, width: 80, height: 80, borderRadius: "50%", background: "rgba(45,122,45,.18)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: -14, left: "55%", width: 60, height: 60, borderRadius: "50%", background: "rgba(45,122,45,.08)", pointerEvents: "none" }} />

            <div style={{ position: "relative", zIndex: 1 }}>
                {tag && (
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(45,122,45,.3)", border: "1px solid rgba(45,122,45,.5)", borderRadius: 20, padding: "2px 10px", marginBottom: ".5rem" }}>
                        {Icon && <Icon style={{ width: 10, height: 10, color: "#9de89d" }} />}
                        <span style={{ fontSize: ".62rem", fontWeight: 700, color: "#9de89d", letterSpacing: ".07em", textTransform: "uppercase" }}>{tag}</span>
                    </div>
                )}
                <h3 style={{ fontFamily: "'Lora',serif", fontSize: "1rem", fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>{title}</h3>
                {subtitle && <p style={{ fontSize: ".75rem", color: "rgba(255,255,255,.5)", marginTop: ".25rem" }}>{subtitle}</p>}
            </div>

            {action && (
                <div style={{ position: "relative", zIndex: 1 }}>
                    {action}
                </div>
            )}
        </div>
    );
}

/* ─── DASHBOARD LAYOUT ─── */
export default function DashboardLayout({ children, activePageId, hideProfileIcon = false, hideSearchBar = false, headerAction }) {
    const navigate = useNavigate();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(() => {
        const s = localStorage.getItem("sidebarOpen");
        return s !== null ? JSON.parse(s) : true;
    });
    const [notifOpen, setNotifOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [userLoading, setUserLoading] = useState(true);
    const hoverTimeoutRef = useRef(null);

    useEffect(() => { localStorage.setItem("sidebarOpen", JSON.stringify(sidebarOpen)); }, [sidebarOpen]);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const userId = localStorage.getItem("userId");
                if (!token || !userId) { navigate("/login"); return; }
                const res = await fetch(`${API}/profile/${userId}`, { headers: { Authorization: `Bearer ${token}` } });
                if (!res.ok) { localStorage.removeItem("token"); localStorage.removeItem("userId"); navigate("/login"); return; }
                const data = await res.json();
                setCurrentUser(data.user);
            } catch (err) { console.error(err); }
            finally { setUserLoading(false); }
        };
        fetchUser();
    }, [navigate]);

    const fullName = currentUser ? [currentUser.firstName, currentUser.lastName].filter(Boolean).join(" ") : "—";
    const initials = currentUser ? [(currentUser.firstName || "")[0], (currentUser.lastName || "")[0]].filter(Boolean).join("").toUpperCase() : "—";

    const handleMouseEnterProfile = () => { clearTimeout(hoverTimeoutRef.current); setProfileOpen(true); };
    const handleMouseLeaveProfile = () => { hoverTimeoutRef.current = setTimeout(() => setProfileOpen(false), 150); };

    const handleLogout = async () => {
        const result = await Swal.fire({
            title: "Logging out?",
            html: `<p style="font-size:.9rem;color:#6b7280;">Are you sure you want to sign out?</p>`,
            icon: "warning", showCancelButton: true, confirmButtonText: "Yes, log out", cancelButtonText: "Cancel",
            confirmButtonColor: C.green, reverseButtons: true, allowOutsideClick: false,
            customClass: { popup: "swal-popup", title: "swal-title", confirmButton: "swal-confirm" },
        });
        if (!result.isConfirmed) return;
        try {
            const token = localStorage.getItem("token");
            if (token) await fetch(`${API}/logout`, { method: "POST", headers: { Authorization: `Bearer ${token}` } });
        } catch (_) { }
        ["token", "userId", "isLoggedIn", "userRole"].forEach(k => localStorage.removeItem(k));
        await Swal.fire({ title: "Logged out!", icon: "success", confirmButtonText: "Back to Login", confirmButtonColor: C.green, allowOutsideClick: false, customClass: { popup: "swal-popup", title: "swal-title", confirmButton: "swal-confirm" } });
        navigate("/login");
    };

    const currentPageId = activePageId || NAV_ITEMS.find(n => n.path === location.pathname)?.id || "dashboard";

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Lora:wght@500;600&family=Outfit:wght@300;400;500;600;700&family=DM+Sans:wght@500;700;800&display=swap');
                *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
                body{font-family:'Outfit',sans-serif;background:${C.bg};color:${C.text}}
                ::selection{background:${C.green};color:#fff}
                ::-webkit-scrollbar{width:4px;height:4px}
                ::-webkit-scrollbar-track{background:transparent}
                ::-webkit-scrollbar-thumb{background:#c4d4c4;border-radius:99px}
                @keyframes spin{to{transform:rotate(360deg)}}
                @keyframes dropIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
                .swal-popup{border-radius:16px!important;font-family:'Outfit',sans-serif!important;padding:2rem!important}
                .swal-title{font-family:'Lora',serif!important;font-size:1.3rem!important;color:${C.text}!important}
                .swal-confirm{font-family:'Outfit',sans-serif!important;font-weight:600!important;border-radius:8px!important}
            `}</style>

            <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: C.bg }}>

                {/* ══ SIDEBAR ══ */}
                <aside style={{ width: sidebarOpen ? 228 : 64, minWidth: sidebarOpen ? 228 : 64, background: C.sidebar, display: "flex", flexDirection: "column", transition: "width .3s cubic-bezier(.16,1,.3,1),min-width .3s", overflow: "hidden", zIndex: 30, boxShadow: "2px 0 12px rgba(0,0,0,.15)" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "0 1rem", borderBottom: "1px solid rgba(255,255,255,.07)", height: 72, overflow: "hidden", flexShrink: 0 }}>
                        {sidebarOpen ? (
                            <img src={ezLoanLogo} alt="EzLoan" style={{ height: 48, width: "auto", objectFit: "contain" }} />
                        ) : (
                            <div style={{ width: 34, height: 34, borderRadius: 9, background: "rgba(232,223,192,.1)", border: "1px solid rgba(232,223,192,.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <span style={{ fontFamily: "'Georgia',serif", fontSize: ".88rem", fontWeight: 700, fontStyle: "italic", color: "#e8dfc0" }}>Ez</span>
                            </div>
                        )}
                    </div>

                    <nav style={{ flex: 1, padding: ".6rem .5rem", display: "flex", flexDirection: "column", gap: 2, overflowY: "auto" }}>
                        {sidebarOpen && <p style={{ fontSize: ".57rem", fontWeight: 700, color: "rgba(255,255,255,.2)", letterSpacing: ".13em", textTransform: "uppercase", padding: "8px 12px 4px" }}>Navigation</p>}
                        {NAV_ITEMS.map(({ icon: Icon, label, path, id }) => {
                            const active = currentPageId === id;
                            return (
                                <button key={id} onClick={() => navigate(path)}
                                    style={{ display: "flex", alignItems: "center", gap: 10, padding: sidebarOpen ? "9px 12px" : "10px", justifyContent: sidebarOpen ? "flex-start" : "center", borderRadius: 9, border: "none", cursor: "pointer", background: active ? "rgba(255,255,255,.1)" : "transparent", color: active ? "#fff" : "rgba(255,255,255,.4)", fontFamily: "'Outfit',sans-serif", fontSize: ".83rem", fontWeight: active ? 600 : 400, transition: "all .18s", width: "100%", whiteSpace: "nowrap", position: "relative" }}
                                    onMouseEnter={e => { if (!active) { e.currentTarget.style.background = "rgba(255,255,255,.06)"; e.currentTarget.style.color = "rgba(255,255,255,.75)"; } }}
                                    onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,.4)"; } }}>
                                    {active && <span style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", width: 3, height: 18, borderRadius: "0 3px 3px 0", background: "#7dda7d" }} />}
                                    <Icon size={15} style={{ flexShrink: 0 }} />
                                    {sidebarOpen && label}
                                </button>
                            );
                        })}
                    </nav>

                    <div style={{ padding: ".5rem", borderTop: "1px solid rgba(255,255,255,.07)" }}>
                        <button onClick={() => setSidebarOpen(!sidebarOpen)}
                            style={{ display: "flex", alignItems: "center", gap: 9, padding: sidebarOpen ? "8px 12px" : "9px", justifyContent: sidebarOpen ? "flex-start" : "center", borderRadius: 9, border: "none", cursor: "pointer", background: "transparent", color: "rgba(255,255,255,.27)", fontFamily: "'Outfit',sans-serif", fontSize: ".77rem", width: "100%", transition: "all .18s" }}
                            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,.06)"; e.currentTarget.style.color = "rgba(255,255,255,.65)"; }}
                            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,.27)"; }}>
                            {sidebarOpen ? <><X size={13} style={{ flexShrink: 0 }} /> Collapse</> : <Menu size={13} />}
                        </button>
                    </div>
                </aside>

                {/* ══ MAIN ══ */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

                    <header style={{ height: 62, background: C.white, borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 1.75rem", gap: "1rem", flexShrink: 0, zIndex: 20, boxShadow: "0 1px 6px rgba(0,0,0,.04)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span style={{ fontSize: ".72rem", color: C.muted, fontStyle: "italic", fontFamily: "'Georgia',serif", fontWeight: 700 }}>EzLoan</span>
                            <ChevronRight size={11} color="#c0d0c0" />
                            <span style={{ fontSize: ".74rem", fontWeight: 700, color: C.text }}>{NAV_ITEMS.find(n => n.id === currentPageId)?.label || "Dashboard"}</span>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: ".6rem" }}>
                            {headerAction && headerAction}
                            {!hideSearchBar && (
                                <div style={{ position: "relative" }}>
                                    <Search size={13} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: C.muted, pointerEvents: "none" }} />
                                    <input placeholder="Search transactions…"
                                        style={{ padding: "7px 12px 7px 30px", borderRadius: 9, border: `1.5px solid ${C.border}`, fontSize: ".77rem", fontFamily: "'Outfit',sans-serif", outline: "none", width: 210, color: C.text, background: C.bg, transition: "all .2s" }}
                                        onFocus={e => { e.target.style.borderColor = C.green; e.target.style.background = C.white; e.target.style.boxShadow = "0 0 0 3px rgba(45,122,45,.08)"; }}
                                        onBlur={e => { e.target.style.borderColor = C.border; e.target.style.background = C.bg; e.target.style.boxShadow = "none"; }} />
                                </div>
                            )}

                            <div style={{ position: "relative" }}>
                                <button onClick={() => setNotifOpen(!notifOpen)}
                                    style={{ width: 36, height: 36, borderRadius: 9, border: `1.5px solid ${notifOpen ? C.green : C.border}`, background: C.white, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", transition: "all .15s" }}
                                    onMouseEnter={e => e.currentTarget.style.borderColor = C.green}
                                    onMouseLeave={e => { if (!notifOpen) e.currentTarget.style.borderColor = C.border; }}>
                                    <Bell size={15} color={C.label} />
                                    <span style={{ position: "absolute", top: 8, right: 8, width: 6, height: 6, borderRadius: "50%", background: C.danger, border: "1.5px solid #fff" }} />
                                </button>
                                {notifOpen && (
                                    <div style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, width: 300, background: C.white, borderRadius: 14, border: `1px solid ${C.border}`, boxShadow: "0 16px 48px rgba(0,0,0,.1)", zIndex: 50, overflow: "hidden", animation: "dropIn .18s ease" }}>
                                        <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                            <span style={{ fontSize: ".82rem", fontWeight: 700, color: C.text }}>Notifications</span>
                                            <span style={{ fontSize: ".7rem", color: C.green, fontWeight: 600, cursor: "pointer" }}>Mark all read</span>
                                        </div>
                                        {[
                                            { text: "Payment of ₱4,850 due in 3 days", time: "2h ago", dot: C.warning },
                                            { text: "Loan application status updated", time: "1d ago", dot: C.green },
                                            { text: "New loan offers available", time: "2d ago", dot: C.info },
                                        ].map((n, i) => (
                                            <div key={i} style={{ padding: "11px 16px", display: "flex", gap: 10, alignItems: "flex-start", borderBottom: i < 2 ? `1px solid ${C.border}` : "none", cursor: "pointer", transition: "background .15s" }}
                                                onMouseEnter={e => e.currentTarget.style.background = C.bg}
                                                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                                                <span style={{ width: 7, height: 7, borderRadius: "50%", background: n.dot, marginTop: 5, flexShrink: 0 }} />
                                                <div>
                                                    <p style={{ fontSize: ".78rem", color: C.label, fontWeight: 500 }}>{n.text}</p>
                                                    <p style={{ fontSize: ".66rem", color: C.muted, marginTop: 2 }}>{n.time}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {!hideProfileIcon && (
                                <div style={{ position: "relative" }} onMouseEnter={handleMouseEnterProfile} onMouseLeave={handleMouseLeaveProfile}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 10px 4px 4px", borderRadius: 10, border: `1.5px solid ${profileOpen ? C.green : C.border}`, background: C.white, cursor: "default", transition: "all .18s", boxShadow: profileOpen ? "0 0 0 3px rgba(45,122,45,.08)" : "none" }}>
                                        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#2d7a2d,#4a9e4a)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                            {userLoading
                                                ? <span style={{ width: 11, height: 11, borderRadius: "50%", border: "2px solid rgba(255,255,255,.3)", borderTopColor: "#fff", animation: "spin .7s linear infinite", display: "block" }} />
                                                : <span style={{ fontSize: ".65rem", fontWeight: 800, color: "#fff" }}>{initials}</span>}
                                        </div>
                                        <div>
                                            <p style={{ fontSize: ".73rem", fontWeight: 700, color: C.text, lineHeight: 1 }}>{userLoading ? "Loading…" : fullName}</p>
                                            <p style={{ fontSize: ".61rem", color: C.muted, marginTop: 1 }}>Borrower</p>
                                        </div>
                                        <div style={{ width: 1, height: 18, background: C.border, marginLeft: 2 }} />
                                        <button onClick={handleLogout} title="Log out"
                                            style={{ background: "none", border: "none", cursor: "pointer", padding: "2px 3px", borderRadius: 5, color: C.muted, display: "flex", transition: "color .15s" }}
                                            onMouseEnter={e => e.currentTarget.style.color = C.danger}
                                            onMouseLeave={e => e.currentTarget.style.color = C.muted}>
                                            <LogOut size={13} />
                                        </button>
                                    </div>

                                    {profileOpen && (
                                        <div style={{ position: "absolute", top: "calc(100% + 6px)", right: 0, width: 205, background: C.white, borderRadius: 13, border: `1px solid ${C.border}`, boxShadow: "0 16px 48px rgba(0,0,0,.12)", zIndex: 50, overflow: "hidden", animation: "dropIn .18s ease" }}
                                            onMouseEnter={handleMouseEnterProfile} onMouseLeave={handleMouseLeaveProfile}>
                                            <div style={{ padding: "10px 13px", background: C.sidebar }}>
                                                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                                                    <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg,#2d7a2d,#4a9e4a)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                                        <span style={{ fontSize: ".65rem", fontWeight: 800, color: "#fff" }}>{initials}</span>
                                                    </div>
                                                    <div style={{ overflow: "hidden" }}>
                                                        <p style={{ fontSize: ".75rem", fontWeight: 600, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{fullName}</p>
                                                        <p style={{ fontSize: ".61rem", color: "rgba(255,255,255,.4)", marginTop: 1 }}>Borrower</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div style={{ padding: ".3rem" }}>
                                                {[
                                                    { icon: User, label: "My Profile", fn: () => navigate("/profile") },
                                                    { icon: Shield, label: "Verification", fn: () => navigate("/verify") },
                                                ].map(({ icon: Icon, label, fn }, i) => (
                                                    <button key={i} onClick={fn}
                                                        style={{ width: "100%", display: "flex", alignItems: "center", gap: 9, padding: "7px 10px", borderRadius: 7, border: "none", cursor: "pointer", background: "transparent", fontFamily: "'Outfit',sans-serif", fontSize: ".79rem", color: C.text, transition: "all .15s", textAlign: "left" }}
                                                        onMouseEnter={e => { e.currentTarget.style.background = C.greenSoft; e.currentTarget.style.color = C.green; }}
                                                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.text; }}>
                                                        <Icon size={13} style={{ flexShrink: 0 }} />{label}
                                                    </button>
                                                ))}
                                            </div>
                                            <div style={{ height: 1, background: C.border }} />
                                            <div style={{ padding: ".3rem" }}>
                                                <button onClick={handleLogout}
                                                    style={{ width: "100%", display: "flex", alignItems: "center", gap: 9, padding: "7px 10px", borderRadius: 7, border: "none", cursor: "pointer", background: "transparent", fontFamily: "'Outfit',sans-serif", fontSize: ".79rem", color: C.danger, transition: "background .15s", textAlign: "left" }}
                                                    onMouseEnter={e => e.currentTarget.style.background = "#fde8e8"}
                                                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                                                    <LogOut size={13} style={{ flexShrink: 0 }} /> Sign Out
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </header>

                    <main style={{ flex: 1, overflowY: "auto", padding: "1.5rem 1.75rem" }}>
                        {typeof children === "function" ? children({ currentUser, userLoading, navigate }) : children}
                    </main>
                </div>
            </div>
        </>
    );
}
