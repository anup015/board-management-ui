"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Plus,
  ChevronRight,
  X,
  Users,
  Lock,
  Eye,
  BarChart2,
  ArrowLeft,
  Bell,
  Vote as VoteIcon,
  Calendar,
} from "lucide-react";
import {
  VOTES,
  BOARD_MEMBERS,
  type Vote,
  type VoteOption,
  type CastVote,
} from "@/lib/mock-data";

// ── Helpers ───────────────────────────────────────────────────────────────────

function Avatar({
  initials,
  color,
  size = "md",
  title,
}: {
  initials: string;
  color: string;
  size?: "sm" | "md";
  title?: string;
}) {
  const sz = size === "sm" ? "w-7 h-7 text-xs" : "w-8 h-8 text-xs";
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

function StatusBadge({ status }: { status: "Open" | "Closed" }) {
  if (status === "Open")
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 text-xs font-semibold">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        Open
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-500 border border-zinc-200 text-xs font-semibold">
      Closed
    </span>
  );
}

function tallyVotes(vote: Vote) {
  const counts: Record<string, number> = {};
  for (const opt of vote.options) counts[opt.id] = 0;
  for (const v of vote.votes) {
    if (v.optionId) counts[v.optionId] = (counts[v.optionId] ?? 0) + 1;
  }
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return { counts, total };
}

function timeRemaining(closingDate: string): string {
  // Simple static calculation for mock purposes
  const now = new Date("2025-07-04");
  const close = new Date(closingDate.replace(",", ""));
  const diffMs = close.getTime() - now.getTime();
  if (diffMs <= 0) return "Closed";
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days === 1) return "1 day left";
  return `${days} days left`;
}

// ── Vote Detail panel ─────────────────────────────────────────────────────────

const CURRENT_USER_ID = "bm1"; // Sarah Chen (logged-in founder)

