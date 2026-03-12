// src/pages/LoansTypesPage.jsx
import { useState, useEffect } from "react";
import {
    Layers, UserCheck, CloudRain, Building, GraduationCap,
    Clock, FileText, CheckCircle, ChevronDown, ChevronUp,
    Zap, MessageCircle
} from "lucide-react";
import DashboardLayout, {
    C, DarkCardHeader
} from "../components/DashboardLayout";

const LOAN_TYPES_DATA = [
    {
        name: "Personal Loan",
        tag: "Most Popular",
        icon: UserCheck,
        color: "#2d7a2d",
        interestRate: "5.5%",
        interestRange: "5.5% – 12.0%",
        minAmount: "₱50,000",
        maxAmount: "₱250,000",
        loanTerm: "6 – 24 months",
        processingTime: "1 – 3 business days",
        description: "Flexible financing for your personal needs — from emergencies to dream purchases.",
        features: ["No collateral required", "Quick approval", "Flexible terms", "Competitive rates"],
    },
    {
        name: "Calamity Loan",
        tag: null,
        icon: CloudRain,
        color: "#2563eb",
        interestRate: "3.0%",
        interestRange: "3.0% – 6.0%",
        minAmount: "₱90,000",
        maxAmount: "₱200,000",
        loanTerm: "6 – 36 months",
        processingTime: "Same day – 24 hours",
        description: "Emergency financial support when natural disasters or calamities strike.",
        features: ["Priority processing", "Lowest interest rates", "Deferred first payment", "Emergency relief"],
    },
    {
        name: "House Loan",
        tag: null,
        icon: Building,
        color: "#7c3aed",
        interestRate: "4.8%",
        interestRange: "4.8% – 9.5%",
        minAmount: "₱150,000",
        maxAmount: "₱400,000",
        loanTerm: "12 – 60 months",
        processingTime: "5 – 7 business days",
        description: "Turn your housing dreams into reality with our affordable home financing.",
        features: ["Extended loan terms", "Higher loan limits", "Home improvement eligible", "Property secured"],
    },
    {
        name: "Educational Loan",
        tag: null,
        icon: GraduationCap,
        color: "#c42d2d",
        interestRate: "4.2%",
        interestRange: "4.2% – 8.0%",
        minAmount: "₱50,000",
        maxAmount: "₱150,000",
        loanTerm: "6 – 24 months",
        processingTime: "2 – 3 business days",
        description: "Invest in education — tuition, books, and school-related expenses covered.",
        features: ["Student-friendly terms", "Grace period available", "Covers all school fees", "Fast disbursement"],
    },
];

