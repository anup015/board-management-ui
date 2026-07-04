"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import BoardOverview from "./BoardOverview";
import MeetingsList from "./MeetingsList";
import MeetingDetail from "./MeetingDetail";
import Archive from "./Archive";
import ResolutionsList from "./ResolutionsList";
import Members from "./Members";
import Voting from "./Voting";
import NewMeetingModal from "./NewMeetingModal";
import { MEETINGS } from "@/lib/mock-data";

export type BoardTab = "overview" | "meetings" | "archive" | "resolutions" | "voting" | "members";

const TABS: { id: BoardTab; label: string }[] = [
  { id: "overview",    label: "Overview"    },
  { id: "meetings",    label: "Meetings"    },
  { id: "archive",     label: "Archive"     },
  { id: "resolutions", label: "Resolutions" },
  { id: "voting",      label: "Voting"      },
  { id: "members",     label: "Members"     },
];

export default function BoardShell() {
  const [activeTab, setActiveTab]                 = useState<BoardTab>("overview");
  const [selectedMeetingId, setSelectedMeetingId] = useState<string | null>(null);
  const [showNewMeeting, setShowNewMeeting]       = useState(false);
  const [activeModule, setActiveModule]           = useState<string>("board");

  const openMeeting = (id: string) => {
    setSelectedMeetingId(id);
    setActiveTab("meetings");
  };

  const selectedMeeting = MEETINGS.find((m) => m.id === selectedMeetingId) ?? null;

  const renderContent = () => {
    if (activeTab === "meetings" && selectedMeeting) {
      return (
        <MeetingDetail
          meeting={selectedMeeting}
          onBack={() => setSelectedMeetingId(null)}
          onSchedule={() => setShowNewMeeting(true)}
        />
      );
    }

    switch (activeTab) {
      case "overview":
        return (
          <BoardOverview
            onSchedule={() => setShowNewMeeting(true)}
            onOpenMeeting={openMeeting}
            onNavigateModule={setActiveModule}
          />
        );
      case "meetings":
        return (
          <MeetingsList
            onOpenMeeting={openMeeting}
            onSchedule={() => setShowNewMeeting(true)}
          />
        );
      case "archive":     return <Archive onOpenMeeting={openMeeting} />;
      case "resolutions": return <ResolutionsList />;
      case "voting":      return <Voting />;
      case "members":     return <Members />;
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar activeModule={activeModule} onModuleChange={setActiveModule} />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {activeModule === "board" ? (
          <>
            {/* Top bar for Board module */}
            <header className="shrink-0 bg-card" style={{ borderBottom: "1px solid var(--border)" }}>
              {/* Breadcrumb row */}
              <div className="flex items-center justify-between px-10 pt-5 pb-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Meridian OS</span>
                  <span className="text-muted-foreground/40 text-xs">/</span>
                  <span className="text-xs font-semibold text-foreground">Board</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: "#22c55e" }}
                  />
                  Arclight Ventures
                </div>
              </div>

              {/* Tab bar */}
              <nav
                className="flex items-end gap-0 px-10 mt-4"
                aria-label="Board section navigation"
                role="tablist"
              >
                {TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveTab(tab.id);
                        if (tab.id !== "meetings") setSelectedMeetingId(null);
                      }}
                      className="relative px-5 py-3 text-sm font-medium transition-colors duration-150"
                      style={
                        isActive
                          ? { color: "var(--primary)" }
                          : { color: "var(--muted-foreground)" }
                      }
                    >
                      {tab.label}
                      {/* Orange underline for active */}
                      <span
                        className="absolute bottom-0 left-0 right-0 h-[2px] rounded-t-sm transition-all duration-150"
                        style={{
                          backgroundColor: isActive ? "var(--primary)" : "transparent",
                        }}
                      />
                    </button>
                  );
                })}
              </nav>
            </header>

            {/* Scrollable content */}
            <main className="flex-1 overflow-y-auto bg-background" id="board-main">
              {renderContent()}
            </main>
          </>
        ) : (
          <main className="flex-1 overflow-y-auto bg-background">
            {activeModule === "metrics" && <MockMetricsModule onBackToBoard={() => setActiveModule("board")} />}
            {activeModule === "captable" && <MockCapTableModule onBackToBoard={() => setActiveModule("board")} />}
            {activeModule === "dashboard" && <MockDashboardModule onBackToBoard={() => setActiveModule("board")} />}
            {activeModule === "docs" && <MockDocsModule onBackToBoard={() => setActiveModule("board")} />}
          </main>
        )}
      </div>

      {showNewMeeting && (
        <NewMeetingModal onClose={() => setShowNewMeeting(false)} />
      )}
    </div>
  );
}

