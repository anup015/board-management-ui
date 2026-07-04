"use client";

import { useState } from "react";
import { UserPlus, X, ChevronDown, Mail } from "lucide-react";
import { BOARD_MEMBERS } from "@/lib/mock-data";

const PERMISSION_STYLES: Record<string, { bg: string; color: string; border: string }> = {
  "Full Access": { bg: "#F0FDF4", color: "#065F46", border: "#A7F3D0" },
  Observer:      { bg: "#EFF6FF", color: "#1D4ED8", border: "#BFDBFE" },
  Limited:       { bg: "#FEFCE8", color: "#A16207", border: "#FDE68A" },
};

function InviteModal({ onClose }: { onClose: () => void }) {
  const [name,  setName]  = useState("");
  const [email, setEmail] = useState("");
  const [role,  setRole]  = useState("Independent Director");
  const [perm,  setPerm]  = useState("Full Access");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.35)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="bg-card rounded-2xl shadow-2xl w-full max-w-md"
        style={{ border: "1px solid var(--border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between px-8 py-6"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <h2 className="text-xl font-bold text-foreground">Invite Board Member</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-secondary transition-colors"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        <div className="px-8 py-7 space-y-5">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Jordan Patel"
              className="w-full px-4 py-3 rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-colors"
              style={{ border: "1px solid var(--border)", backgroundColor: "var(--background)" }}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. jordan@firm.vc"
              className="w-full px-4 py-3 rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-colors"
              style={{ border: "1px solid var(--border)", backgroundColor: "var(--background)" }}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
              Role
            </label>
            <div className="relative">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full appearance-none px-4 py-3 rounded-xl text-sm text-foreground focus:outline-none transition-colors"
                style={{ border: "1px solid var(--border)", backgroundColor: "var(--background)" }}
              >
                <option>Founder &amp; CEO</option>
                <option>Independent Director</option>
                <option>Investor Director</option>
                <option>Observer</option>
                <option>Partner</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
              Permission Level
            </label>
            <div className="relative">
              <select
                value={perm}
                onChange={(e) => setPerm(e.target.value)}
                className="w-full appearance-none px-4 py-3 rounded-xl text-sm text-foreground focus:outline-none transition-colors"
                style={{ border: "1px solid var(--border)", backgroundColor: "var(--background)" }}
              >
                <option>Full Access</option>
                <option>Observer</option>
                <option>Limited</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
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
            Cancel
          </button>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--primary)", border: "1px solid var(--primary)", boxShadow: "0 1px 3px rgba(255,107,44,0.3)" }}
          >
            <UserPlus className="w-4 h-4" />
            Send Invite
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Members() {
  const [showInvite, setShowInvite] = useState(false);

  return (
    <div className="px-10 py-10 max-w-5xl mx-auto">
      <div className="flex items-start justify-between mb-10">
        <div>
          <h1 className="text-[36px] font-bold text-foreground tracking-tight leading-tight">Members</h1>
          <p className="text-base text-muted-foreground mt-1">{BOARD_MEMBERS.length} board members &amp; observers</p>
        </div>
        <button
          onClick={() => setShowInvite(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--primary)", border: "1px solid var(--primary)", boxShadow: "0 1px 3px rgba(255,107,44,0.3)" }}
        >
          <UserPlus className="w-4 h-4" />
          Invite Member
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {BOARD_MEMBERS.map((member) => {
          const pStyle = PERMISSION_STYLES[member.permissions] ?? PERMISSION_STYLES["Limited"];
          return (
            <div
              key={member.id}
              className="bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col"
              style={{ border: "1px solid var(--border)" }}
            >
              {/* Avatar + name area */}
              <div className="px-7 pt-7 pb-5 flex flex-col items-center text-center">
                <span
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white text-lg font-bold mb-4"
                  style={{ backgroundColor: member.avatarColor }}
                >
                  {member.initials}
                </span>
                <p className="text-base font-bold text-foreground">{member.name}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{member.role}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{member.affiliation}</p>
              </div>

              {/* Footer */}
              <div
                className="px-6 py-4 flex items-center justify-between mt-auto rounded-b-xl"
                style={{ backgroundColor: "var(--secondary)", borderTop: "1px solid var(--border)" }}
              >
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full border"
                  style={{ backgroundColor: pStyle.bg, color: pStyle.color, borderColor: pStyle.border }}
                >
                  {member.permissions}
                </span>
                <a
                  href={`mailto:${member.email}`}
                  onClick={(e) => e.preventDefault()}
                  className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-card transition-colors"
                  style={{ color: "var(--muted-foreground)" }}
                  title={member.email}
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          );
        })}

        {/* Invite placeholder */}
        <button
          onClick={() => setShowInvite(true)}
          className="rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-3 min-h-[200px] transition-all group hover:border-primary/50 hover:bg-accent/30"
          style={{ borderColor: "var(--border)" }}
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center transition-colors group-hover:bg-accent"
            style={{ backgroundColor: "var(--secondary)" }}
          >
            <UserPlus
              className="w-5 h-5 transition-colors"
              style={{ color: "var(--muted-foreground)" }}
            />
          </div>
          <p className="text-sm font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
            Invite Member
          </p>
        </button>
      </div>

      {showInvite && <InviteModal onClose={() => setShowInvite(false)} />}
    </div>
  );
}
