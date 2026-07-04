"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Eye,
  Upload,
  UserCheck,
  Clock,
  ArrowRight,
  AlertCircle,
  Plus,
  Users,
  ListChecks,
  Sparkles,
  ChevronDown,
  ChevronUp,
  TrendingUp,
} from "lucide-react";
import {
  MEETINGS,
  BOARD_MEMBERS,
  ACTIVITY_FEED,
  OPEN_ITEMS,
  type RSVPStatus,
} from "@/lib/mock-data";

type Props = {
  onSchedule: () => void;
  onOpenMeeting: (id: string) => void;
  onNavigateModule?: (moduleId: string) => void;
};

const ICON_MAP: Record<string, React.ElementType> = {
  "check-circle": CheckCircle2,
  calendar:       Calendar,
  eye:            Eye,
  upload:         Upload,
  "user-check":   UserCheck,
};

// ── Catch Up mock summaries (one per past meeting, most recent first) ────────
const CATCH_UP: {
  meetingId: string;
  meetingTitle: string;
  date: string;
  bullets: string[];
}[] = [
  {
    meetingId: "m1",
    meetingTitle: "Q2 Board Meeting",
    date: "Jun 18, 2025",
    bullets: [
      "Board unanimously approved the enterprise GTM pivot — SMB motion formally wound down.",
      "Appointed James Whitfield as Independent Director effective June 1.",
      "Authorized 500K option pool refresh; headcount plan for 35 → 60 approved.",
      "Slower-than-expected enterprise sales cycle flagged — no action taken yet; revisited at Q3.",
      "Marcus Alvarez to circulate Series B term sheet for board review by July 1.",
    ],
  },
  {
    meetingId: "m2",
    meetingTitle: "Q1 Board Meeting",
    date: "Apr 10, 2025",
    bullets: [
      "$12M Series A closed — Sequoia led at $60M post, a16z participated.",
      "2024 ARR closed at $1.8M with NRR of 118%.",
      "Authorized Series A preferred stock issuance and updated cap table.",
      "H1 hiring plan approved: 12 new hires across engineering and GTM.",
    ],
  },
  {
    meetingId: "m3",
    meetingTitle: "Special Meeting — Financing",
    date: "Jan 22, 2025",
    bullets: [
      "Board unanimously authorized management to proceed with Series A term sheet.",
      "Wilson Sonsini engaged for closing; target close March 2025.",
      "Liquidation preferences and key terms reviewed and accepted.",
    ],
  },
];

function Avatar({
  initials,
  color,
  size = "md",
  title,
}: {
  initials: string;
  color: string;
  size?: "sm" | "md" | "lg";
  title?: string;
}) {
  const sz =
    size === "sm" ? "w-7 h-7 text-xs"
    : size === "lg" ? "w-10 h-10 text-sm"
    : "w-8 h-8 text-xs";
  return (
    <span
      className={`${sz} rounded-full flex items-center justify-center text-white font-semibold ring-2 ring-card`}
      style={{ backgroundColor: color }}
      title={title}
    >
      {initials}
    </span>
  );
}

function RSVPBadge({ status }: { status: RSVPStatus }) {
  if (status === "accepted")
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 text-xs font-semibold">
        <CheckCircle2 className="w-3 h-3" /> Accepted
      </span>
    );
  if (status === "declined")
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100 text-xs font-semibold">
        Declined
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-600 border border-amber-100 text-xs font-semibold">
      <Clock className="w-3 h-3" /> Pending
    </span>
  );
}

function StatusPill({ status }: { status: string }) {
  if (status === "Done")
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-100">
        <CheckCircle2 className="w-3 h-3" /> Done
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold border border-amber-100">
      <Clock className="w-3 h-3" /> Open
    </span>
  );
}

