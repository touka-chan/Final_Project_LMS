// src/pages/HomePage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    CreditCard, Clock,
    Calendar,
    Wallet, UserCheck,
    ArrowUpRight,
    Award, Phone, MessageCircle,
    Home, Briefcase, Car, GraduationCap,
    CheckCircle, Clock3, ArrowRight,
    FileText, Zap
} from "lucide-react";
import DashboardLayout, {
    C, Badge, ProgressBar, StatCard, DarkCardHeader,
    USER_LOANS, PAYMENT_SCHEDULE, TRANSACTIONS
} from "../components/DashboardLayout";

const LOAN_PRODUCTS = [
    { icon: UserCheck, name: "Personal Loan", interest: "5.5%", amount: "Up to ₱500,000", term: "6–24 months", color: "#2d7a2d", popular: true },
    { icon: Briefcase, name: "Business Loan", interest: "7.2%", amount: "Up to ₱2,000,000", term: "12–36 months", color: "#2563eb", popular: false },
    { icon: Home, name: "Housing Loan", interest: "4.8%", amount: "Up to ₱5,000,000", term: "12–60 months", color: "#7c3aed", popular: false },
    { icon: Car, name: "Auto Loan", interest: "6.1%", amount: "Up to ₱1,500,000", term: "12–48 months", color: "#c47a00", popular: false },
    { icon: GraduationCap, name: "Education Loan", interest: "4.2%", amount: "Up to ₱300,000", term: "6–24 months", color: "#c42d2d", popular: false },
];

