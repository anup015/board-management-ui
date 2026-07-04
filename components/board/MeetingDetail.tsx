"use client";

import { useState } from "react";
import {
  ChevronLeft,
  Video,
  ChevronDown,
  ChevronUp,
  FileText,
  FileSpreadsheet,
  Presentation,
  File,
  Eye,
  Sparkles,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
} from "lucide-react";
import { BOARD_MEMBERS, RESOLUTIONS, type Meeting } from "@/lib/mock-data";

type MeetingTab = "agenda" | "materials" | "minutes" | "resolutions";

type Props = {
  meeting: Meeting;
  onBack: () => void;
  onSchedule: () => void;
};

function StatusBadge({ status }: { status: Meeting["status"] }) {
  if (status === "Upcoming")
    return (
      <span
        className="px-3 py-1 rounded-full text-xs font-semibold"
        style={{ backgroundColor: "var(--accent)", color: "var(--primary)", border: "1px solid #FFD4BB" }}
      >
        Upcoming
      </span>
    );
  if (status === "Completed")
    return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">Completed</span>;
  return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary text-muted-foreground border border-border">Draft</span>;
}

const FILE_ICONS: Record<string, React.ElementType> = {
  PDF:  FileText,
  XLSX: FileSpreadsheet,
  PPTX: Presentation,
  DOCX: File,
};

const FILE_BG: Record<string, string> = {
  PDF:  "#FEF2F2",
  XLSX: "#F0FDF4",
  PPTX: "#FFF3ED",
  DOCX: "#EFF6FF",
};

const FILE_COLOR: Record<string, string> = {
  PDF:  "#EF4444",
  XLSX: "#10B981",
  PPTX: "#FF6B2C",
  DOCX: "#3B82F6",
};

function ResolutionStatusBadge({ status }: { status: string }) {
  if (status === "Executed")
    return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">Executed</span>;
  if (status === "Pending Signatures")
    return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100">Pending Signatures</span>;
  return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary text-muted-foreground border border-border">Draft</span>;
}