// Sub-section divider header used inside the unified Next Meeting card
function SubSection({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: React.ElementType;
  title: string;
  subtitle?: string;
}) {
  return (
    <div
      className="flex items-center gap-3 px-7 py-4"
      style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        backgroundColor: "var(--secondary)",
      }}
    >
      <div
        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
        style={{ backgroundColor: "var(--accent)" }}
      >
        <Icon className="w-3.5 h-3.5" style={{ color: "var(--primary)" }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-foreground leading-none">{title}</p>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

// Reusable card-section-header for standalone cards
function SectionHeader({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: React.ElementType;
  title: string;
  subtitle?: string;
}) {
  return (
    <div
      className="flex items-center gap-3 px-7 py-4"
      style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--secondary)" }}
    >
      <div
        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
        style={{ backgroundColor: "var(--accent)" }}
      >
        <Icon className="w-3.5 h-3.5" style={{ color: "var(--primary)" }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-foreground leading-none">{title}</p>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

// ── Catch Up card ─────────────────────────────────────────────────────────────
function CatchUpCard({ onOpenMeeting }: { onOpenMeeting: (id: string) => void }) {
  const [mode, setMode] = useState<"last" | "last3">("last");
  const items = mode === "last" ? CATCH_UP.slice(0, 1) : CATCH_UP;

  return (
    <div
      className="bg-card rounded-xl overflow-hidden"
      style={{ border: "1px solid var(--border)", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
    >
      {/* Card header */}
      <div
        className="flex items-center justify-between px-7 py-4"
        style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--secondary)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: "var(--primary)" }} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-sm font-bold text-foreground leading-none">Catch Up</p>
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--primary)",
                  border: "1px solid #FFD4BB",
                }}
              >
                <Sparkles className="w-2.5 h-2.5" />
                AI Summary
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Summarized by Meridian AI from minutes, resolutions &amp; transcripts
            </p>
          </div>
        </div>

        {/* Toggle */}
        <div
          className="flex items-center rounded-lg overflow-hidden text-xs font-semibold"
          style={{ border: "1px solid var(--border)" }}
        >
          <button
            onClick={() => setMode("last")}
            className="px-3 py-1.5 transition-colors"
            style={
              mode === "last"
                ? { backgroundColor: "var(--primary)", color: "#fff" }
                : { backgroundColor: "var(--card)", color: "var(--muted-foreground)" }
            }
          >
            Last meeting
          </button>
          <button
            onClick={() => setMode("last3")}
            className="px-3 py-1.5 transition-colors"
            style={
              mode === "last3"
                ? { backgroundColor: "var(--primary)", color: "#fff" }
                : { backgroundColor: "var(--card)", color: "var(--muted-foreground)" }
            }
          >
            Last 3 meetings
          </button>
        </div>
      </div>

      {/* Summaries */}
      <div className="divide-y" style={{ borderColor: "var(--border)" }}>
        {items.map((item) => (
          <div key={item.meetingId} className="px-7 py-5">
            {/* Meeting label */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                  style={{
                    backgroundColor: "var(--secondary)",
                    color: "var(--foreground)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <Calendar className="w-3 h-3" style={{ color: "var(--primary)" }} />
                  {item.meetingTitle}
                </span>
                <span className="text-[11px] text-muted-foreground">{item.date}</span>
              </div>
              <button
                onClick={() => onOpenMeeting(item.meetingId)}
                className="text-[11px] font-semibold flex items-center gap-1 transition-opacity hover:opacity-70"
                style={{ color: "var(--primary)" }}
              >
                View full meeting <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Bullets */}
            <ul className="flex flex-col gap-2">
              {item.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--primary)" }}
                  />
                  <span className="text-[13px] text-foreground leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function BoardSnapshotCard({ onNavigateModule }: { onNavigateModule?: (moduleId: string) => void }) {
  const [connected, setConnected] = useState(true);

  return (
    <div
      className="bg-card rounded-xl overflow-hidden"
      style={{ border: "1px solid var(--border)", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
    >
      {/* Card Header */}
      <div
        className="flex items-center justify-between px-7 py-4 bg-muted/10"
        style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--secondary)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <TrendingUp className="w-3.5 h-3.5" style={{ color: "var(--primary)" }} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-bold text-foreground leading-none">Board Snapshot</p>
              <span
                className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold"
                style={{
                  backgroundColor: "var(--card)",
                  color: "var(--muted-foreground)",
                  border: "1px solid var(--border)",
                }}
              >
                Auto-updated from Cap Table & Metrics
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">Since your last meeting</p>
          </div>
        </div>

        {/* Toggle */}
        <div
          className="flex items-center rounded-lg overflow-hidden text-xs font-semibold shrink-0"
          style={{ border: "1px solid var(--border)" }}
        >
          <button
            onClick={() => setConnected(true)}
            className="px-3 py-1.5 transition-colors cursor-pointer"
            style={
              connected
                ? { backgroundColor: "var(--primary)", color: "#fff" }
                : { backgroundColor: "var(--card)", color: "var(--muted-foreground)" }
            }
          >
            Connected
          </button>
          <button
            onClick={() => setConnected(false)}
            className="px-3 py-1.5 transition-colors cursor-pointer"
            style={
              !connected
                ? { backgroundColor: "var(--primary)", color: "#fff" }
                : { backgroundColor: "var(--card)", color: "var(--muted-foreground)" }
            }
          >
            Empty State
          </button>
        </div>
      </div>

      {/* Card Body */}
      {connected ? (
        <div className="px-8 py-6">
          {/* Grid of 5 columns */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-5 mb-6">
            {/* Runway */}
            <div
              className="rounded-xl p-5 flex flex-col justify-between border shadow-sm hover:shadow transition-shadow"
              style={{ backgroundColor: "rgba(239, 68, 68, 0.03)", borderColor: "rgba(239, 68, 68, 0.15)" }}
            >
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Runway</p>
              <div className="flex items-end justify-between mt-2.5">
                <p className="text-[18px] font-extrabold text-foreground leading-none">14 months</p>
                <span
                  className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold"
                  style={{ backgroundColor: "#FEF2F2", color: "#EF4444", border: "1px solid #FEE2E2" }}
                >
                  <ChevronDown className="w-2.5 h-2.5" /> 2m
                </span>
              </div>
            </div>

            {/* Monthly Burn */}
            <div
              className="rounded-xl p-5 flex flex-col justify-between border shadow-sm hover:shadow transition-shadow"
              style={{ backgroundColor: "rgba(249, 115, 22, 0.03)", borderColor: "rgba(249, 115, 22, 0.15)" }}
            >
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Monthly Burn</p>
              <div className="flex items-end justify-between mt-2.5">
                <p className="text-[18px] font-extrabold text-foreground leading-none">$180K</p>
                <span
                  className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold"
                  style={{ backgroundColor: "#FFF7ED", color: "#EA580C", border: "1px solid #FFEDD5" }}
                >
                  <ChevronUp className="w-2.5 h-2.5" /> 8%
                </span>
              </div>
            </div>

            {/* Headcount */}
            <div
              className="rounded-xl p-5 flex flex-col justify-between border shadow-sm hover:shadow transition-shadow"
              style={{ backgroundColor: "rgba(100, 116, 139, 0.03)", borderColor: "rgba(100, 116, 139, 0.15)" }}
            >
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Headcount</p>
              <div className="flex items-end justify-between mt-2.5">
                <p className="text-[18px] font-extrabold text-foreground leading-none">22</p>
                <span
                  className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold"
                  style={{ backgroundColor: "#F3F4F6", color: "#4B5563", border: "1px solid #E5E7EB" }}
                >
                  +2
                </span>
              </div>
            </div>

            {/* Cash Balance */}
            <div
              className="rounded-xl p-5 flex flex-col justify-between border shadow-sm hover:shadow transition-shadow"
              style={{ backgroundColor: "rgba(16, 185, 129, 0.03)", borderColor: "rgba(16, 185, 129, 0.15)" }}
            >
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Cash Balance</p>
              <div className="flex items-end justify-between mt-2.5">
                <p className="text-[18px] font-extrabold text-foreground leading-none">$2.1M</p>
              </div>
            </div>

            {/* Cap Table Events */}
            <div
              className="rounded-xl p-5 flex flex-col justify-between border shadow-sm hover:shadow transition-shadow"
              style={{ backgroundColor: "rgba(59, 130, 246, 0.03)", borderColor: "rgba(59, 130, 246, 0.15)" }}
            >
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Cap Table Events</p>
              <div className="mt-2.5 min-h-[18px] flex items-end">
                <button
                  onClick={() => onNavigateModule?.("captable")}
                  className="text-xs font-semibold text-left underline text-primary decoration-primary/40 leading-tight hover:opacity-85 transition-opacity cursor-pointer"
                >
                  1 new grant approved
                </button>
              </div>
            </div>
          </div>

          <hr className="border-t border-border my-5" />

          {/* Links as bordered button tiles */}
          <div className="flex items-center gap-4 text-xs font-semibold">
            <button
              onClick={() => onNavigateModule?.("metrics")}
              className="px-4 py-2 border border-border rounded-xl bg-card hover:bg-muted text-primary transition-all cursor-pointer shadow-sm flex items-center gap-1.5"
            >
              <span>View full Metrics</span>
              <span>&rarr;</span>
            </button>
            <button
              onClick={() => onNavigateModule?.("captable")}
              className="px-4 py-2 border border-border rounded-xl bg-card hover:bg-muted text-primary transition-all cursor-pointer shadow-sm flex items-center gap-1.5"
            >
              <span>View full Cap Table</span>
              <span>&rarr;</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="relative">
          {/* Greyed out tiles */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-5 px-8 py-6 opacity-[0.15] select-none pointer-events-none mb-4">
            {/* Runway */}
            <div className="rounded-xl p-5 flex flex-col justify-between border" style={{ backgroundColor: "rgba(239, 68, 68, 0.03)", borderColor: "rgba(239, 68, 68, 0.15)" }}>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Runway</p>
              <div className="flex items-end justify-between mt-2.5">
                <p className="text-[18px] font-extrabold leading-none text-foreground">14 months</p>
              </div>
            </div>
            {/* Monthly Burn */}
            <div className="rounded-xl p-5 flex flex-col justify-between border" style={{ backgroundColor: "rgba(249, 115, 22, 0.03)", borderColor: "rgba(249, 115, 22, 0.15)" }}>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Monthly Burn</p>
              <div className="flex items-end justify-between mt-2.5">
                <p className="text-[18px] font-extrabold leading-none text-foreground">$180K</p>
              </div>
            </div>
            {/* Headcount */}
            <div className="rounded-xl p-5 flex flex-col justify-between border" style={{ backgroundColor: "rgba(100, 116, 139, 0.03)", borderColor: "rgba(100, 116, 139, 0.15)" }}>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Headcount</p>
              <div className="flex items-end justify-between mt-2.5">
                <p className="text-[18px] font-extrabold leading-none text-foreground">22</p>
              </div>
            </div>
            {/* Cash Balance */}
            <div className="rounded-xl p-5 flex flex-col justify-between border" style={{ backgroundColor: "rgba(16, 185, 129, 0.03)", borderColor: "rgba(16, 185, 129, 0.15)" }}>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Cash Balance</p>
              <div className="flex items-end justify-between mt-2.5">
                <p className="text-[18px] font-extrabold leading-none text-foreground">$2.1M</p>
              </div>
            </div>
            {/* Cap Table Events */}
            <div className="rounded-xl p-5 flex flex-col justify-between border" style={{ backgroundColor: "rgba(59, 130, 246, 0.03)", borderColor: "rgba(59, 130, 246, 0.15)" }}>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Cap Table Events</p>
              <div className="mt-2.5">
                <p className="text-xs underline leading-tight text-foreground">1 new grant approved</p>
              </div>
            </div>
          </div>

          {/* Centered Connection Message & Button */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-card/65 backdrop-blur-[0.5px]">
            <p className="text-sm font-semibold text-foreground max-w-sm">
              Connect your Cap Table and Metrics to see live board insights here
            </p>
            <button
              onClick={() => setConnected(true)}
              className="mt-3 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-primary hover:opacity-90 transition-opacity border border-primary/20 shadow-sm cursor-pointer"
              style={{ boxShadow: "0 1px 3px rgba(255,107,44,0.3)" }}
            >
              Connect Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BoardOverview({ onSchedule, onOpenMeeting, onNavigateModule }: Props) {
  const nextMeeting       = MEETINGS.find((m) => m.status === "Upcoming")!;
  const nextAgendaPreview = nextMeeting.agenda.slice(0, 4);
  const acceptedCount     = nextMeeting.rsvps.filter((r) => r.status === "accepted").length;

  return (
    <div className="px-10 py-10 max-w-6xl mx-auto">

      {/* ── Page header ───────────────────────────────────────────────────── */}
      <div className="flex items-start justify-between mb-10">
        <div>
          <h1 className="text-[34px] font-extrabold text-foreground tracking-tight leading-tight text-balance">
            Board Overview
          </h1>
          <p className="text-[15px] text-muted-foreground mt-1.5 font-medium">
            Arclight Ventures &middot; Q3 2025
          </p>
        </div>
        <button
          onClick={onSchedule}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{
            backgroundColor: "var(--primary)",
            border: "1px solid var(--primary)",
            boxShadow: "0 1px 3px rgba(255,107,44,0.3)",
          }}
        >
          <Plus className="w-4 h-4" />
          Schedule Meeting
        </button>
      </div>

      {/* ── Stats row ─────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          { 
            label: "Board Members", 
            value: "5",  
            sub: "4 directors · 1 observer", 
            bgColor: "rgba(79, 70, 229, 0.04)", 
            borderColor: "rgba(79, 70, 229, 0.2)", 
            color: "#4F46E5" 
          },
          { 
            label: "Meetings YTD",  
            value: "4",  
            sub: "1 upcoming", 
            bgColor: "rgba(16, 185, 129, 0.04)", 
            borderColor: "rgba(16, 185, 129, 0.2)", 
            color: "#10B981" 
          },
          { 
            label: "Resolutions",   
            value: "5",  
            sub: "2 pending signatures", 
            bgColor: "rgba(245, 158, 11, 0.04)", 
            borderColor: "rgba(245, 158, 11, 0.2)", 
            color: "#D97706" 
          },
          { 
            label: "Open Items",    
            value: "3",  
            sub: "1 overdue", 
            bgColor: "rgba(244, 63, 94, 0.04)", 
            borderColor: "rgba(244, 63, 94, 0.2)", 
            color: "#E11D48" 
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl px-8 py-6 border shadow-sm hover:shadow transition-all"
            style={{ 
              backgroundColor: stat.bgColor, 
              borderColor: stat.borderColor 
            }}
          >
            <p className="text-[30px] font-extrabold leading-none" style={{ color: stat.color }}>
              {stat.value}
            </p>
            <p className="text-[13px] font-semibold text-foreground mt-2">{stat.label}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* ── Main content stack ────────────────────────────────────────────── */}
      <div className="flex flex-col gap-8">

          {/* ── Board Snapshot Card ── */}
          <BoardSnapshotCard onNavigateModule={onNavigateModule} />

          {/* ── Catch Up card ── */}
          <CatchUpCard onOpenMeeting={onOpenMeeting} />

          {/* ── Next Meeting — unified card ── */}
          <div
            className="bg-card rounded-xl overflow-hidden border border-border shadow-sm"
          >
            {/* Header region */}
            <div className="px-8 py-6 flex items-start justify-between">
              <div>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-2.5"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--primary)",
                    border: "1px solid #FFD4BB",
                  }}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Next Meeting
                </span>
                <h2 className="text-[18px] font-bold text-foreground leading-snug">
                  {nextMeeting.title}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {nextMeeting.date} &middot; {nextMeeting.time}
                </p>
              </div>
              <button
                onClick={() => onOpenMeeting(nextMeeting.id)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-70"
                style={{
                  color: "var(--primary)",
                  border: "1px solid #FFD4BB",
                  backgroundColor: "var(--accent)",
                }}
              >
                View Details <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Agenda Preview sub-section */}
            <SubSection
              icon={ListChecks}
              title="Agenda Preview"
              subtitle={`${nextMeeting.agenda.length} items · ${nextMeeting.agenda.reduce((s, i) => s + i.duration, 0)} min total`}
            />
            <div className="px-8 py-4">
              {nextAgendaPreview.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 py-4.5"
                  style={{
                    borderBottom:
                      idx < nextAgendaPreview.length - 1
                        ? "1px solid var(--border)"
                        : "none",
                  }}
                >
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 text-white"
                    style={{ backgroundColor: "var(--primary)" }}
                  >
                    {item.order}
                  </span>
                  <span className="text-[13px] text-foreground flex-1 font-medium">{item.title}</span>
                  <span className="text-xs text-muted-foreground shrink-0 tabular-nums">
                    {item.duration}m
                  </span>
                </div>
              ))}
              {nextMeeting.agenda.length > 4 && (
                <div className="py-3">
                  <button
                    onClick={() => onOpenMeeting(nextMeeting.id)}
                    className="text-xs font-semibold transition-opacity hover:opacity-70"
                    style={{ color: "var(--primary)" }}
                  >
                    + {nextMeeting.agenda.length - 4} more items
                  </button>
                </div>
              )}
            </div>

            {/* Attendance sub-section */}
            <SubSection
              icon={Users}
              title="Attendance"
              subtitle={`${acceptedCount} of ${nextMeeting.rsvps.length} confirmed`}
            />
            <div className="px-8 py-4">
              {nextMeeting.rsvps.map((r, idx) => {
                const member = BOARD_MEMBERS.find((m) => m.id === r.memberId)!;
                return (
                  <div
                    key={r.memberId}
                    className="flex items-center gap-4 py-4.5"
                    style={{
                      borderBottom:
                        idx < nextMeeting.rsvps.length - 1
                          ? "1px solid var(--border)"
                          : "none",
                    }}
                  >
                    <Avatar
                      initials={member.initials}
                      color={member.avatarColor}
                      size="md"
                      title={member.name}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-foreground leading-tight">
                        {member.name}
                      </p>
                      <p className="text-[11px] text-muted-foreground">{member.affiliation}</p>
                    </div>
                    <RSVPBadge status={r.status} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Open Items card ── */}
          <div
            className="bg-card rounded-xl overflow-hidden border border-border shadow-sm"
          >
            <SectionHeader icon={AlertCircle} title="Open Items" subtitle="Action items pending resolution" />
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    <th className="text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-widest px-8 py-4">Item</th>
                    <th className="text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-widest px-4 py-4">Owner</th>
                    <th className="text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-widest px-4 py-4">Due</th>
                    <th className="text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-widest px-4 py-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {OPEN_ITEMS.map((item, idx) => {
                    const member = BOARD_MEMBERS.find((m) => m.initials === item.owner);
                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-muted/40 transition-colors"
                        style={{
                          borderBottom:
                            idx < OPEN_ITEMS.length - 1
                              ? "1px solid var(--border)"
                              : "none",
                        }}
                      >
                        <td className="py-5 px-8 text-[13px] text-foreground font-medium">{item.title}</td>
                        <td className="py-5 px-4">
                          {member ? (
                            <Avatar initials={member.initials} color={member.avatarColor} size="sm" title={member.name} />
                          ) : (
                            <span className="text-sm text-muted-foreground">{item.owner}</span>
                          )}
                        </td>
                        <td className="py-5 px-4 text-[13px] text-muted-foreground whitespace-nowrap">{item.dueDate}</td>
                        <td className="py-5 px-4"><StatusPill status={item.status} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
      </div>
    </div>
  );
}