/* ─── LOAN PRODUCT CARD ─── */
function LoanProductCard({ product }) {
    const Icon = product.icon;
    const [hovered, setHovered] = useState(false);
    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{ background: C.card, borderRadius: 16, border: `1.5px solid ${hovered ? product.color : C.border}`, padding: "1.25rem", display: "flex", flexDirection: "column", gap: ".85rem", position: "relative", transition: "all .22s ease", cursor: "pointer", boxShadow: hovered ? `0 10px 28px ${product.color}1a` : "0 1px 4px rgba(0,0,0,.04)", transform: hovered ? "translateY(-4px)" : "none" }}>
            {product.popular && (
                <span style={{ position: "absolute", top: -9, right: 14, background: `linear-gradient(135deg, ${C.green}, ${C.greenLight})`, color: "#fff", fontSize: ".6rem", fontWeight: 700, padding: "2px 10px", borderRadius: 20, letterSpacing: ".05em", textTransform: "uppercase", boxShadow: "0 2px 8px rgba(45,122,45,.35)" }}>Popular</span>
            )}
            <div style={{ width: 44, height: 44, borderRadius: 12, background: `${product.color}12`, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${product.color}20` }}>
                <Icon size={20} color={product.color} />
            </div>
            <div>
                <h3 style={{ fontSize: ".93rem", fontWeight: 700, color: C.text }}>{product.name}</h3>
                <p style={{ fontSize: ".73rem", color: C.muted, marginTop: 2 }}>{product.interest} interest rate</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: ".3rem", flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".71rem", padding: "3px 0" }}>
                    <span style={{ color: C.muted }}>Max Amount</span>
                    <span style={{ fontWeight: 700, color: C.text }}>{product.amount}</span>
                </div>
                <div style={{ height: 1, background: C.border }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".71rem", padding: "3px 0" }}>
                    <span style={{ color: C.muted }}>Term</span>
                    <span style={{ fontWeight: 700, color: C.text }}>{product.term}</span>
                </div>
            </div>
            <button style={{ width: "100%", padding: "9px", borderRadius: 9, border: `1.5px solid ${product.color}`, background: hovered ? product.color : "transparent", color: hovered ? "#fff" : product.color, fontSize: ".79rem", fontWeight: 700, cursor: "pointer", transition: "all .22s", letterSpacing: ".01em" }}>
                Apply Now
            </button>
        </div>
    );
}

/* ─── ROOT ─── */
export default function HomePage() {
    const navigate = useNavigate();

    return (
        <DashboardLayout activePageId="dashboard">
            {({ currentUser, userLoading }) => {
                return (
                    <UserDashboard
                        userName={currentUser?.firstName || "User"}
                        userLoading={userLoading}
                        navigate={navigate}
                    />
                );
            }}
        </DashboardLayout>
    );
}

/* ─── USER DASHBOARD ─── */
function UserDashboard({ userName, userLoading, navigate }) {
    const [visible, setVisible] = useState(false);
    const [showAllLoans, setShowAllLoans] = useState(false);
    useEffect(() => { const t = setTimeout(() => setVisible(true), 80); return () => clearTimeout(t); }, []);

    const fade = (d = 0) => ({
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: `opacity .45s ease ${d}ms, transform .5s cubic-bezier(.16,1,.3,1) ${d}ms`,
    });

    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    const activeLoans = USER_LOANS.filter(l => l.status === "Active").length;
    const totalBorrowed = USER_LOANS.reduce((s, l) => s + parseInt(l.amount.replace(/[₱,]/g, "")), 0);

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.6rem", maxWidth: 1220 }}>

            {/* ══ HERO BANNER ══ */}
            <div style={{
                ...fade(0),
                background: `linear-gradient(135deg, ${C.heroStart} 0%, ${C.heroEnd} 55%, #2d5a2d 100%)`,
                borderRadius: 20,
                padding: "2rem 2.25rem",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "0 8px 32px rgba(21,37,21,.18)",
                gap: "1rem",
            }}>
                <div style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(45,122,45,.15)", pointerEvents: "none" }} />
                <div style={{ position: "absolute", bottom: -25, left: "38%", width: 120, height: 120, borderRadius: "50%", background: "rgba(45,122,45,.08)", pointerEvents: "none" }} />
                <div style={{ position: "absolute", top: "50%", right: "28%", transform: "translateY(-50%)", width: 1, height: "60%", background: "rgba(255,255,255,.05)", pointerEvents: "none" }} />

                <div style={{ position: "relative", zIndex: 1 }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(45,122,45,.3)", border: "1px solid rgba(45,122,45,.5)", borderRadius: 20, padding: "3px 12px", marginBottom: ".7rem" }}>
                        <LayoutDashboard style={{ width: 11, height: 11, color: "#9de89d" }} />
                        <span style={{ fontSize: ".62rem", fontWeight: 700, color: "#9de89d", letterSpacing: ".08em", textTransform: "uppercase" }}>Dashboard Overview</span>
                    </div>
                    <h1 style={{ fontFamily: "'Lora',serif", fontSize: "1.65rem", fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>
                        {greeting}, {userLoading ? "…" : userName}!
                    </h1>
                    <p style={{ fontSize: ".83rem", color: "rgba(255,255,255,.5)", marginTop: ".45rem", maxWidth: 440, lineHeight: 1.65 }}>
                        Welcome back to your financial hub. You have{" "}
                        <strong style={{ color: "#9de89d" }}>{activeLoans} active loan{activeLoans !== 1 ? "s" : ""}</strong>{" "}
                        and a scheduled payment coming up soon.
                    </p>
                </div>

                <div style={{ position: "relative", zIndex: 1, flexShrink: 0 }}>
                    <button
                        onClick={() => navigate("/loan-types")}
                        style={{ display: "flex", alignItems: "center", gap: 8, padding: "11px 22px", borderRadius: 11, border: "none", background: "#fff", color: C.green, fontFamily: "'Outfit',sans-serif", fontSize: ".83rem", fontWeight: 700, cursor: "pointer", transition: "all .2s", boxShadow: "0 4px 14px rgba(0,0,0,.14)", whiteSpace: "nowrap" }}
                        onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,.18)"; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 14px rgba(0,0,0,.14)"; }}>
                        <Zap size={14} /> Apply for New Loan
                    </button>
                </div>
            </div>

            {/* ══ STAT CARDS ══ */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1.1rem", ...fade(60) }}>
                <StatCard icon={Wallet} label="Total Borrowed" value={`₱${(totalBorrowed / 1000).toFixed(1)}K`} sub="Across all loans" color={C.green} />
                <StatCard icon={CreditCard} label="Active Loans" value={String(activeLoans)} sub={`${USER_LOANS.length} total`} color="#2563eb" />
                <StatCard icon={Calendar} label="Next Payment" value={USER_LOANS[0]?.nextPayment || "None"} sub={USER_LOANS[0]?.amount} color="#7c3aed" />
                <StatCard icon={Award} label="Credit Score" value="720" sub="Good standing" color="#c47a00" trend="+15 pts" />
            </div>

            {/* ══ MAIN GRID: Loans + Payments ══ */}
            <div style={{ display: "grid", gridTemplateColumns: "1.65fr 1fr", gap: "1.4rem", ...fade(120) }}>

                {/* LEFT: Active Loans */}
                <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,.04)" }}>
                    <div style={{ padding: "1.25rem", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 32, height: 32, borderRadius: 10, background: "rgba(45,122,45,.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <CreditCard size={16} color={C.green} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: C.text, fontFamily: "'DM Sans',sans-serif" }}>My Active Loans</h3>
                                <p style={{ fontSize: ".75rem", color: C.muted, marginTop: 1 }}>Track repayment progress and manage your loans</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setShowAllLoans(!showAllLoans)}
                            style={{ fontSize: ".78rem", fontWeight: 600, color: C.green, background: C.greenSoft, border: "none", borderRadius: 8, padding: "6px 14px", cursor: "pointer", transition: "all .18s", whiteSpace: "nowrap" }}
                            onMouseEnter={e => { e.currentTarget.style.background = C.greenBorder; }}
                            onMouseLeave={e => { e.currentTarget.style.background = C.greenSoft; }}>
                            {showAllLoans ? "Show Less" : "View All"}
                        </button>
                    </div>
                    <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                        {(showAllLoans ? USER_LOANS : USER_LOANS.filter(l => l.status === "Active")).map((loan, idx) => (
                            <div key={idx} style={{ borderRadius: 12, border: `1px solid ${C.border}`, overflow: "hidden" }}>
                                <div style={{ height: 3, background: loan.status === "Active" ? `linear-gradient(90deg, ${C.green}, ${C.greenLight})` : `linear-gradient(90deg, #c47a00, #e09a00)` }} />
                                <div style={{ padding: "1.1rem 1.25rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                                        <div>
                                            <p style={{ fontSize: ".6rem", color: C.muted, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>#{loan.id}</p>
                                            <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: C.text, marginTop: 3, fontFamily: "'DM Sans',sans-serif" }}>{loan.type}</h3>
                                        </div>
                                        <Badge status={loan.status} />
                                    </div>

                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: ".6rem" }}>
                                        {[
                                            { label: "Amount", value: loan.amount, color: C.green, large: true },
                                            { label: "Rate", value: loan.interestRate, color: C.text, large: true },
                                            { label: "Term", value: loan.term, color: C.text, large: false },
                                        ].map((item, i) => (
                                            <div key={i} style={{ background: C.bg, borderRadius: 9, padding: ".65rem .75rem" }}>
                                                <p style={{ fontSize: ".58rem", color: C.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 4 }}>{item.label}</p>
                                                <p style={{ fontSize: item.large ? "1.05rem" : ".9rem", fontWeight: 800, color: item.color, fontFamily: "'DM Sans',sans-serif" }}>{item.value}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {loan.status === "Active" && (
                                        <>
                                            <div>
                                                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".45rem" }}>
                                                    <span style={{ fontSize: ".7rem", color: C.muted, fontWeight: 500 }}>Repayment Progress</span>
                                                    <span style={{ fontSize: ".7rem", fontWeight: 700, color: C.green }}>{loan.progress}% paid</span>
                                                </div>
                                                <ProgressBar progress={loan.progress} />
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: ".85rem", borderTop: `1px solid ${C.border}` }}>
                                                <div>
                                                    <p style={{ fontSize: ".6rem", color: C.muted, textTransform: "uppercase", letterSpacing: ".06em", fontWeight: 700 }}>Remaining</p>
                                                    <p style={{ fontSize: ".95rem", fontWeight: 700, color: C.text, marginTop: 3 }}>{loan.remainingBalance}</p>
                                                </div>
                                                <div style={{ textAlign: "right" }}>
                                                    <p style={{ fontSize: ".6rem", color: C.muted, textTransform: "uppercase", letterSpacing: ".06em", fontWeight: 700 }}>Next Payment</p>
                                                    <p style={{ fontSize: ".95rem", fontWeight: 700, color: C.text, marginTop: 3 }}>{loan.nextPayment}</p>
                                                </div>
                                            </div>
                                            <button
                                                style={{ width: "100%", padding: "10px", borderRadius: 9, border: `1.5px solid ${C.green}`, background: "transparent", color: C.green, fontSize: ".82rem", fontWeight: 700, cursor: "pointer", transition: "all .2s", letterSpacing: ".01em" }}
                                                onMouseEnter={e => { e.currentTarget.style.background = C.green; e.currentTarget.style.color = "#fff"; e.currentTarget.style.boxShadow = `0 4px 12px ${C.green}33`; }}
                                                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.green; e.currentTarget.style.boxShadow = "none"; }}>
                                                Make a Payment
                                            </button>
                                        </>
                                    )}

                                    {loan.status === "Pending" && (
                                        <div style={{ background: C.infoLight, borderRadius: 9, padding: ".85rem 1rem", display: "flex", alignItems: "flex-start", gap: 10, border: `1px solid rgba(37,99,235,.12)` }}>
                                            <Clock3 size={14} color={C.info} style={{ marginTop: 1, flexShrink: 0 }} />
                                            <p style={{ fontSize: ".78rem", color: C.info, fontWeight: 500, lineHeight: 1.55 }}>Application under review — we'll notify you within 2–3 business days.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT: Payments + Transactions */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}>

                    {/* Upcoming Payments */}
                    <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,.04)" }}>
                        <div style={{ padding: "1.25rem 1.25rem 0", display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 32, height: 32, borderRadius: 10, background: "rgba(45,122,45,.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Calendar size={16} color={C.green} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: C.text, fontFamily: "'DM Sans',sans-serif" }}>Upcoming Payments</h3>
                                <p style={{ fontSize: ".75rem", color: C.muted, marginTop: 1 }}>Scheduled dues</p>
                            </div>
                        </div>
                        <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: ".6rem" }}>
                            {PAYMENT_SCHEDULE.map((p, idx) => (
                                <div key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: ".7rem .9rem", background: idx === 0 ? "rgba(45,122,45,.07)" : C.bg, borderRadius: 10, border: `1px solid ${idx === 0 ? C.greenBorder : "transparent"}`, transition: "border-color .15s" }}>
                                    <div>
                                        <p style={{ fontSize: ".88rem", fontWeight: 800, color: C.text, fontFamily: "'DM Sans',sans-serif" }}>{p.amount}</p>
                                        <p style={{ fontSize: ".68rem", color: C.muted, marginTop: 1 }}>{p.dueDate}</p>
                                    </div>
                                    <Badge status={p.status} />
                                </div>
                            ))}
                            <button style={{ width: "100%", marginTop: ".25rem", padding: "8px", borderRadius: 9, border: `1px solid ${C.border}`, background: "transparent", color: C.green, fontSize: ".76rem", fontWeight: 600, cursor: "pointer", transition: "all .18s" }}
                                onMouseEnter={e => { e.currentTarget.style.background = C.greenSoft; e.currentTarget.style.borderColor = C.greenBorder; }}
                                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = C.border; }}>
                                View Full Schedule
                            </button>
                        </div>
                    </div>

                    {/* Recent Transactions */}
                    <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,.04)" }}>
                        <div style={{ padding: "1.25rem 1.25rem 0", display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 32, height: 32, borderRadius: 10, background: "rgba(45,122,45,.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Wallet size={16} color={C.green} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: C.text, fontFamily: "'DM Sans',sans-serif" }}>Recent Transactions</h3>
                                <p style={{ fontSize: ".75rem", color: C.muted, marginTop: 1 }}>Latest account activity</p>
                            </div>
                        </div>
                        <div style={{ padding: "1.25rem" }}>
                            {TRANSACTIONS.slice(0, 4).map((txn, idx) => (
                                <div key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: ".65rem 0", borderBottom: idx < 3 ? `1px solid ${C.border}` : "none" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                        <div style={{ width: 34, height: 34, borderRadius: 9, background: txn.type === "credit" ? "rgba(45,122,45,.09)" : "rgba(196,45,45,.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: `1px solid ${txn.type === "credit" ? "rgba(45,122,45,.14)" : "rgba(196,45,45,.1)"}` }}>
                                            {txn.type === "credit" ? <ArrowUpRight size={14} color={C.green} /> : <ArrowRight size={14} color={C.danger} />}
                                        </div>
                                        <div>
                                            <p style={{ fontSize: ".81rem", fontWeight: 600, color: C.text }}>{txn.description}</p>
                                            <p style={{ fontSize: ".67rem", color: C.muted, marginTop: 1 }}>{txn.date}</p>
                                        </div>
                                    </div>
                                    <p style={{ fontSize: ".87rem", fontWeight: 700, color: txn.type === "credit" ? C.green : C.danger }}>{txn.amount}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ══ RECOMMENDED PRODUCTS ══ */}
            <div style={fade(200)}>
                <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,.04)" }}>
                    <div style={{ padding: "1.5rem 1.5rem 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <div style={{ width: 36, height: 36, borderRadius: 12, background: "rgba(45,122,45,.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Zap size={18} color={C.green} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: C.text, fontFamily: "'DM Sans',sans-serif" }}>Recommended for You</h3>
                                <p style={{ fontSize: ".8rem", color: C.muted, marginTop: 1 }}>Loan products tailored to your financial profile</p>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate("/loan-types")}
                            style={{ fontSize: ".8rem", fontWeight: 600, color: C.green, background: C.bg, border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 16px", cursor: "pointer", transition: "all .18s", whiteSpace: "nowrap" }}
                            onMouseEnter={e => { e.currentTarget.style.background = C.greenSoft; e.currentTarget.style.borderColor = C.greenBorder; }}
                            onMouseLeave={e => { e.currentTarget.style.background = C.bg; e.currentTarget.style.borderColor = C.border; }}>
                            Explore All
                        </button>
                    </div>
                    <div style={{ padding: "1.5rem", display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "1rem" }}>
                        {LOAN_PRODUCTS.map((p, i) => <LoanProductCard key={i} product={p} />)}
                    </div>
                </div>
            </div>

            {/* ══ SUPPORT BANNER ══ */}
            <div style={{ ...fade(280), background: `linear-gradient(135deg, ${C.heroStart} 0%, #1f5c1f 50%, #2d7a2d 100%)`, borderRadius: 18, padding: "1.75rem 2.25rem", color: "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative", overflow: "hidden", boxShadow: "0 8px 32px rgba(21,37,21,.2)" }}>
                <div style={{ position: "absolute", top: -30, right: 120, width: 120, height: 120, borderRadius: "50%", background: "rgba(45,122,45,.18)", pointerEvents: "none" }} />
                <div style={{ position: "absolute", bottom: -20, right: -20, width: 90, height: 90, borderRadius: "50%", background: "rgba(45,122,45,.1)", pointerEvents: "none" }} />
                <div style={{ position: "relative", zIndex: 1 }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(45,122,45,.3)", border: "1px solid rgba(45,122,45,.5)", borderRadius: 20, padding: "2px 10px", marginBottom: ".5rem" }}>
                        <span style={{ fontSize: ".6rem", fontWeight: 700, color: "#9de89d", letterSpacing: ".07em", textTransform: "uppercase" }}>Support Center</span>
                    </div>
                    <h3 style={{ fontFamily: "'Lora',serif", fontSize: "1.2rem", fontWeight: 600, color: "#fff" }}>Need help with your loans?</h3>
                    <p style={{ fontSize: ".81rem", color: "rgba(255,255,255,.55)", marginTop: ".3rem" }}>Our team is available 24/7 to assist you with anything.</p>
                </div>
                <div style={{ display: "flex", gap: ".75rem", flexShrink: 0, position: "relative", zIndex: 1 }}>
                    <button style={{ padding: "10px 18px", borderRadius: 9, border: "1.5px solid rgba(255,255,255,.25)", background: "rgba(255,255,255,.08)", color: "#fff", fontSize: ".81rem", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 7, transition: "all .2s", backdropFilter: "blur(4px)" }}
                        onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.18)"}
                        onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,.08)"}>
                        <MessageCircle size={14} /> Live Chat
                    </button>
                    <button style={{ padding: "10px 20px", borderRadius: 9, border: "none", background: "#fff", color: C.green, fontSize: ".81rem", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 7, transition: "all .2s", boxShadow: "0 4px 14px rgba(0,0,0,.15)" }}
                        onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,.18)"; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 14px rgba(0,0,0,.15)"; }}>
                        <Phone size={14} /> Call Support
                    </button>
                </div>
            </div>

        </div>
    );
}