export default function MeetingDetail({ meeting, onBack }: Props) {
  const [activeTab, setActiveTab]         = useState<MeetingTab>("agenda");
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const meetingResolutions = RESOLUTIONS.filter((r) => r.meetingId === meeting.id);

  const innerTabs: { id: MeetingTab; label: string }[] = [
    { id: "agenda",      label: "Agenda"      },
    { id: "materials",   label: "Materials"   },
    { id: "minutes",     label: "Minutes"     },
    { id: "resolutions", label: "Resolutions" },
  ];

  return (
    <div className="px-10 py-10 max-w-5xl mx-auto">
      {/* Back breadcrumb */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        All Meetings
      </button>

      {/* Meeting header card */}
      <div
        className="bg-card rounded-xl shadow-sm mb-8"
        style={{ border: "1px solid var(--border)" }}
      >
        <div className="px-8 py-7 flex items-start justify-between">
          <div>
            <div className="mb-3">
              <StatusBadge status={meeting.status} />
            </div>
            <h1 className="text-[28px] font-bold text-foreground leading-tight">{meeting.title}</h1>
            <p className="text-base text-muted-foreground mt-2">{meeting.date} &middot; {meeting.time}</p>
          </div>
          {meeting.status === "Upcoming" && (
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors"
              style={{ border: "1px solid #059669" }}
            >
              <Video className="w-4 h-4" />
              Join Call
            </a>
          )}
        </div>
      </div>

      {/* Inner tabs */}
      <div
        className="flex items-end gap-0 mb-8 bg-card rounded-t-xl"
        style={{ borderBottom: "1px solid var(--border)", borderTop: "1px solid var(--border)", borderLeft: "1px solid var(--border)", borderRight: "1px solid var(--border)", borderRadius: "0.75rem 0.75rem 0 0", padding: "0 2rem" }}
        role="tablist"
      >
        {innerTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className="relative px-5 py-4 text-sm font-medium transition-colors duration-150"
              style={isActive ? { color: "var(--primary)" } : { color: "var(--muted-foreground)" }}
            >
              {tab.label}
              <span
                className="absolute bottom-0 left-0 right-0 h-[2px] rounded-t-sm"
                style={{ backgroundColor: isActive ? "var(--primary)" : "transparent" }}
              />
            </button>
          );
        })}
      </div>

      {/* Agenda tab */}
      {activeTab === "agenda" && (
        <div
          className="bg-card rounded-xl shadow-sm overflow-hidden"
          style={{ border: "1px solid var(--border)" }}
        >
          {meeting.agenda.map((item, idx) => {
            const isExpanded = expandedItems.has(item.id);
            return (
              <div
                key={item.id}
                style={{ borderBottom: idx < meeting.agenda.length - 1 ? "1px solid var(--border)" : "none" }}
              >
                <button
                  className="w-full flex items-center gap-5 px-8 py-5 hover:bg-muted/40 transition-colors text-left"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isExpanded}
                >
                  <span
                    className="w-7 h-7 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "var(--primary)" }}
                  >
                    {item.order}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.presenter}</p>
                  </div>
                  <span className="flex items-center gap-1.5 text-sm text-muted-foreground shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                    {item.duration}m
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground ml-1" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground ml-1" />
                  )}
                </button>
                {isExpanded && item.notes && (
                  <div className="px-8 pb-5 pt-0 ml-12">
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.notes}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Materials tab */}
      {activeTab === "materials" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {meeting.materials.map((mat) => {
            const Icon = FILE_ICONS[mat.type] ?? File;
            const bg = FILE_BG[mat.type] ?? "#F4F4F5";
            const color = FILE_COLOR[mat.type] ?? "#71717A";
            return (
              <div
                key={mat.id}
                className="bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow"
                style={{ border: "1px solid var(--border)" }}
              >
                {/* Document type header strip */}
                <div
                  className="rounded-t-xl px-6 pt-6 pb-4 flex items-center gap-3"
                  style={{ backgroundColor: bg }}
                >
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: color + "22" }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-foreground truncate">{mat.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{mat.type} &middot; {mat.size}</p>
                  </div>
                </div>

                <div className="px-6 py-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Eye className="w-3.5 h-3.5 text-muted-foreground" />
                      <div className="flex -space-x-1.5">
                        {mat.viewedBy.map((initials) => {
                          const m = BOARD_MEMBERS.find((bm) => bm.initials === initials);
                          return (
                            <span
                              key={initials}
                              title={m?.name ?? initials}
                              className="w-6 h-6 rounded-full text-white text-[10px] font-semibold flex items-center justify-center ring-1 ring-card"
                              style={{ backgroundColor: m?.avatarColor ?? "#6366f1" }}
                            >
                              {initials[0]}
                            </span>
                          );
                        })}
                      </div>
                      <span className="text-xs text-muted-foreground">{mat.viewedBy.length} viewed</span>
                    </div>
                    <span
                      className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                      style={{ backgroundColor: "var(--accent)", color: "var(--primary)" }}
                    >
                      {mat.version}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                    <span>Uploaded {mat.uploadedAt}</span>
                  </div>

                  <button
                    className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-colors border"
                    style={{ color: "var(--primary)", borderColor: "#FFD4BB", backgroundColor: "var(--accent)" }}
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Minutes tab */}
      {activeTab === "minutes" && (
        <div className="space-y-6">
          {meeting.minutesDraft ? (
            <>
              {/* AI badge */}
              <div
                className="rounded-xl px-6 py-4 flex items-start gap-4"
                style={{ backgroundColor: "var(--accent)", border: "1px solid #FFD4BB" }}
              >
                <Sparkles className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--primary)" }} />
                <div>
                  <p className="text-sm font-bold" style={{ color: "#7C2D12" }}>AI Draft — review before sharing</p>
                  <p className="text-sm text-muted-foreground mt-0.5">Generated from agenda and meeting notes. Verify accuracy before publishing.</p>
                </div>
              </div>

              {/* Draft content */}
              <div
                className="bg-card rounded-xl shadow-sm"
                style={{ border: "1px solid var(--border)" }}
              >
                <div className="px-8 py-8">
                  {meeting.minutesDraft.split("\n\n").map((block, i) => {
                    const lines = block.split("\n");
                    const header = lines[0].startsWith("**") ? lines[0].replace(/\*\*/g, "") : null;
                    const body   = header ? lines.slice(1) : lines;
                    return (
                      <div key={i} className={i > 0 ? "mt-8 pt-8" : ""} style={i > 0 ? { borderTop: "1px solid var(--border)" } : {}}>
                        {header && (
                          <h3 className="text-base font-bold text-foreground mb-4">{header}</h3>
                        )}
                        <ul className="space-y-2.5">
                          {body.map((line, j) => (
                            <li key={j} className="text-sm text-muted-foreground leading-relaxed">
                              {line.startsWith("- ") ? (
                                <span className="flex gap-3">
                                  <span
                                    className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                                    style={{ backgroundColor: "var(--primary)" }}
                                  />
                                  {line.slice(2)}
                                </span>
                              ) : (
                                line
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "var(--primary)", border: "1px solid var(--primary)", boxShadow: "0 1px 3px rgba(255,107,44,0.3)" }}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Approve &amp; Publish
                </button>
              </div>
            </>
          ) : (
            <div
              className="bg-card rounded-xl shadow-sm px-8 py-16 text-center"
              style={{ border: "1px solid var(--border)" }}
            >
              <AlertCircle className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
              <p className="text-base font-semibold text-foreground">Minutes not yet available</p>
              <p className="text-sm text-muted-foreground mt-2">Minutes will be generated after the meeting concludes.</p>
            </div>
          )}
        </div>
      )}

      {/* Resolutions tab */}
      {activeTab === "resolutions" && (
        <div className="space-y-5">
          {meetingResolutions.length === 0 ? (
            <div
              className="bg-card rounded-xl shadow-sm px-8 py-16 text-center"
              style={{ border: "1px solid var(--border)" }}
            >
              <p className="text-sm text-muted-foreground">No resolutions for this meeting.</p>
            </div>
          ) : (
            meetingResolutions.map((res) => {
              const signed   = res.signers.filter((s) => s.signed).length;
              const total    = res.signers.length;
              const progress = Math.round((signed / total) * 100);

              return (
                <div
                  key={res.id}
                  className="bg-card rounded-xl shadow-sm"
                  style={{ border: "1px solid var(--border)" }}
                >
                  <div className="px-8 py-7">
                    <div className="flex items-start justify-between gap-6 mb-5">
                      <p className="text-base font-bold text-foreground leading-snug">{res.title}</p>
                      <ResolutionStatusBadge status={res.status} />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-2">{res.text}</p>

                    {/* Signature progress */}
                    <div className="mb-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-muted-foreground">{signed} of {total} signed</span>
                        <span className="text-sm text-muted-foreground">{progress}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-secondary overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{ width: `${progress}%`, backgroundColor: "var(--primary)" }}
                        />
                      </div>
                    </div>

                    {/* Signer list */}
                    <div className="flex flex-wrap gap-3">
                      {res.signers.map((s) => {
                        const member = BOARD_MEMBERS.find((m) => m.id === s.memberId);
                        if (!member) return null;
                        return (
                          <div key={s.memberId} className="flex items-center gap-2">
                            <span
                              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-semibold ring-1 ring-border"
                              style={{ backgroundColor: member.avatarColor }}
                            >
                              {member.initials[0]}
                            </span>
                            {s.signed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            ) : (
                              <Clock className="w-4 h-4 text-amber-400" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
