// src/pages/PaymentPage.jsx
import { useState, useEffect } from "react";
import {
    CreditCard, Calendar, Wallet,
    ArrowUpRight, ArrowRight, Zap
} from "lucide-react";
import DashboardLayout, {
    C, Badge, StatCard, DarkCardHeader,
    PAYMENT_SCHEDULE, TRANSACTIONS
} from "../components/DashboardLayout";

export default function PaymentPage() {
    const [visible, setVisible] = useState(false);
    useEffect(() => { const t = setTimeout(() => setVisible(true), 80); return () => clearTimeout(t); }, []);

    const fade = (d = 0) => ({
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: `opacity .45s ease ${d}ms, transform .5s cubic-bezier(.16,1,.3,1) ${d}ms`,
    });

    const totalPaid = TRANSACTIONS.filter(t => t.type === "debit").reduce((s, t) => s + parseInt(t.amount.replace(/[₱,+-]/g, "")), 0);

    return (
        <DashboardLayout activePageId="my-payments">
            <div style={{ display: "flex", flexDirection: "column", gap: "1.6rem", maxWidth: 1220 }}>

                {/* Hero */}
                <div style={{
                    ...fade(0),
                    background: `linear-gradient(135deg, ${C.heroStart} 0%, ${C.heroEnd} 55%, #2d5a2d 100%)`,
                    borderRadius: 20, padding: "2rem 2.25rem", position: "relative", overflow: "hidden",
                    boxShadow: "0 8px 32px rgba(21,37,21,.18)",
                }}>
                    <div style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(45,122,45,.15)", pointerEvents: "none" }} />
                    <div style={{ position: "relative", zIndex: 1 }}>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(45,122,45,.3)", border: "1px solid rgba(45,122,45,.5)", borderRadius: 20, padding: "3px 12px", marginBottom: ".7rem" }}>
                            <Wallet style={{ width: 11, height: 11, color: "#9de89d" }} />
                            <span style={{ fontSize: ".62rem", fontWeight: 700, color: "#9de89d", letterSpacing: ".08em", textTransform: "uppercase" }}>Payments</span>
                        </div>
                        <h1 style={{ fontFamily: "'Lora',serif", fontSize: "1.65rem", fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>
                            My Payments
                        </h1>
                        <p style={{ fontSize: ".83rem", color: "rgba(255,255,255,.5)", marginTop: ".45rem", maxWidth: 440, lineHeight: 1.65 }}>
                            Track your upcoming dues and review your complete payment history.
                        </p>
                    </div>
                </div>

                {/* Stat Cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.1rem", ...fade(60) }}>
                    <StatCard icon={Wallet} label="Total Paid" value={`₱${(totalPaid / 1000).toFixed(1)}K`} sub="All payments combined" color={C.green} />
                    <StatCard icon={Calendar} label="Next Due" value={PAYMENT_SCHEDULE[0]?.dueDate || "None"} sub={PAYMENT_SCHEDULE[0]?.amount} color="#7c3aed" />
                    <StatCard icon={CreditCard} label="Upcoming" value={`${PAYMENT_SCHEDULE.length}`} sub="Scheduled payments" color="#2563eb" />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.4rem", ...fade(120) }}>

                    {/* Upcoming Payments */}
                    <div style={{ background: C.card, borderRadius: 24, border: `1px solid ${C.border}`, overflow: "hidden", boxShadow: C.shadow }}>
                        <div style={{ padding: "1.5rem 1.5rem 0", display: "flex", alignItems: "center", gap: 12 }}>
                            <div style={{ width: 40, height: 40, borderRadius: 12, background: C.greenSoft, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Calendar size={18} color={C.green} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: C.text, fontFamily: "'DM Sans',sans-serif" }}>Upcoming Payments</h3>
                                <p style={{ fontSize: ".8rem", color: C.muted, marginTop: 2 }}>Scheduled dues</p>
                            </div>
                        </div>
                        <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: ".75rem" }}>
                            {PAYMENT_SCHEDULE.map((p, idx) => (
                                <div key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem", background: idx === 0 ? C.greenSoft : C.bg, borderRadius: 12, border: `1px solid ${idx === 0 ? C.greenBorder : "transparent"}`, transition: "border-color .2s" }}>
                                    <div>
                                        <p style={{ fontSize: "1rem", fontWeight: 800, color: C.text, fontFamily: "'DM Sans',sans-serif" }}>{p.amount}</p>
                                        <p style={{ fontSize: ".72rem", color: C.muted, marginTop: 2 }}>{p.dueDate}</p>
                                    </div>
                                    <Badge status={p.status} />
                                </div>
                            ))}
                            <button style={{ width: "100%", marginTop: "4px", padding: "12px", borderRadius: 12, border: `none`, background: C.greenSoft, color: C.green, fontSize: ".85rem", fontWeight: 700, cursor: "pointer", transition: "all .25s", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, letterSpacing: ".02em" }}
                                onMouseEnter={e => { e.currentTarget.style.background = C.green; e.currentTarget.style.color = "#fff"; e.currentTarget.style.boxShadow = `0 6px 16px ${C.green}40`; e.currentTarget.style.transform = "translateY(-2px)"; }}
                                onMouseLeave={e => { e.currentTarget.style.background = C.greenSoft; e.currentTarget.style.color = C.green; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}>
                                <Zap size={14} /> Make a Payment
                            </button>
                        </div>
                    </div>

                    {/* Recent Transactions */}
                    <div style={{ background: C.card, borderRadius: 24, border: `1px solid ${C.border}`, overflow: "hidden", boxShadow: C.shadow }}>
                        <div style={{ padding: "1.5rem 1.5rem 0", display: "flex", alignItems: "center", gap: 12 }}>
                            <div style={{ width: 40, height: 40, borderRadius: 12, background: C.greenSoft, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Wallet size={18} color={C.green} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: C.text, fontFamily: "'DM Sans',sans-serif" }}>Payment History</h3>
                                <p style={{ fontSize: ".8rem", color: C.muted, marginTop: 2 }}>Your past transactions</p>
                            </div>
                        </div>
                        <div style={{ padding: "1.5rem" }}>
                            {TRANSACTIONS.map((txn, idx) => (
                                <div key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: ".75rem 0", borderBottom: idx < TRANSACTIONS.length - 1 ? `1px solid ${C.border}` : "none" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                        <div style={{ width: 40, height: 40, borderRadius: 12, background: txn.type === "credit" ? C.greenSoft : "rgba(196,45,45,.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: `1px solid ${txn.type === "credit" ? C.greenBorder : "rgba(196,45,45,.1)"}` }}>
                                            {txn.type === "credit" ? <ArrowUpRight size={16} color={C.green} /> : <ArrowRight size={16} color={C.danger} />}
                                        </div>
                                        <div>
                                            <p style={{ fontSize: ".85rem", fontWeight: 600, color: C.text }}>{txn.description}</p>
                                            <p style={{ fontSize: ".7rem", color: C.muted, marginTop: 2 }}>{txn.date}</p>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: "right" }}>
                                        <p style={{ fontSize: ".9rem", fontWeight: 800, fontFamily: "'DM Sans',sans-serif", color: txn.type === "credit" ? C.green : C.danger }}>{txn.amount}</p>
                                        <Badge status={txn.status} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
