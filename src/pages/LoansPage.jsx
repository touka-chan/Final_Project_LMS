// src/pages/LoansPage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    CreditCard, Calendar, Wallet, FileText, Clock3
} from "lucide-react";
import DashboardLayout, {
    C, Badge, ProgressBar, StatCard, DarkCardHeader,
    USER_LOANS
} from "../components/DashboardLayout";

export default function LoansPage() {
    const navigate = useNavigate();
    const [visible, setVisible] = useState(false);
    useEffect(() => { const t = setTimeout(() => setVisible(true), 80); return () => clearTimeout(t); }, []);

    const fade = (d = 0) => ({
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: `opacity .45s ease ${d}ms, transform .5s cubic-bezier(.16,1,.3,1) ${d}ms`,
    });

    const activeLoans = USER_LOANS.filter(l => l.status === "Active").length;
    const totalBorrowed = USER_LOANS.reduce((s, l) => s + parseInt(l.amount.replace(/[₱,]/g, "")), 0);

    return (
        <DashboardLayout activePageId="my-loans">
            <div style={{ display: "flex", flexDirection: "column", gap: "1.6rem", maxWidth: 1220 }}>

                {/* Hero */}
                <div style={{
                    ...fade(0),
                    background: `linear-gradient(135deg, ${C.heroStart} 0%, ${C.heroEnd} 55%, #2d5a2d 100%)`,
                    borderRadius: 20, padding: "2rem 2.25rem", position: "relative", overflow: "hidden",
                    boxShadow: "0 8px 32px rgba(21,37,21,.18)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem",
                }}>
                    <div style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(45,122,45,.15)", pointerEvents: "none" }} />
                    <div style={{ position: "relative", zIndex: 1 }}>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(45,122,45,.3)", border: "1px solid rgba(45,122,45,.5)", borderRadius: 20, padding: "3px 12px", marginBottom: ".7rem" }}>
                            <FileText style={{ width: 11, height: 11, color: "#9de89d" }} />
                            <span style={{ fontSize: ".62rem", fontWeight: 700, color: "#9de89d", letterSpacing: ".08em", textTransform: "uppercase" }}>My Loans</span>
                        </div>
                        <h1 style={{ fontFamily: "'Lora',serif", fontSize: "1.65rem", fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>
                            Loan Portfolio
                        </h1>
                        <p style={{ fontSize: ".83rem", color: "rgba(255,255,255,.5)", marginTop: ".45rem", maxWidth: 440, lineHeight: 1.65 }}>
                            You have <strong style={{ color: "#9de89d" }}>{activeLoans} active loan{activeLoans !== 1 ? "s" : ""}</strong> with a total borrowed amount of <strong style={{ color: "#9de89d" }}>₱{totalBorrowed.toLocaleString()}</strong>.
                        </p>
                    </div>
                </div>

                {/* Stat Cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.1rem", ...fade(60) }}>
                    <StatCard icon={Wallet} label="Total Borrowed" value={`₱${(totalBorrowed / 1000).toFixed(1)}K`} sub="Across all loans" color={C.green} />
                    <StatCard icon={CreditCard} label="Active Loans" value={String(activeLoans)} sub={`${USER_LOANS.length} total`} color="#2563eb" />
                    <StatCard icon={Calendar} label="Next Payment" value={USER_LOANS[0]?.nextPayment || "None"} sub={USER_LOANS[0]?.amount} color="#7c3aed" />
                </div>

                {/* Loan Cards */}
                <div style={{ ...fade(120), background: C.card, borderRadius: 24, border: `1px solid ${C.border}`, overflow: "hidden", boxShadow: C.shadow }}>
                    <div style={{ padding: "1.5rem", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 14 }}>
                        <div style={{ width: 40, height: 40, borderRadius: 12, background: C.greenSoft, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <CreditCard size={18} color={C.green} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: C.text, fontFamily: "'DM Sans',sans-serif" }}>My Active Loans</h3>
                            <p style={{ fontSize: ".8rem", color: C.muted, marginTop: 2 }}>Track repayment progress and manage your loans</p>
                        </div>
                    </div>
                    <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                        {USER_LOANS.map((loan, idx) => (
                            <div key={idx} style={{ borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden", background: "#fff", transition: "all .3s", cursor: "default" }}
                                onMouseEnter={e => e.currentTarget.style.boxShadow = C.hoverShadow}
                                onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
                                <div style={{ height: 4, background: loan.status === "Active" ? `linear-gradient(90deg, ${C.green}, ${C.greenLight})` : `linear-gradient(90deg, #c47a00, #e09a00)` }} />
                                <div style={{ padding: "1.25rem 1.5rem", display: "flex", flexDirection: "column", gap: "1.15rem" }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                                        <div>
                                            <p style={{ fontSize: ".65rem", color: C.muted, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" }}>#{loan.id}</p>
                                            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: C.text, marginTop: 4, fontFamily: "'DM Sans',sans-serif" }}>{loan.type}</h3>
                                        </div>
                                        <Badge status={loan.status} />
                                    </div>

                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: ".75rem" }}>
                                        {[
                                            { label: "Amount", value: loan.amount, color: C.green, large: true },
                                            { label: "Rate", value: loan.interestRate, color: C.text, large: true },
                                            { label: "Term", value: loan.term, color: C.text, large: false },
                                        ].map((item, i) => (
                                            <div key={i} style={{ background: C.bg, borderRadius: 12, padding: ".85rem 1rem" }}>
                                                <p style={{ fontSize: ".6rem", color: C.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 6 }}>{item.label}</p>
                                                <p style={{ fontSize: item.large ? "1.15rem" : "1rem", fontWeight: 800, color: item.color, fontFamily: "'DM Sans',sans-serif" }}>{item.value}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {loan.status === "Active" && (
                                        <>
                                            <div>
                                                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".6rem" }}>
                                                    <span style={{ fontSize: ".75rem", color: C.muted, fontWeight: 600 }}>Repayment Progress</span>
                                                    <span style={{ fontSize: ".75rem", fontWeight: 700, color: C.green }}>{loan.progress}% paid</span>
                                                </div>
                                                <ProgressBar progress={loan.progress} />
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "1rem", borderTop: `1px solid ${C.border}` }}>
                                                <div>
                                                    <p style={{ fontSize: ".65rem", color: C.muted, textTransform: "uppercase", letterSpacing: ".08em", fontWeight: 700 }}>Remaining Balance</p>
                                                    <p style={{ fontSize: "1.1rem", fontWeight: 800, color: C.text, marginTop: 4, fontFamily: "'DM Sans',sans-serif" }}>{loan.remainingBalance}</p>
                                                </div>
                                                <div style={{ textAlign: "right" }}>
                                                    <p style={{ fontSize: ".65rem", color: C.muted, textTransform: "uppercase", letterSpacing: ".08em", fontWeight: 700 }}>Next Payment</p>
                                                    <p style={{ fontSize: "1.1rem", fontWeight: 800, color: C.text, marginTop: 4, fontFamily: "'DM Sans',sans-serif" }}>{loan.nextPayment}</p>
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {loan.status === "Pending" && (
                                        <div style={{ background: C.infoLight, borderRadius: 12, padding: "1rem 1.25rem", display: "flex", alignItems: "flex-start", gap: 12, border: `1px solid rgba(29,78,216,.15)`, marginTop: "4px" }}>
                                            <Clock3 size={16} color={C.info} style={{ marginTop: 2, flexShrink: 0 }} />
                                            <p style={{ fontSize: ".85rem", color: C.info, fontWeight: 500, lineHeight: 1.6 }}>Application under review — we'll notify you within 2–3 business days regarding your approval.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
