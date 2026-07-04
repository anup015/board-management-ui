"use client";

import { useState } from "react";
import { Search, Plus, FileText, ChevronRight } from "lucide-react";
import { MEETINGS, BOARD_MEMBERS, type Meeting } from "@/lib/mock-data";

type Props = {
  onOpenMeeting: (id: string) => void;
  onSchedule: () => void;
};

function StatusBadge({ status }: { status: Meeting["status"] }) {
  if (status === "Upcoming")
    return (
      <span
        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold"
        style={{ backgroundColor: "var(--accent)", color: "var(--primary)", border: "1px solid #FFD4BB" }}
      >
        Upcoming
      </span>
    );
  if (status === "Completed")
    return (
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
        Completed
      </span>
    );
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-secondary text-muted-foreground border border-border">
      Draft
    </span>
  );
}

function AvatarStack({ memberIds }: { memberIds: string[] }) {
  const members = memberIds
    .map((id) => BOARD_MEMBERS.find((m) => m.id === id))
    .filter(Boolean) as typeof BOARD_MEMBERS;

  return (
    <div className="flex -space-x-2">
      {members.slice(0, 4).map((m) => (
        <span
          key={m.id}
          title={m.name}
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold ring-2 ring-card"
          style={{ backgroundColor: m.avatarColor }}
        >
          {m.initials}
        </span>
      ))}
      {members.length > 4 && (
        <span className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-medium text-muted-foreground ring-2 ring-card">
          +{members.length - 4}
        </span>
      )}
    </div>
  );
}

export default function MeetingsList({ onOpenMeeting, onSchedule }: Props) {
  const [search, setSearch]       = useState("");
  const [statusFilter, setFilter] = useState<"All" | Meeting["status"]>("All");

  const filtered = MEETINGS.filter((m) => {
    const matchesSearch =
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.date.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || m.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="px-10 py-10 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-10">
        <div>
          <h1 className="text-[36px] font-bold text-foreground tracking-tight leading-tight">Meetings</h1>
          <p className="text-base text-muted-foreground mt-1">{MEETINGS.length} meetings total</p>
        </div>
        <button
          onClick={onSchedule}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--primary)", border: "1px solid var(--primary)", boxShadow: "0 1px 3px rgba(255,107,44,0.3)" }}
        >
          <Plus className="w-4 h-4" />
          Schedule Meeting
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-8">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search meetings…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-colors"
            style={{ border: "1px solid var(--border)" }}
          />
        </div>
        <div className="flex items-center gap-2">
          {(["All", "Upcoming", "Completed"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-4 py-2 rounded-lg text-xs font-semibold border transition-colors"
              style={
                statusFilter === f
                  ? { backgroundColor: "var(--primary)", color: "#fff", borderColor: "var(--primary)" }
                  : { backgroundColor: "var(--card)", color: "var(--muted-foreground)", borderColor: "var(--border)" }
              }
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div
        className="bg-card rounded-xl shadow-sm overflow-hidden"
        style={{ border: "1px solid var(--border)" }}
      >
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--secondary)" }}>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-widest px-7 py-4">Meeting</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-widest px-7 py-4">Date</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-widest px-7 py-4">Status</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-widest px-7 py-4">Attendees</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-widest px-7 py-4">Docs</th>
              <th className="px-7 py-4" />
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-7 py-16 text-center text-muted-foreground text-sm">
                  No meetings match your search.
                </td>
              </tr>
            ) : (
              filtered.map((meeting, idx) => (
                <tr
                  key={meeting.id}
                  className="hover:bg-muted/40 cursor-pointer transition-colors group"
                  style={{ borderBottom: idx < filtered.length - 1 ? "1px solid var(--border)" : "none" }}
                  onClick={() => onOpenMeeting(meeting.id)}
                >
                  <td className="px-7 py-5">
                    <span
                      className="text-sm font-semibold text-foreground transition-colors"
                      style={{ color: "inherit" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--primary)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "inherit")}
                    >
                      {meeting.title}
                    </span>
                  </td>
                  <td className="px-7 py-5 text-sm text-muted-foreground whitespace-nowrap">{meeting.date}</td>
                  <td className="px-7 py-5">
                    <StatusBadge status={meeting.status} />
                  </td>
                  <td className="px-7 py-5">
                    <AvatarStack memberIds={meeting.rsvps.map((r) => r.memberId)} />
                  </td>
                  <td className="px-7 py-5">
                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                      <FileText className="w-4 h-4" />
                      {meeting.docCount}
                    </span>
                  </td>
                  <td className="px-7 py-5 text-right">
                    <ChevronRight
                      className="w-4 h-4 ml-auto transition-colors"
                      style={{ color: "var(--muted-foreground)" }}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