function VoteDetail({
  vote,
  onBack,
}: {
  vote: Vote;
  onBack: () => void;
}) {
  const { counts, total } = tallyVotes(vote);
  const myVote = vote.votes.find((v) => v.memberId === CURRENT_USER_ID);
  const hasVoted = myVote?.optionId !== null && myVote?.optionId !== undefined;
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(hasVoted);
  const isAnonymous = vote.ballotStyle === "anonymous" && vote.status !== "Closed";

  function castVote() {
    if (!selectedOption) return;
    setSubmitted(true);
  }

  return (
    <div className="px-10 py-10 max-w-4xl mx-auto">
      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm font-semibold mb-8 transition-opacity hover:opacity-70"
        style={{ color: "var(--muted-foreground)" }}
      >
        <ArrowLeft className="w-4 h-4" /> Back to Voting
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left — main */}
        <div className="lg:col-span-2 flex flex-col gap-5">

          {/* Header card */}
          <div
            className="bg-card rounded-xl px-7 py-6"
            style={{ border: "1px solid var(--border)", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <StatusBadge status={vote.status} />
                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold"
                    style={{
                      backgroundColor: vote.ballotStyle === "anonymous" ? "#F4F4F5" : "var(--accent)",
                      color: vote.ballotStyle === "anonymous" ? "var(--muted-foreground)" : "var(--primary)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {vote.ballotStyle === "anonymous" ? <Lock className="w-2.5 h-2.5" /> : <Eye className="w-2.5 h-2.5" />}
                    {vote.ballotStyle === "anonymous" ? "Anonymous ballot" : "Open ballot"}
                  </span>
                </div>
                <h1 className="text-[20px] font-bold text-foreground leading-snug">{vote.title}</h1>
              </div>
            </div>
            <p className="text-[13px] text-muted-foreground leading-relaxed">{vote.description}</p>
            <div className="flex items-center gap-4 mt-4 text-[12px] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Closes {vote.closingDate} &middot; {vote.closingTime}
              </span>
              {vote.status === "Open" && (
                <span
                  className="flex items-center gap-1.5 font-semibold"
                  style={{ color: "var(--primary)" }}
                >
                  <Clock className="w-3.5 h-3.5" />
                  {timeRemaining(vote.closingDate)}
                </span>
              )}
            </div>
          </div>

          {/* Cast vote card */}
          {vote.status === "Open" && (
            <div
              className="bg-card rounded-xl overflow-hidden"
              style={{ border: "1px solid var(--border)", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
            >
              <div
                className="px-7 py-4 flex items-center gap-3"
                style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--secondary)" }}
              >
                <VoteIcon className="w-4 h-4" style={{ color: "var(--primary)" }} />
                <p className="text-sm font-bold text-foreground">
                  {submitted ? "Your vote has been recorded" : "Cast your vote"}
                </p>
              </div>
              <div className="px-7 py-5">
                {submitted ? (
                  <div className="flex items-center gap-3 text-emerald-700">
                    <CheckCircle2 className="w-5 h-5" />
                    <p className="text-[13px] font-semibold">
                      You voted: <span className="font-bold">{vote.options.find((o) => o.id === (selectedOption ?? myVote?.optionId))?.label}</span>
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col gap-2.5 mb-5">
                      {vote.options.map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setSelectedOption(opt.id)}
                          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-[13px] font-medium transition-all"
                          style={{
                            border: selectedOption === opt.id
                              ? "2px solid var(--primary)"
                              : "1px solid var(--border)",
                            backgroundColor: selectedOption === opt.id ? "var(--accent)" : "var(--card)",
                            color: selectedOption === opt.id ? "var(--primary)" : "var(--foreground)",
                          }}
                        >
                          <span
                            className="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0"
                            style={{
                              borderColor: selectedOption === opt.id ? "var(--primary)" : "var(--border)",
                              backgroundColor: selectedOption === opt.id ? "var(--primary)" : "transparent",
                            }}
                          >
                            {selectedOption === opt.id && (
                              <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            )}
                          </span>
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={castVote}
                      disabled={!selectedOption}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity"
                      style={{
                        backgroundColor: selectedOption ? "var(--primary)" : "var(--muted-foreground)",
                        border: `1px solid ${selectedOption ? "var(--primary)" : "var(--border)"}`,
                        opacity: selectedOption ? 1 : 0.5,
                        cursor: selectedOption ? "pointer" : "not-allowed",
                      }}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Submit Vote
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Results card */}
          <div
            className="bg-card rounded-xl overflow-hidden"
            style={{ border: "1px solid var(--border)", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
          >
            <div
              className="px-7 py-4 flex items-center gap-3"
              style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--secondary)" }}
            >
              <BarChart2 className="w-4 h-4" style={{ color: "var(--primary)" }} />
              <p className="text-sm font-bold text-foreground">Results</p>
              <span className="ml-auto text-[11px] text-muted-foreground font-medium">
                {total} of {vote.eligibleMemberIds.length} voted
              </span>
            </div>
            <div className="px-7 py-5 flex flex-col gap-4">
              {vote.options.map((opt) => {
                const count = counts[opt.id] ?? 0;
                const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                const isWinner = vote.status === "Closed" && count === Math.max(...Object.values(counts));
                return (
                  <div key={opt.id}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className="text-[13px] font-semibold"
                        style={{ color: isWinner ? "var(--primary)" : "var(--foreground)" }}
                      >
                        {opt.label}
                        {isWinner && vote.status === "Closed" && (
                          <span className="ml-2 text-[10px] font-bold uppercase tracking-wide" style={{ color: "var(--primary)" }}>
                            Winner
                          </span>
                        )}
                      </span>
                      <span className="text-[12px] font-semibold text-muted-foreground tabular-nums">
                        {count} vote{count !== 1 ? "s" : ""} &middot; {pct}%
                      </span>
                    </div>
                    <div
                      className="w-full h-2.5 rounded-full overflow-hidden"
                      style={{ backgroundColor: "var(--border)" }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: isWinner ? "var(--primary)" : "#CBD5E1",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right — member votes */}
        <div>
          <div
            className="bg-card rounded-xl overflow-hidden sticky top-6"
            style={{ border: "1px solid var(--border)", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
          >
            <div
              className="px-6 py-4 flex items-center gap-3"
              style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--secondary)" }}
            >
              <Users className="w-4 h-4" style={{ color: "var(--primary)" }} />
              <p className="text-sm font-bold text-foreground">Board Members</p>
            </div>
            <div className="px-5 py-4 flex flex-col gap-0">
              {vote.eligibleMemberIds.map((mid, idx) => {
                const member = BOARD_MEMBERS.find((m) => m.id === mid)!;
                const castVote = vote.votes.find((v) => v.memberId === mid);
                const voted = castVote?.optionId !== null && castVote?.optionId !== undefined;
                const optionLabel = voted
                  ? vote.options.find((o) => o.id === castVote?.optionId)?.label
                  : null;

                return (
                  <div
                    key={mid}
                    className="flex items-center gap-3 py-3.5"
                    style={{
                      borderBottom:
                        idx < vote.eligibleMemberIds.length - 1
                          ? "1px solid var(--border)"
                          : "none",
                    }}
                  >
                    <Avatar initials={member.initials} color={member.avatarColor} size="sm" title={member.name} />
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-semibold text-foreground leading-tight truncate">{member.name}</p>
                      {voted && !isAnonymous && optionLabel ? (
                        <p className="text-[10px] text-muted-foreground truncate">{optionLabel}</p>
                      ) : voted ? (
                        <p className="text-[10px] text-muted-foreground">Voted</p>
                      ) : (
                        <p className="text-[10px] text-muted-foreground">Not yet voted</p>
                      )}
                    </div>
                    {voted ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    ) : (
                      <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--muted-foreground)" }} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── New Vote Modal ────────────────────────────────────────────────────────────

const STEP_LABELS = ["Question", "Options", "Settings", "Review"];

function NewVoteModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [voteType, setVoteType] = useState<"yes-no-abstain" | "multi-option">("yes-no-abstain");
  const [customOptions, setCustomOptions] = useState(["", ""]);
  const [closingDate, setClosingDate] = useState("");
  const [ballotStyle, setBallotStyle] = useState<"anonymous" | "open">("anonymous");

  function addOption() {
    if (customOptions.length < 4) setCustomOptions([...customOptions, ""]);
  }
  function removeOption(i: number) {
    if (customOptions.length > 2) setCustomOptions(customOptions.filter((_, idx) => idx !== i));
  }
  function updateOption(i: number, val: string) {
    const next = [...customOptions];
    next[i] = val;
    setCustomOptions(next);
  }

  const displayOptions =
    voteType === "yes-no-abstain"
      ? ["Yes — Approve", "No — Reject", "Abstain"]
      : customOptions;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.45)" }}>
      <div
        className="bg-card w-full max-w-lg rounded-2xl overflow-hidden"
        style={{ border: "1px solid var(--border)", boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-7 py-5"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div>
            <h2 className="text-[16px] font-bold text-foreground">New Vote</h2>
            <p className="text-[12px] text-muted-foreground mt-0.5">Step {step + 1} of 4 — {STEP_LABELS[step]}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-muted"
            style={{ border: "1px solid var(--border)" }}
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Step progress */}
        <div className="flex" style={{ borderBottom: "1px solid var(--border)" }}>
          {STEP_LABELS.map((label, i) => (
            <div
              key={label}
              className="flex-1 h-1"
              style={{
                backgroundColor: i <= step ? "var(--primary)" : "var(--border)",
                transition: "background-color 0.2s",
              }}
            />
          ))}
        </div>

        {/* Body */}
        <div className="px-7 py-6">

          {step === 0 && (
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-[12px] font-semibold text-foreground mb-1.5">Vote Title</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Approve hiring budget increase for H2"
                  className="w-full px-4 py-2.5 rounded-xl text-[13px] text-foreground bg-card outline-none transition-all"
                  style={{ border: "1px solid var(--border)" }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-foreground mb-1.5">
                  Context / Description <span className="font-normal text-muted-foreground">(optional)</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide context so board members can make an informed decision..."
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-xl text-[13px] text-foreground bg-card outline-none resize-none transition-all"
                  style={{ border: "1px solid var(--border)" }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-[12px] font-semibold text-foreground mb-2">Vote Type</label>
                <div className="flex flex-col gap-2">
                  {[
                    { id: "yes-no-abstain", label: "Yes / No / Abstain", sub: "Standard board approval vote" },
                    { id: "multi-option",   label: "Custom options",       sub: "Multiple choices, pick one" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setVoteType(t.id as "yes-no-abstain" | "multi-option")}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all"
                      style={{
                        border: voteType === t.id ? "2px solid var(--primary)" : "1px solid var(--border)",
                        backgroundColor: voteType === t.id ? "var(--accent)" : "var(--card)",
                      }}
                    >
                      <span
                        className="w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center"
                        style={{ borderColor: voteType === t.id ? "var(--primary)" : "var(--border)", backgroundColor: voteType === t.id ? "var(--primary)" : "transparent" }}
                      >
                        {voteType === t.id && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                      <div>
                        <p className="text-[13px] font-semibold text-foreground">{t.label}</p>
                        <p className="text-[11px] text-muted-foreground">{t.sub}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-foreground mb-2">
                  Options {voteType === "multi-option" && <span className="font-normal text-muted-foreground">(2–4)</span>}
                </label>
                <div className="flex flex-col gap-2">
                  {voteType === "yes-no-abstain" ? (
                    displayOptions.map((opt) => (
                      <div key={opt} className="px-4 py-2.5 rounded-xl text-[13px] text-muted-foreground" style={{ border: "1px solid var(--border)", backgroundColor: "var(--secondary)" }}>
                        {opt}
                      </div>
                    ))
                  ) : (
                    <>
                      {customOptions.map((opt, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <input
                            value={opt}
                            onChange={(e) => updateOption(i, e.target.value)}
                            placeholder={`Option ${i + 1}`}
                            className="flex-1 px-4 py-2.5 rounded-xl text-[13px] text-foreground bg-card outline-none"
                            style={{ border: "1px solid var(--border)" }}
                            onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                            onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                          />
                          {customOptions.length > 2 && (
                            <button onClick={() => removeOption(i)} className="text-muted-foreground hover:text-destructive">
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                      {customOptions.length < 4 && (
                        <button
                          onClick={addOption}
                          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-[12px] font-semibold transition-colors"
                          style={{ border: "1px dashed var(--border)", color: "var(--muted-foreground)" }}
                        >
                          <Plus className="w-3.5 h-3.5" /> Add option
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-[12px] font-semibold text-foreground mb-1.5">Closing Date</label>
                <input
                  type="date"
                  value={closingDate}
                  onChange={(e) => setClosingDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-[13px] text-foreground bg-card outline-none"
                  style={{ border: "1px solid var(--border)" }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-foreground mb-2">Ballot Style</label>
                <div className="flex flex-col gap-2">
                  {[
                    { id: "anonymous", label: "Anonymous",    sub: "Individual votes are hidden; only totals shown", Icon: Lock },
                    { id: "open",      label: "Open ballot",  sub: "All members can see who voted what",             Icon: Eye  },
                  ].map(({ id, label, sub, Icon }) => (
                    <button
                      key={id}
                      onClick={() => setBallotStyle(id as "anonymous" | "open")}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all"
                      style={{
                        border: ballotStyle === id ? "2px solid var(--primary)" : "1px solid var(--border)",
                        backgroundColor: ballotStyle === id ? "var(--accent)" : "var(--card)",
                      }}
                    >
                      <span
                        className="w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center"
                        style={{ borderColor: ballotStyle === id ? "var(--primary)" : "var(--border)", backgroundColor: ballotStyle === id ? "var(--primary)" : "transparent" }}
                      >
                        {ballotStyle === id && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <Icon className="w-3.5 h-3.5" style={{ color: ballotStyle === id ? "var(--primary)" : "var(--muted-foreground)" }} />
                          <p className="text-[13px] font-semibold text-foreground">{label}</p>
                        </div>
                        <p className="text-[11px] text-muted-foreground">{sub}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-foreground mb-2">Eligible voters</label>
                <div className="flex flex-col gap-2">
                  {BOARD_MEMBERS.filter((m) => m.permissions === "Full Access").map((m) => (
                    <div key={m.id} className="flex items-center gap-3 px-4 py-2.5 rounded-xl" style={{ border: "1px solid var(--border)", backgroundColor: "var(--secondary)" }}>
                      <span
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                        style={{ backgroundColor: m.avatarColor }}
                      >
                        {m.initials}
                      </span>
                      <p className="text-[12px] font-medium text-foreground flex-1">{m.name}</p>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-muted-foreground mt-2">Observers are excluded by default.</p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-4">
              <div className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
                <div className="px-5 py-3" style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--secondary)" }}>
                  <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest">Question</p>
                </div>
                <div className="px-5 py-4">
                  <p className="text-[14px] font-bold text-foreground">{title || "—"}</p>
                  {description && <p className="text-[12px] text-muted-foreground mt-1 leading-relaxed">{description}</p>}
                </div>
              </div>
              <div className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
                <div className="px-5 py-3" style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--secondary)" }}>
                  <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest">Options</p>
                </div>
                <div className="px-5 py-4 flex flex-col gap-1.5">
                  {displayOptions.map((opt, i) => (
                    <p key={i} className="text-[13px] text-foreground font-medium">
                      <span className="text-muted-foreground mr-2">{i + 1}.</span>{opt || "—"}
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-1 rounded-xl px-5 py-4" style={{ border: "1px solid var(--border)", backgroundColor: "var(--secondary)" }}>
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-1">Closes</p>
                  <p className="text-[13px] font-bold text-foreground">{closingDate || "—"}</p>
                </div>
                <div className="flex-1 rounded-xl px-5 py-4" style={{ border: "1px solid var(--border)", backgroundColor: "var(--secondary)" }}>
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-1">Ballot</p>
                  <p className="text-[13px] font-bold text-foreground capitalize">{ballotStyle}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-between px-7 py-5"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <button
            onClick={() => (step === 0 ? onClose() : setStep((s) => s - 1))}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
            style={{ border: "1px solid var(--border)", color: "var(--muted-foreground)", backgroundColor: "var(--card)" }}
          >
            {step === 0 ? "Cancel" : "Back"}
          </button>
          {step < 3 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--primary)", border: "1px solid var(--primary)", boxShadow: "0 1px 3px rgba(255,107,44,0.3)" }}
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--primary)", border: "1px solid var(--primary)", boxShadow: "0 1px 3px rgba(255,107,44,0.3)" }}
            >
              <Bell className="w-4 h-4" />
              Publish &amp; Notify Board
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Voting List View ──────────────────────────────────────────────────────────

export default function Voting() {
  const [selectedVoteId, setSelectedVoteId] = useState<string | null>(null);
  const [showNewVote, setShowNewVote] = useState(false);

  if (selectedVoteId) {
    const vote = VOTES.find((v) => v.id === selectedVoteId)!;
    return <VoteDetail vote={vote} onBack={() => setSelectedVoteId(null)} />;
  }

  const open   = VOTES.filter((v) => v.status === "Open");
  const closed = VOTES.filter((v) => v.status === "Closed");

  return (
    <div className="px-10 py-10 max-w-6xl mx-auto">
      {/* Page header */}
      <div className="flex items-start justify-between mb-10">
        <div>
          <h1 className="text-[34px] font-extrabold text-foreground tracking-tight leading-tight">
            Voting
          </h1>
          <p className="text-[15px] text-muted-foreground mt-1.5 font-medium">
            Async board votes &middot; Arclight Ventures
          </p>
        </div>
        <button
          onClick={() => setShowNewVote(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--primary)", border: "1px solid var(--primary)", boxShadow: "0 1px 3px rgba(255,107,44,0.3)" }}
        >
          <Plus className="w-4 h-4" />
          New Vote
        </button>
      </div>

      {/* Active votes */}
      {open.length > 0 && (
        <div className="mb-8">
          <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-3">
            Active &middot; {open.length}
          </p>
          <div
            className="bg-card rounded-xl overflow-hidden"
            style={{ border: "1px solid var(--border)", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
          >
            {open.map((vote, idx) => <VoteRow key={vote.id} vote={vote} idx={idx} total={open.length} onOpen={() => setSelectedVoteId(vote.id)} />)}
          </div>
        </div>
      )}

      {/* Past votes */}
      {closed.length > 0 && (
        <div>
          <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-3">
            Past &middot; {closed.length}
          </p>
          <div
            className="bg-card rounded-xl overflow-hidden"
            style={{ border: "1px solid var(--border)", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
          >
            {closed.map((vote, idx) => <VoteRow key={vote.id} vote={vote} idx={idx} total={closed.length} onOpen={() => setSelectedVoteId(vote.id)} />)}
          </div>
        </div>
      )}

      {showNewVote && <NewVoteModal onClose={() => setShowNewVote(false)} />}
    </div>
  );
}

function VoteRow({
  vote,
  idx,
  total,
  onOpen,
}: {
  vote: Vote;
  idx: number;
  total: number;
  onOpen: () => void;
}) {
  const { total: votedCount } = tallyVotes(vote);
  const myVote = vote.votes.find((v) => v.memberId === CURRENT_USER_ID);
  const hasVoted = myVote?.optionId !== null && myVote?.optionId !== undefined;

  return (
    <button
      onClick={onOpen}
      className="w-full flex items-center gap-5 px-7 py-5 text-left hover:bg-muted/40 transition-colors"
      style={{ borderBottom: idx < total - 1 ? "1px solid var(--border)" : "none" }}
    >
      {/* Status dot */}
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: vote.status === "Open" ? "var(--accent)" : "var(--secondary)", border: "1px solid var(--border)" }}
      >
        <VoteIcon className="w-4 h-4" style={{ color: vote.status === "Open" ? "var(--primary)" : "var(--muted-foreground)" }} />
      </div>

      {/* Title + meta */}
      <div className="flex-1 min-w-0">
        <p className="text-[14px] font-semibold text-foreground leading-tight truncate">{vote.title}</p>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-[11px] text-muted-foreground">
            Closes {vote.closingDate}
          </span>
          <span className="text-[11px] text-muted-foreground">
            {votedCount} of {vote.eligibleMemberIds.length} voted
          </span>
          <span
            className="inline-flex items-center gap-1 text-[10px] font-medium"
            style={{ color: vote.ballotStyle === "anonymous" ? "var(--muted-foreground)" : "var(--foreground)" }}
          >
            {vote.ballotStyle === "anonymous" ? <Lock className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
            {vote.ballotStyle === "anonymous" ? "Anonymous" : "Open ballot"}
          </span>
        </div>
      </div>

      {/* Tally pill */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="text-right">
          <p className="text-[12px] font-bold text-foreground tabular-nums">{votedCount}/{vote.eligibleMemberIds.length}</p>
          <p className="text-[10px] text-muted-foreground">voted</p>
        </div>
        <StatusBadge status={vote.status} />
        {vote.status === "Open" && !hasVoted && (
          <span
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold"
            style={{ backgroundColor: "var(--accent)", color: "var(--primary)", border: "1px solid #FFD4BB" }}
          >
            Vote needed
          </span>
        )}
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
      </div>
    </button>
  );
}
