"use client";

import { useState } from "react";
import { CheckCircle2, Clock, PenLine, X } from "lucide-react";
import { RESOLUTIONS, BOARD_MEMBERS, MEETINGS, type Resolution } from "@/lib/mock-data";

function StatusBadge({ status }: { status: Resolution["status"] }) {
  if (status === "Executed")
    return (
      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
        Executed
      </span>
    );
  if (status === "Pending Signatures")
    return (
      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100">
        Pending Signatures
      </span>
    );
  return (
    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary text-muted-foreground border border-border">
      Draft
    </span>
  );
}

function ResolutionDetailModal({
  resolution,
  onClose,
}: {
  resolution: Resolution;
  onClose: () => void;
}) {
  const signed   = resolution.signers.filter((s) => s.signed).length;
  const total    = resolution.signers.length;
  const progress = Math.round((signed / total) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.35)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="bg-card rounded-2xl shadow-2xl w-full max-w-lg"
        style={{ border: "1px solid var(--border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between px-8 pt-7 pb-6" style={{ borderBottom: "1px solid var(--border)" }}>
          <div>
            <StatusBadge status={resolution.status} />
            <h2 className="text-xl font-bold text-foreground mt-3 leading-snug">{resolution.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-secondary transition-colors shrink-0 ml-4"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        <div className="px-8 py-7">
          {/* Resolution text */}
          <div
            className="rounded-xl px-6 py-5 mb-7"
            style={{ backgroundColor: "var(--secondary)", border: "1px solid var(--border)" }}
          >
            <p className="text-sm text-foreground leading-relaxed font-serif italic">{resolution.text}</p>
          </div>

          {/* Signature progress */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-foreground">Signature Progress</span>
              <span className="text-sm text-muted-foreground">{signed} / {total} signed</span>
            </div>
            <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${progress}%`, backgroundColor: "var(--primary)" }}
              />
            </div>
          </div>

          {/* Signer list */}
          <div className="flex flex-col gap-4">
            {resolution.signers.map((s) => {
              const member = BOARD_MEMBERS.find((m) => m.id === s.memberId);
              if (!member) return null;
              return (
                <div key={s.memberId} className="flex items-center gap-4">
                  <span
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold ring-2 ring-card"
                    style={{ backgroundColor: member.avatarColor }}
                  >
                    {member.initials}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.affiliation}</p>
                  </div>
                  {s.signed ? (
                    <div className="flex items-center gap-1.5 text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" />
                      <span className="text-xs font-semibold">Signed</span>
                      {s.signedAt && <span className="text-xs text-muted-foreground">&middot; {s.signedAt}</span>}
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-amber-500">
                      <Clock className="w-4 h-4" />
                      <span className="text-xs font-semibold">Pending</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div
          className="px-8 pb-7 flex justify-end gap-3"
          style={{ borderTop: "1px solid var(--border)", paddingTop: "1.5rem" }}
        >
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border text-sm font-medium text-muted-foreground hover:bg-secondary transition-colors"
            style={{ borderColor: "var(--border)" }}
          >
            Close
          </button>
          {resolution.status !== "Executed" && (
            <button
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--primary)", border: "1px solid var(--primary)", boxShadow: "0 1px 3px rgba(255,107,44,0.3)" }}
            >
              <PenLine className="w-4 h-4" />
              Sign Resolution
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ResolutionsList() {
  const [selected, setSelected] = useState<Resolution | null>(null);

  return (
    <div className="px-10 py-10 max-w-5xl mx-auto">
      <div className="mb-10">
        <h1 className="text-[36px] font-bold text-foreground tracking-tight leading-tight">Resolutions</h1>
        <p className="text-base text-muted-foreground mt-1">All board resolutions across meetings</p>
      </div>

      <div
        className="bg-card rounded-xl shadow-sm overflow-hidden"
        style={{ border: "1px solid var(--border)" }}
      >
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--secondary)" }}>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-widest px-7 py-4">Resolution</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-widest px-7 py-4">Meeting</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-widest px-7 py-4">Status</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-widest px-7 py-4">Signatures</th>
              <th className="px-7 py-4" />
            </tr>
          </thead>
          <tbody>
            {RESOLUTIONS.map((res, idx) => {
              const signed   = res.signers.filter((s) => s.signed).length;
              const total    = res.signers.length;
              const progress = Math.round((signed / total) * 100);
              const meeting  = MEETINGS.find((m) => m.id === res.meetingId);
              const needsMySignature = res.status === "Pending Signatures" && res.signers.some((s) => s.memberId === "bm3" && !s.signed);

              return (
                <tr
                  key={res.id}
                  className="hover:bg-muted/40 cursor-pointer transition-colors group"
                  style={{ borderBottom: idx < RESOLUTIONS.length - 1 ? "1px solid var(--border)" : "none" }}
                  onClick={() => setSelected(res)}
                >
                  <td className="px-7 py-5 max-w-xs">
                    <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1 block">
                      {res.title}
                    </span>
                    <span className="text-xs text-muted-foreground mt-0.5 block">{res.createdAt}</span>
                  </td>
                  <td className="px-7 py-5 text-sm text-muted-foreground whitespace-nowrap">
                    {meeting?.title ?? "—"}
                  </td>
                  <td className="px-7 py-5">
                    <StatusBadge status={res.status} />
                  </td>
                  <td className="px-7 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-28 h-2 rounded-full bg-secondary overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${progress}%`, backgroundColor: "var(--primary)" }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground">{signed}/{total}</span>
                    </div>
                  </td>
                  <td className="px-7 py-5 text-right">
                    {needsMySignature ? (
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelected(res); }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-90"
                        style={{ backgroundColor: "var(--primary)", border: "1px solid var(--primary)" }}
                      >
                        <PenLine className="w-3.5 h-3.5" /> Sign
                      </button>
                    ) : (
                      <span
                        className="text-sm font-medium group-hover:underline transition-colors"
                        style={{ color: "var(--primary)" }}
                      >
                        View &rarr;
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selected && (
        <ResolutionDetailModal resolution={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