// ── Mock Module Components ──────────────────────────────────────────────────

function MockHeader({
  moduleName,
  onBackToBoard,
}: {
  moduleName: string;
  onBackToBoard: () => void;
}) {
  return (
    <header className="shrink-0 bg-card px-10 py-5" style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Meridian OS</span>
          <span className="text-muted-foreground/40 text-xs">/</span>
          <span className="text-xs font-semibold text-foreground">{moduleName}</span>
        </div>
        <button
          onClick={onBackToBoard}
          className="text-xs font-semibold text-primary hover:underline"
        >
          &larr; Back to Board overview
        </button>
      </div>
      <h1 className="text-[28px] font-extrabold text-foreground tracking-tight leading-tight mt-3">
        {moduleName} Module
      </h1>
      <p className="text-sm text-muted-foreground mt-1">
        Arclight Ventures &middot; Live Workspace Insights
      </p>
    </header>
  );
}

function MockMetricsModule({ onBackToBoard }: { onBackToBoard: () => void }) {
  return (
    <div className="pb-10">
      <MockHeader moduleName="Metrics" onBackToBoard={onBackToBoard} />
      <div className="px-10 py-8 max-w-5xl mx-auto flex flex-col gap-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {[
            { label: "ARR Growth", value: "$8.4M", change: "+12% MoM", good: true },
            { label: "Net Revenue Retention", value: "118%", change: "Industry top 10%", good: true },
            { label: "LTV / CAC Ratio", value: "4.2x", change: "Target > 3.0x", good: true },
            { label: "Gross Margin", value: "78%", change: "-0.5% QoQ", good: false },
          ].map((metric) => (
            <div
              key={metric.label}
              className="bg-card rounded-xl p-5"
              style={{ border: "1px solid var(--border)", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
            >
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{metric.label}</p>
              <p className="text-3xl font-extrabold text-foreground mt-2">{metric.value}</p>
              <p
                className="text-xs font-medium mt-1.5"
                style={{ color: metric.good ? "var(--color-chart-3, #10B981)" : "var(--muted-foreground)" }}
              >
                {metric.change}
              </p>
            </div>
          ))}
        </div>

        {/* Mock Chart Area */}
        <div
          className="bg-card rounded-xl p-6 flex flex-col gap-4"
          style={{ border: "1px solid var(--border)", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
        >
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-foreground">ARR & Cash Trajectory</h3>
            <span className="text-xs text-muted-foreground">Rolling 12 Months</span>
          </div>
          <div className="h-64 flex items-end gap-2 pt-6 border-b border-l border-border px-2">
            {[3.2, 3.8, 4.1, 4.4, 4.8, 5.2, 5.8, 6.2, 6.9, 7.3, 7.8, 8.4].map((val, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                <div
                  className="w-full rounded-t"
                  style={{
                    height: `${(val / 10) * 200}px`,
                    backgroundColor: "var(--primary)",
                    opacity: 0.85,
                  }}
                />
                <span className="text-[10px] text-muted-foreground select-none mt-1">M{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MockCapTableModule({ onBackToBoard }: { onBackToBoard: () => void }) {
  return (
    <div className="pb-10">
      <MockHeader moduleName="Cap Table" onBackToBoard={onBackToBoard} />
      <div className="px-10 py-8 max-w-5xl mx-auto flex flex-col gap-8">
        {/* Quick summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-card rounded-xl p-5" style={{ border: "1px solid var(--border)" }}>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Fully Diluted Shares</p>
            <p className="text-3xl font-extrabold text-foreground mt-2">8,000,000</p>
            <p className="text-xs text-muted-foreground mt-1">Common & Preferred stock</p>
          </div>
          <div className="bg-card rounded-xl p-5" style={{ border: "1px solid var(--border)" }}>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Option Pool Refresh</p>
            <p className="text-3xl font-extrabold text-foreground mt-2">500,000</p>
            <p className="text-xs text-emerald-600 mt-1">✓ Approved and active</p>
          </div>
          <div className="bg-card rounded-xl p-5" style={{ border: "1px solid var(--border)" }}>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Total Shareholders</p>
            <p className="text-3xl font-extrabold text-foreground mt-2">32</p>
            <p className="text-xs text-muted-foreground mt-1">Founders, Angels & VCs</p>
          </div>
        </div>

        {/* Ownership distribution */}
        <div
          className="bg-card rounded-xl overflow-hidden"
          style={{ border: "1px solid var(--border)", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
        >
          <div className="px-6 py-4 border-b border-border bg-muted/20">
            <h3 className="font-bold text-foreground">Ownership Distribution</h3>
          </div>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground text-xs uppercase tracking-wider font-semibold">
                <th className="px-6 py-3.5">Shareholder</th>
                <th className="px-6 py-3.5">Shares</th>
                <th className="px-6 py-3.5">Ownership</th>
                <th className="px-6 py-3.5">Class</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { name: "Sarah Chen (Founder)", shares: "3,200,000", pct: "40.0%", class: "Common" },
                { name: "Sequoia Capital", shares: "2,400,000", pct: "30.0%", class: "Preferred (Series A)" },
                { name: "Andreessen Horowitz", shares: "1,200,000", pct: "15.0%", class: "Preferred (Series A)" },
                { name: "Option Pool", shares: "800,000", pct: "10.0%", class: "Common Pool" },
                { name: "Seed Syndicate", shares: "400,000", pct: "5.0%", class: "Common" },
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-muted/10">
                  <td className="px-6 py-3.5 font-medium text-foreground">{row.name}</td>
                  <td className="px-6 py-3.5 text-muted-foreground">{row.shares}</td>
                  <td className="px-6 py-3.5 font-semibold text-primary">{row.pct}</td>
                  <td className="px-6 py-3.5 text-muted-foreground">{row.class}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MockDashboardModule({ onBackToBoard }: { onBackToBoard: () => void }) {
  return (
    <div className="pb-10">
      <MockHeader moduleName="Dashboard" onBackToBoard={onBackToBoard} />
      <div className="px-10 py-8 max-w-5xl mx-auto flex flex-col gap-6">
        <div className="bg-card rounded-xl p-8 text-center" style={{ border: "1px solid var(--border)" }}>
          <p className="text-lg font-bold text-foreground">Welcome to the Meridian OS Workspace</p>
          <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">
            Select a module from the left sidebar to manage board actions, view live financial metrics, or examine cap tables.
          </p>
          <button
            onClick={onBackToBoard}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-primary transition-opacity hover:opacity-90 shadow-sm"
          >
            Go to Board module
          </button>
        </div>
      </div>
    </div>
  );
}

function MockDocsModule({ onBackToBoard }: { onBackToBoard: () => void }) {
  return (
    <div className="pb-10">
      <MockHeader moduleName="Docs" onBackToBoard={onBackToBoard} />
      <div className="px-10 py-8 max-w-5xl mx-auto flex flex-col gap-6">
        <div className="bg-card rounded-xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
          <div className="px-6 py-4 border-b border-border bg-muted/20">
            <h3 className="font-bold text-foreground">Workspace Document Library</h3>
          </div>
          <div className="p-6 divide-y divide-border">
            {[
              { name: "FY2026 Proposed Budget.xlsx", size: "1.4 MB", date: "Jul 1, 2026" },
              { name: "Series B Preferred Stock Purchase Agreement.pdf", size: "2.8 MB", date: "Jun 24, 2026" },
              { name: "Strategic Enterprise Pivot Framework.docx", size: "450 KB", date: "Jun 12, 2026" },
              { name: "Q2 Board Meeting Minutes - Approved.pdf", size: "820 KB", date: "Jun 18, 2026" },
            ].map((doc, idx) => (
              <div key={idx} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                <div>
                  <p className="font-medium text-foreground text-sm">{doc.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Uploaded {doc.date} &middot; {doc.size}</p>
                </div>
                <button className="text-xs font-semibold text-primary hover:underline">Download</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