export default function LoansTypesPage() {
    const [expandedCard, setExpandedCard] = useState(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => { const t = setTimeout(() => setVisible(true), 80); return () => clearTimeout(t); }, []);

    const fade = (d = 0) => ({
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: `opacity .45s ease ${d}ms, transform .5s cubic-bezier(.16,1,.3,1) ${d}ms`,
    });

    return (
        <DashboardLayout activePageId="loan-types">
            <div style={{ display: "flex", flexDirection: "column", gap: "1.6rem", maxWidth: 1220 }}>

                {/* Hero Banner */}
                <div style={{
                    ...fade(0),
                    background: `linear-gradient(135deg, ${C.heroStart} 0%, ${C.heroEnd} 55%, #2d5a2d 100%)`,
                    borderRadius: 20,
                    padding: "2rem 2.25rem",
                    position: "relative",
                    overflow: "hidden",
                    boxShadow: "0 8px 32px rgba(21,37,21,.18)",
                }}>
                    <div style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(45,122,45,.15)", pointerEvents: "none" }} />
                    <div style={{ position: "absolute", bottom: -25, left: "38%", width: 120, height: 120, borderRadius: "50%", background: "rgba(45,122,45,.08)", pointerEvents: "none" }} />
                    <div style={{ position: "relative", zIndex: 1 }}>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(45,122,45,.3)", border: "1px solid rgba(45,122,45,.5)", borderRadius: 20, padding: "3px 12px", marginBottom: ".7rem" }}>
                            <Layers style={{ width: 11, height: 11, color: "#9de89d" }} />
                            <span style={{ fontSize: ".62rem", fontWeight: 700, color: "#9de89d", letterSpacing: ".08em", textTransform: "uppercase" }}>Loan Products</span>
                        </div>
                        <h1 style={{ fontFamily: "'Lora',serif", fontSize: "1.65rem", fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>
                            Explore Our Loan Types
                        </h1>
                        <p style={{ fontSize: ".83rem", color: "rgba(255,255,255,.5)", marginTop: ".45rem", maxWidth: 520, lineHeight: 1.65 }}>
                            Choose from our carefully designed loan products, each tailored to meet your specific financial needs with competitive rates and flexible terms.
                        </p>
                    </div>
                </div>

                {/* Quick Comparison Table */}
                <div style={{ ...fade(60), background: C.card, borderRadius: 24, border: `1px solid ${C.border}`, overflow: "hidden", boxShadow: C.shadow }}>
                    <div style={{ padding: "1.5rem 1.5rem 0", display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, borderRadius: 12, background: C.greenSoft, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <FileText size={18} color={C.green} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: C.text, fontFamily: "'DM Sans',sans-serif" }}>Quick Comparison Table</h3>
                            <p style={{ fontSize: ".8rem", color: C.muted, marginTop: 2 }}>Compare all loan types at a glance</p>
                        </div>
                    </div>
                    <div style={{ overflowX: "auto", paddingBottom: ".5rem" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: ".8rem", fontFamily: "'Outfit',sans-serif" }}>
                            <thead>
                                <tr style={{ background: C.bg }}>
                                    {["Loan Type", "Interest Rate", "Interest Range", "Min Amount", "Max Amount", "Loan Term", "Processing Time"].map((h, i) => (
                                        <th key={i} style={{ padding: ".85rem 1rem", textAlign: "left", fontWeight: 700, color: C.label, fontSize: ".72rem", letterSpacing: ".04em", textTransform: "uppercase", borderBottom: `2px solid ${C.border}`, whiteSpace: "nowrap" }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {LOAN_TYPES_DATA.map((loan, idx) => {
                                    const Icon = loan.icon;
                                    return (
                                        <tr key={idx}
                                            style={{ borderBottom: idx < LOAN_TYPES_DATA.length - 1 ? `1px solid ${C.border}` : "none", transition: "background .15s", cursor: "pointer" }}
                                            onMouseEnter={e => e.currentTarget.style.background = "rgba(45,122,45,.03)"}
                                            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                                            onClick={() => setExpandedCard(expandedCard === idx ? null : idx)}
                                        >
                                            <td style={{ padding: ".85rem 1rem", whiteSpace: "nowrap" }}>
                                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                                    <div style={{ width: 34, height: 34, borderRadius: 9, background: `${loan.color}12`, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${loan.color}20`, flexShrink: 0 }}>
                                                        <Icon size={15} color={loan.color} />
                                                    </div>
                                                    <div>
                                                        <span style={{ fontWeight: 700, color: C.text }}>{loan.name}</span>
                                                        {loan.tag && <span style={{ marginLeft: 6, fontSize: ".6rem", fontWeight: 700, color: "#fff", background: `linear-gradient(135deg, ${C.green}, ${C.greenLight})`, padding: "2px 8px", borderRadius: 20, letterSpacing: ".03em" }}>{loan.tag}</span>}
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ padding: ".85rem 1rem", fontWeight: 800, color: loan.color, fontSize: ".9rem", fontFamily: "'DM Sans',sans-serif" }}>{loan.interestRate}</td>
                                            <td style={{ padding: ".85rem 1rem", color: C.label, fontWeight: 500 }}>{loan.interestRange}</td>
                                            <td style={{ padding: ".85rem 1rem", fontWeight: 700, color: C.text }}>{loan.minAmount}</td>
                                            <td style={{ padding: ".85rem 1rem", fontWeight: 700, color: C.green }}>{loan.maxAmount}</td>
                                            <td style={{ padding: ".85rem 1rem", color: C.label, fontWeight: 500 }}>{loan.loanTerm}</td>
                                            <td style={{ padding: ".85rem 1rem", whiteSpace: "nowrap" }}>
                                                <span style={{ fontSize: ".7rem", fontWeight: 600, color: loan.processingTime.includes("Same day") ? C.green : C.label, background: loan.processingTime.includes("Same day") ? C.greenSoft : C.bg, padding: "4px 10px", borderRadius: 20, border: `1px solid ${loan.processingTime.includes("Same day") ? C.greenBorder : C.border}` }}>
                                                    <Clock size={9} style={{ marginRight: 4, verticalAlign: "middle" }} />
                                                    {loan.processingTime}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Detailed Cards */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", ...fade(120) }}>
                    {LOAN_TYPES_DATA.map((loan, idx) => {
                        const Icon = loan.icon;
                        const isExpanded = expandedCard === idx;
                        return (
                            <div key={idx} style={{
                                background: C.card,
                                borderRadius: 24,
                                border: `1px solid ${isExpanded ? loan.color : C.border}`,
                                overflow: "hidden",
                                boxShadow: isExpanded ? `0 16px 40px ${loan.color}20` : C.shadow,
                                transition: "all .3s ease",
                                cursor: "pointer",
                                transform: isExpanded ? "translateY(-4px)" : "none",
                            }}
                                onClick={() => setExpandedCard(isExpanded ? null : idx)}
                            >
                                <div style={{ height: 3, background: `linear-gradient(90deg, ${loan.color}, ${loan.color}88)` }} />

                                <div style={{ padding: "1.4rem 1.5rem" }}>
                                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.1rem" }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                            <div style={{ width: 48, height: 48, borderRadius: 13, background: `${loan.color}12`, display: "flex", alignItems: "center", justifyContent: "center", border: `1.5px solid ${loan.color}25` }}>
                                                <Icon size={22} color={loan.color} />
                                            </div>
                                            <div>
                                                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: C.text, display: "flex", alignItems: "center", gap: 6 }}>
                                                    {loan.name}
                                                </h3>
                                                {loan.tag && <span style={{ fontSize: ".6rem", fontWeight: 700, color: "#fff", background: `linear-gradient(135deg, ${C.green}, ${C.greenLight})`, padding: "2px 8px", borderRadius: 20, letterSpacing: ".03em", boxShadow: "0 2px 8px rgba(45,122,45,.3)" }}>{loan.tag}</span>}
                                            </div>
                                        </div>
                                        <div style={{ display: "flex", alignItems: "center", gap: 4, color: C.muted, fontSize: ".7rem" }}>
                                            {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                        </div>
                                    </div>

                                    <p style={{ fontSize: ".78rem", color: C.muted, lineHeight: 1.6, marginBottom: "1rem" }}>{loan.description}</p>

                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".55rem", marginBottom: isExpanded ? "1.1rem" : 0 }}>
                                        {[
                                            { label: "Interest Rate", value: loan.interestRate, accent: true },
                                            { label: "Rate Range", value: loan.interestRange, accent: false },
                                            { label: "Min Amount", value: loan.minAmount, accent: false },
                                            { label: "Max Amount", value: loan.maxAmount, accent: true },
                                        ].map((item, i) => (
                                            <div key={i} style={{ background: C.bg, borderRadius: 10, padding: ".65rem .85rem" }}>
                                                <p style={{ fontSize: ".58rem", color: C.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 4 }}>{item.label}</p>
                                                <p style={{ fontSize: item.accent ? "1.05rem" : ".88rem", fontWeight: 800, color: item.accent ? loan.color : C.text, fontFamily: "'DM Sans',sans-serif" }}>{item.value}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {isExpanded && (
                                        <div style={{ animation: "dropIn .2s ease" }}>
                                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".55rem", marginBottom: "1.1rem" }}>
                                                <div style={{ background: C.bg, borderRadius: 10, padding: ".65rem .85rem" }}>
                                                    <p style={{ fontSize: ".58rem", color: C.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 4 }}>Loan Term</p>
                                                    <p style={{ fontSize: ".88rem", fontWeight: 800, color: C.text, fontFamily: "'DM Sans',sans-serif" }}>{loan.loanTerm}</p>
                                                </div>
                                                <div style={{ background: C.bg, borderRadius: 10, padding: ".65rem .85rem" }}>
                                                    <p style={{ fontSize: ".58rem", color: C.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 4 }}>Processing</p>
                                                    <p style={{ fontSize: ".88rem", fontWeight: 800, color: loan.processingTime.includes("Same day") ? C.green : C.text, fontFamily: "'DM Sans',sans-serif" }}>{loan.processingTime}</p>
                                                </div>
                                            </div>

                                            <div style={{ background: `${loan.color}08`, borderRadius: 11, padding: "1rem 1.1rem", border: `1px solid ${loan.color}15`, marginBottom: "1rem" }}>
                                                <p style={{ fontSize: ".68rem", fontWeight: 700, color: loan.color, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: ".6rem" }}>Key Features</p>
                                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".4rem" }}>
                                                    {loan.features.map((f, fi) => (
                                                        <div key={fi} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                                            <CheckCircle size={11} color={loan.color} />
                                                            <span style={{ fontSize: ".76rem", color: C.label, fontWeight: 500 }}>{f}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <button style={{ width: "100%", padding: "11px", borderRadius: 10, border: "none", background: `linear-gradient(135deg, ${loan.color}, ${loan.color}cc)`, color: "#fff", fontSize: ".84rem", fontWeight: 700, cursor: "pointer", transition: "all .2s", letterSpacing: ".01em", boxShadow: `0 4px 16px ${loan.color}33`, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
                                                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 24px ${loan.color}44`; }}
                                                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 4px 16px ${loan.color}33`; }}
                                                onClick={e => e.stopPropagation()}
                                            >
                                                <Zap size={14} /> Apply for {loan.name}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Info Banner */}
                <div style={{ ...fade(200), background: `linear-gradient(135deg, ${C.heroStart} 0%, #173617 50%, #205c20 100%)`, borderRadius: 24, padding: "2rem 2.5rem", color: "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1.5rem", position: "relative", overflow: "hidden", boxShadow: "0 12px 40px rgba(21,37,21,.25)" }}>
                    <div style={{ position: "absolute", top: -30, right: 120, width: 140, height: 140, borderRadius: "50%", background: "rgba(45,122,45,.2)", pointerEvents: "none" }} />
                    <div style={{ position: "relative", zIndex: 1 }}>
                        <h3 style={{ fontFamily: "'Lora',serif", fontSize: "1.1rem", fontWeight: 600, color: "#fff" }}>Not sure which loan fits you?</h3>
                        <p style={{ fontSize: ".8rem", color: "rgba(255,255,255,.55)", marginTop: ".3rem" }}>Our loan advisors can help you pick the perfect plan for your needs.</p>
                    </div>
                    <button style={{ padding: "10px 22px", borderRadius: 9, border: "none", background: "#fff", color: C.green, fontSize: ".82rem", fontWeight: 700, cursor: "pointer", transition: "all .2s", boxShadow: "0 4px 14px rgba(0,0,0,.15)", whiteSpace: "nowrap", flexShrink: 0 }}
                        onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,.18)"; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 14px rgba(0,0,0,.15)"; }}>
                        <MessageCircle size={13} style={{ marginRight: 6, verticalAlign: "middle" }} />
                        Talk to an Advisor
                    </button>
                </div>

            </div>
        </DashboardLayout>
    );
}
